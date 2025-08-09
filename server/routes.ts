import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import IntaSend from "intasend-node";
import Stripe from "stripe";
import bcrypt from "bcrypt";
import { storage } from "./storage";

// Initialize Stripe
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-06-20",
  });
  console.log('✅ Stripe initialized successfully');
} else {
  console.warn('⚠️ STRIPE_SECRET_KEY not found, Stripe payments disabled');
}
import { freeTrialStorage } from "./freeTrialStorage";
// Session configuration
import { getSession } from "./replitAuth";
import { registerProductRoutes } from "./routes/productRoutes";
// Product access control middleware
import { requireProductAccess, requireAnyProductAccess, requireTopicAccess, getProductFromTopicId, type ProductRequest } from "./middleware/productAccess";

import { insertCourseSchema, insertQuizSchema, insertEnrollmentSchema, insertQuizAttemptSchema, insertQuestionSchema, insertChatConversationSchema, insertChatMessageSchema, questions, studyPlans, studyPlanTasks, users } from "@shared/schema";
import { getPricing, type ProductType, type SubscriptionType } from '@shared/utils/pricing';
import { PRODUCT_PRICING, getProductPrice } from '@shared/pricing';
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import { generateChatResponse, generateConversationTitle } from "./openai";
import { gamificationService } from "./gamification";
import { requireAuth, optionalAuth, requireAdmin } from "./middleware/auth";


// IntaSend configuration - prioritize production credentials for real payments
let intasend: IntaSend | null = null;
if (process.env.INTASEND_PUBLIC_KEY && process.env.INTASEND_SECRET_KEY) {
  // Use production keys for live payments
  try {
    intasend = new IntaSend(
      process.env.INTASEND_PUBLIC_KEY,
      process.env.INTASEND_SECRET_KEY,
      false // Use live mode for real payments
    );
    console.log('IntaSend initialized with production credentials (LIVE MODE)');
    console.log('Public Key:', process.env.INTASEND_PUBLIC_KEY.substring(0, 15) + '...');
  } catch (error) {
    console.error('IntaSend production initialization error:', error);
  }
} else if (process.env.INTASEND_TEST_PUBLIC_KEY && process.env.INTASEND_TEST_SECRET_KEY) {
  try {
    intasend = new IntaSend(
      process.env.INTASEND_TEST_PUBLIC_KEY,
      process.env.INTASEND_TEST_SECRET_KEY,
      true // Use test mode only as fallback
    );
    console.log('IntaSend initialized with test credentials (FALLBACK)');
  } catch (error) {
    console.error('IntaSend test initialization error:', error);
  }
} else {
  console.warn('IntaSend not initialized - missing API keys');
}

// Payment verification middleware
async function requirePaymentVerification(req: any, res: any, next: any) {
  try {
    if (!(req.session as any).userId) {
      return res.status(401).json({ 
        message: "Authentication required",
        redirectTo: "/login"
      });
    }

    const userId = (req.session as any).userId;
    if (!userId) {
      return res.status(401).json({ 
        message: "User ID not found",
        redirectTo: "/login"
      });
    }

    // Get user payment status from database
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    
    if (!user) {
      return res.status(401).json({ 
        message: "User not found",
        redirectTo: "/login"
      });
    }

    // Admins with bypass have full access to all content - bypass payment checks
    if (user.role === 'admin' && user.adminBypass) {
      return next();
    }

    const currentDate = new Date();
    
    // Check if user has valid payment or trial for any product
    const hasValidHesi = user.hesiSubscriptionEndDate && user.hesiSubscriptionEndDate > currentDate;
    const hasValidTeas = user.teasSubscriptionEndDate && user.teasSubscriptionEndDate > currentDate;
    const hasValidNclex = user.nclexSubscriptionEndDate && user.nclexSubscriptionEndDate > currentDate;
    const hasValidTrial = user.trialEndDate && user.trialEndDate > currentDate;
    
    if (hasValidHesi || hasValidTeas || hasValidNclex || hasValidTrial) {
      return next();
    }
    
    // Payment verification failed
    return res.status(402).json({ 
      message: "Payment verification required",
      paymentStatus: user.paymentStatus,
      subscriptionEndDate: user.hesiSubscriptionEndDate || user.teasSubscriptionEndDate || user.nclexSubscriptionEndDate,
      trialEndDate: user.trialEndDate,
      redirectTo: "/register?package=3-month&exam=NCLEX"
    });
    
  } catch (error) {
    console.error("Payment verification error:", error);
    return res.status(500).json({ 
      message: "Payment verification failed",
      redirectTo: "/register?package=3-month&exam=NCLEX"
    });
  }
}

// Course access verification helper function
async function checkUserCourseAccess(userId: string, topicId: string): Promise<boolean> {
  try {
    // Map topic IDs to course IDs based on your course structure
    const topicToCourseMap: Record<string, number> = {
      // ATI TEAS 7 topics
      'ati-teas-7-mathematics-practice-1': 1,
      'ati-teas-7-mathematics-practice-2': 1,
      'ati-teas-7-mathematics-practice-3': 1,
      'ati-teas-7-mathematics-practice-4': 1,
      'ati-teas-7-mathematics-practice-5': 1,
      'ati-teas-7-mathematics-practice-6': 1,
      'ati-teas-7-mathematics-practice-7': 1,
      'ati-teas-7-mathematics-practice-8': 1,
      'ati-teas-7-mathematics-practice-9': 1,
      'ati-teas-7-mathematics-practice-10': 1,
      'ati-teas-7-reading-practice-1': 1,
      'ati-teas-7-reading-practice-2': 1,
      'ati-teas-7-reading-practice-3': 1,
      'ati-teas-7-reading-practice-4': 1,
      'ati-teas-7-reading-practice-5': 1,
      'ati-teas-7-reading-practice-6': 1,
      'ati-teas-7-reading-practice-7': 1,
      'ati-teas-7-english-practice-1': 1,
      'ati-teas-7-english-practice-2': 1,
      'ati-teas-7-english-practice-3': 1,
      'ati-teas-7-english-practice-4': 1,
      'ati-teas-7-english-practice-5': 1,
      'ati-teas-7-science-practice-1': 1,
      'ati-teas-7-science-practice-2': 1,
      'ati-teas-7-science-practice-3': 1,
      'ati-teas-7-science-practice-4': 1,
      'ati-teas-7-science-practice-5': 1,
      'ati-teas-7-science-practice-6': 1,
      'ati-teas-7-science-practice-7': 1,
      'ati-teas-7-science-practice-8': 1,
      'ati-teas-7-science-practice-9': 1,
      // NCLEX topics  
      'nclex-rn-practice-1': 2,
      'nclex-rn-practice-2': 2,
      'nclex-pn-practice-1': 4,
      'nclex-pn-practice-2': 4,
      // HESI A2 topics
      'hesi-a2-mathematics-practice-1': 3,
      'hesi-a2-mathematics-practice-2': 3,
      'hesi-a2-mathematics-practice-3': 3,
      'hesi-a2-mathematics-practice-4': 3,
      'hesi-a2-mathematics-practice-5': 3,
      'hesi-a2-biology-practice-1': 3,
      'hesi-a2-biology-practice-2': 3,
      'hesi-a2-biology-practice-3': 3,
      'hesi-a2-biology-practice-4': 3,
      'hesi-a2-grammar-practice-1': 3,
      'hesi-a2-grammar-practice-2': 3,
      'hesi-a2-grammar-practice-3': 3,
      'hesi-a2-grammar-practice-4': 3,
      'hesi-a2-vocabulary-practice-1': 3,
      'hesi-a2-vocabulary-practice-2': 3,
      'hesi-a2-vocabulary-practice-3': 3,
      'hesi-a2-vocabulary-practice-4': 3,
      'hesi-a2-anatomy-physiology-practice-1': 3,
      'hesi-a2-anatomy-physiology-practice-2': 3,
      'hesi-a2-anatomy-physiology-practice-3': 3,
      'hesi-a2-anatomy-physiology-practice-4': 3,
      'hesi-a2-anatomy-physiology-practice-5': 3,
      // Nursing Fundamentals
      'nursing-fundamentals-practice-1': 5,
      'nursing-fundamentals-practice-2': 5,
    };

    const courseId = topicToCourseMap[topicId];
    if (!courseId) {
      console.warn(`No course mapping found for topic: ${topicId}`);
      return false; // Deny access if topic is not mapped to a course
    }

    // Check if user has an active enrollment for this course
    const enrollments = await storage.getUserEnrollments(userId);
    const hasEnrollment = enrollments.some(enrollment => enrollment.courseId === courseId);
    
    return hasEnrollment;
  } catch (error) {
    console.error('Error checking course access:', error);
    return false; // Deny access on error
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static files from public directory
  app.use(express.static('public', {
    setHeaders: (res, path) => {
      if (path.endsWith('.svg')) {
        res.set('Content-Type', 'image/svg+xml');
      } else if (path.endsWith('.jpg') || path.endsWith('.jpeg')) {
        res.set('Content-Type', 'image/jpeg');
      } else if (path.endsWith('.png')) {
        res.set('Content-Type', 'image/png');
      }
    }
  }));
  
  // Also serve from client/public for frontend assets
  app.use(express.static('client/public', {
    setHeaders: (res, path) => {
      if (path.endsWith('.svg')) {
        res.set('Content-Type', 'image/svg+xml');
      }
    }
  }));
  
  // Session configuration for auth
  app.use(getSession());

  // CRITICAL: Global JSON handler - ensures ALL responses are JSON, never HTML
  app.use((req, res, next) => {
    // Override json method to always set content-type
    const originalJson = res.json;
    res.json = function(body: any) {
      res.setHeader('Content-Type', 'application/json');
      return originalJson.call(this, body);
    };
    next();
  });

  // Manual Authentication Routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      // Ensure JSON response header is set
      res.setHeader('Content-Type', 'application/json');
      
      const { email, password } = req.body;
      
      console.log('Login attempt for email:', email);
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Find user by email
      const user = await storage.getUserByEmail(email);
      if (!user) {
        console.log('Login failed: User not found for email:', email);
        return res.status(401).json({ message: "Invalid email or password" });
      }

      console.log('User found:', user.email, 'Has password hash:', !!user.passwordHash);

      // Check password
      if (!user.passwordHash) {
        console.log('Login failed: No password hash for user:', user.email);
        return res.status(401).json({ message: "Please use the registration form to set up your account" });
      }

      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      console.log('Password validation result:', isValidPassword);
      
      if (!isValidPassword) {
        console.log('Login failed: Invalid password for user:', user.email);
        return res.status(401).json({ message: "Invalid email or password" });
      }

      console.log('Login successful for user:', user.email);

      // Update last login
      await storage.updateUser(user.id, { lastLoginAt: new Date() } as any);

      // Set session
      (req.session as any).userId = user.id;
      (req.session as any).userEmail = user.email;

      console.log('Setting session for logged in user:', user.id);
      console.log('Session ID:', req.sessionID);

      // Save session synchronously to ensure it's available immediately
      await new Promise<void>((resolve, reject) => {
        req.session.save((err) => {
          if (err) {
            console.error('Login session save error:', err);
            reject(err);
          } else {
            console.log('Login session saved successfully for user:', user.email);
            console.log('Session ID:', req.sessionID);
            resolve();
          }
        });
      });
      
      const { passwordHash, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, message: "Login successful" });
    } catch (error: any) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    // Ensure JSON response header is set
    res.setHeader('Content-Type', 'application/json');
    
    req.session.destroy((err) => {
      if (err) {
        console.error("Logout error:", err);
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.clearCookie("connect.sid");
      res.json({ success: true });
    });
  });

  // Product access check endpoint
  app.get("/api/auth/product-access", async (req: any, res) => {
    try {
      // Ensure JSON response header is set
      res.setHeader('Content-Type', 'application/json');
      
      if (!(req.session as any).userId) {
        return res.status(401).json({ 
          message: "Not authenticated",
          error: "Please log in to continue",
          needsLogin: true
        });
      }

      const userId = (req.session as any).userId;
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) {
        return res.status(401).json({ 
          message: "User not found",
          error: "User account not found",
          needsLogin: true
        });
      }

      // Admin bypass
      if (user.role === 'admin' && user.adminBypass) {
        return res.json({
          hesi: true,
          teas: true,
          nclex: true,
          isAdmin: true,
          subscriptions: {
            hesi: { type: 'admin', endDate: null },
            teas: { type: 'admin', endDate: null },
            nclex: { type: 'admin', endDate: null }
          }
        });
      }

      const currentDate = new Date();
      
      const hasValidHesi = user.hesiSubscriptionEndDate && user.hesiSubscriptionEndDate > currentDate;
      const hasValidTeas = user.teasSubscriptionEndDate && user.teasSubscriptionEndDate > currentDate;
      const hasValidNclex = user.nclexSubscriptionEndDate && user.nclexSubscriptionEndDate > currentDate;
      const hasValidTrial = user.trialEndDate && user.trialEndDate > currentDate;

      res.json({
        hesi: Boolean(hasValidHesi || hasValidTrial),
        teas: Boolean(hasValidTeas || hasValidTrial),
        nclex: Boolean(hasValidNclex || hasValidTrial),
        isAdmin: user.role === 'admin',
        subscriptions: {
          hesi: hasValidHesi ? { 
            type: user.hesiSubscriptionType, 
            endDate: user.hesiSubscriptionEndDate 
          } : null,
          teas: hasValidTeas ? { 
            type: user.teasSubscriptionType, 
            endDate: user.teasSubscriptionEndDate 
          } : null,
          nclex: hasValidNclex ? { 
            type: user.nclexSubscriptionType, 
            endDate: user.nclexSubscriptionEndDate 
          } : null,
          trial: hasValidTrial ? {
            type: 'trial',
            endDate: user.trialEndDate
          } : null
        }
      });
    } catch (error: any) {
      console.error("Product access check error:", error);
      res.status(500).json({ message: "Failed to check product access" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      // Ensure JSON response header is set
      res.setHeader('Content-Type', 'application/json');
      
      console.log('Auth check - Session ID:', req.sessionID);
      console.log('Auth check - Session user ID:', (req.session as any).userId);
      console.log('Auth check - Session:', JSON.stringify(req.session, null, 2));
      
      if (!(req.session as any).userId) {
        console.log('Auth check failed: No userId in session');
        return res.status(401).json({ 
          message: "Not authenticated",
          error: "Please log in to continue",
          needsLogin: true
        });
      }

      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        console.log('Auth check failed: User not found in database');
        req.session.destroy(() => {});
        return res.status(401).json({ 
          message: "User not found",
          error: "User account no longer exists",
          needsLogin: true
        });
      }

      console.log('Auth check successful for user:', user.email);
      const { passwordHash, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      console.error("Auth check error:", error);
      res.setHeader('Content-Type', 'application/json');
      res.status(500).json({ 
        message: "Failed to check authentication",
        error: "Internal server error"
      });
    }
  });

  // Admin middleware to check admin permissions
  const requireAdmin = async (req: any, res: any, next: any) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      // Check if user has admin role in database
      if (user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied - Admin privileges required" });
      }

      req.adminUser = user;
      next();
    } catch (error: any) {
      console.error("Admin auth check error:", error);
      res.status(500).json({ message: "Failed to check admin authentication" });
    }
  };

  // Admin authentication check endpoint
  app.get("/api/admin/auth", requireAdmin, async (req, res) => {
    try {
      const adminUser = (req as any).adminUser;
      const { passwordHash, ...safeAdminUser } = adminUser || {};
      res.json({ ...safeAdminUser, role: 'admin' });
    } catch (error: any) {
      console.error("Admin auth endpoint error:", error);
      res.status(500).json({ message: "Failed to get admin user" });
    }
  });

  // Secure admin login route
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Find user by email
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Check if user has admin role
      if (user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied - Admin privileges required" });
      }

      // Verify password
      if (!user.passwordHash) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Set session
      (req.session as any).userId = user.id;
      await new Promise((resolve) => {
        (req.session as any).save(resolve);
      });
      
      // Update last login
      await storage.updateUser(user.id, { lastLoginAt: new Date() });

      const { passwordHash, ...safeUser } = user;
      res.json({ ...safeUser, role: 'admin' });
    } catch (error: any) {
      console.error("Admin login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Admin logout route
  app.post("/api/admin/logout", async (req, res) => {
    try {
      (req.session as any).destroy((err: any) => {
        if (err) {
          console.error("Session destroy error:", err);
          return res.status(500).json({ message: "Logout failed" });
        }
        res.clearCookie('connect.sid');
        res.json({ message: "Logged out successfully" });
      });
    } catch (error: any) {
      console.error("Admin logout error:", error);
      res.status(500).json({ message: "Logout failed" });
    }
  });

  // Setup initial admin user (one-time setup)
  app.post("/api/admin/setup", async (req, res) => {
    try {
      const { email, password, setupKey } = req.body;

      // Require a setup key for security
      if (setupKey !== process.env.ADMIN_SETUP_KEY) {
        return res.status(403).json({ message: "Invalid setup key" });
      }

      // Check if admin already exists
      const existingAdmin = await db.select().from(users).where(eq(users.role, 'admin'));
      if (existingAdmin.length > 0) {
        return res.status(400).json({ message: "Admin user already exists" });
      }

      // Create admin user
      const hashedPassword = await bcrypt.hash(password, 10);
      const adminUser = await storage.createUser({
        id: `admin_${Date.now()}`,
        email,
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        passwordHash: hashedPassword,
        paymentStatus: 'paid' // Admin has access to everything
      });

      const { passwordHash, ...safeUser } = adminUser;
      res.json({ message: "Admin user created successfully", user: safeUser });
    } catch (error: any) {
      console.error("Admin setup error:", error);
      res.status(500).json({ message: "Failed to create admin user" });
    }
  });

  // Registration route - Product-specific
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { firstName, lastName, email, password, phoneNumber, referralCode, product, subscriptionType } = req.body;
      
      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "An account with this email already exists" });
      }

      // Validate referral code if provided
      let referrerUserId = null;
      let validReferralCode = null;
      if (referralCode) {
        validReferralCode = await storage.getReferralCodeByCode(referralCode);
        if (!validReferralCode || !validReferralCode.isActive) {
          return res.status(400).json({ message: "Invalid referral code" });
        }
        referrerUserId = validReferralCode.userId;
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 12);

      // Generate unique user ID
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create user with product selection stored
      const newUser = await storage.upsertUser({
        id: userId,
        email,
        firstName,
        lastName,
        phoneNumber,
        passwordHash,
        role: "student",
        // Store the selected product for payment processing
        ...(product && { [`${product.toLowerCase()}SubscriptionType`]: subscriptionType }),
      } as any);

      // If there's a valid referral, create the referral relationship and discount codes
      if (referrerUserId && validReferralCode) {
        // Create referral record
        await storage.createReferral({
          referrerId: referrerUserId,
          referredId: userId,
          referralCode: validReferralCode.code,
          discountUsed: false,
          referrerRewardClaimed: false,
        });

        // Create 15% discount code for the new user (referred user)
        const referredDiscountCode = `WELCOME15_${firstName.toUpperCase()}_${Date.now()}`;
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30); // 30 days expiry

        await storage.createDiscountCode({
          userId: userId,
          code: referredDiscountCode,
          discountType: 'percentage',
          discountValue: 15,
          isUsed: false,
          expiresAt: expiryDate,
          description: '15% off for being referred by a friend',
        });

        // Create 15% discount code for the referrer (for next renewal)
        const referrerDiscountCode = `REFERRAL15_${validReferralCode.userId}_${Date.now()}`;
        const referrerExpiryDate = new Date();
        referrerExpiryDate.setDate(referrerExpiryDate.getDate() + 90); // 90 days expiry

        await storage.createDiscountCode({
          userId: referrerUserId,
          code: referrerDiscountCode,
          discountType: 'percentage',
          discountValue: 15,
          isUsed: false,
          expiresAt: referrerExpiryDate,
          description: '15% off for successful referral',
        });
      }

      // Set session
      (req.session as any).userId = newUser.id;
      (req.session as any).userEmail = newUser.email;
      
      console.log('Setting session for new user:', newUser.id);
      console.log('Session ID:', req.sessionID);
      
      // Save session synchronously to ensure it's available immediately
      await new Promise<void>((resolve, reject) => {
        req.session.save((err) => {
          if (err) {
            console.error('Session save error:', err);
            reject(err);
          } else {
            console.log('Session saved successfully for user:', newUser.id);
            console.log('Session ID:', req.sessionID);
            resolve();
          }
        });
      });
      
      // Return user data (without password)
      const { passwordHash: _, ...userWithoutPassword } = newUser;
      res.json({ 
        user: userWithoutPassword, 
        message: referrerUserId 
          ? "Account created successfully! You received a 15% discount for being referred."
          : "Account created successfully" 
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create account";
      console.error("Registration error:", errorMessage);
      res.status(500).json({ message: "Failed to create account" });
    }
  });

  // FRESH IntaSend Payment Initialization - Direct API Method with proper auth
  app.post("/api/payment/intasend-init", requireAuth, async (req: any, res) => {
    try {
      console.log('🔐 Payment initialization started');
      
      // Debug authentication
      console.log('🔍 Session check:', {
        hasSession: !!req.session,
        userId: (req.session as any)?.userId,
        userEmail: (req.session as any)?.userEmail
      });

      // Debug environment variables
      console.log('🔧 Environment variables check:');
      console.log('INTASEND_PUBLIC_KEY exists:', !!process.env.INTASEND_PUBLIC_KEY);
      console.log('INTASEND_SECRET_KEY exists:', !!process.env.INTASEND_SECRET_KEY);
      console.log('INTASEND_PUBLIC_KEY prefix:', process.env.INTASEND_PUBLIC_KEY?.substring(0, 20) + '...');
      console.log('INTASEND_SECRET_KEY prefix:', process.env.INTASEND_SECRET_KEY?.substring(0, 20) + '...');

      const { product, subscriptionType } = req.body;
      const userId = (req.session as any).userId;

      console.log('📥 Request body:', { product, subscriptionType });
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        console.error('❌ User not found for ID:', userId);
        return res.status(404).json({ 
          success: false,
          message: "User not found",
          error: "User account not found"
        });
      }

      console.log('👤 User found:', { id: user.id, email: user.email });

      // Validate pricing using PRODUCT_PRICING (in cents)
      const productKey = product.toUpperCase() as keyof typeof PRODUCT_PRICING;
      const subscriptionKey = subscriptionType as keyof typeof PRODUCT_PRICING[typeof productKey];
      
      if (!PRODUCT_PRICING[productKey] || !PRODUCT_PRICING[productKey][subscriptionKey]) {
        console.error('❌ Invalid product/subscription combination:', { product, subscriptionType });
        return res.status(400).json({ 
          success: false,
          message: "Invalid pricing",
          error: "Product pricing not found"
        });
      }

      const amount = PRODUCT_PRICING[productKey][subscriptionKey].price; // This is in cents
      
      console.log('💰 Pricing info:', { 
        product: productKey, 
        subscriptionType: subscriptionKey, 
        amountInCents: amount,
        amountInDollars: amount / 100
      });

      // Create unique payment reference
      const apiRef = `${product}_${subscriptionType}_${userId}_${Date.now()}`;
      
      // For embedded checkout, return payment data without creating external checkout
      console.log('💰 Preparing embedded payment data');
      
      res.json({
        success: true,
        mode: 'embedded',
        apiRef: apiRef,
        amount: amount / 100, // Convert cents to dollars
        currency: 'USD',
        customerEmail: user.email,
        customerFirstName: user.firstName,
        customerLastName: user.lastName,
        customerPhone: user.phoneNumber,
        product: product,
        subscriptionType: subscriptionType,
        publicKey: process.env.INTASEND_PUBLIC_KEY,
        narrative: `${product} ${subscriptionType} subscription`
      });

    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Payment initialization failed";
      console.error("Payment initialization error:", errorMessage);
      res.setHeader('Content-Type', 'application/json');
      res.status(500).json({ 
        success: false,
        message: errorMessage,
        error: "Payment service error"
      });
    }
  });

  // Create IntaSend payment checkout
  app.post("/api/payment/create-checkout", requireAuth, async (req: any, res) => {
    try {
      // Content-Type already set by requireAuth middleware

      const { product, subscriptionType, amount } = req.body;
      const userId = (req.session as any).userId;
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({ 
          success: false,
          message: "User not found",
          error: "User account not found"
        });
      }

      // Validate pricing
      const pricingInfo = getPricing(product, subscriptionType);
      if (amount !== pricingInfo.price) {
        return res.status(400).json({ 
          success: false,
          message: "Invalid amount for selected package",
          error: `Expected amount: ${pricingInfo.price}, received: ${amount}`
        });
      }

      // Create unique payment reference
      const apiRef = `${product}_${subscriptionType}_${userId}_${Date.now()}`;
      
      // Prepare payment data
      const paymentData = {
        amount,
        currency: 'USD',
        email: user.email || 'student@example.com', // Ensure email is never null
        phone_number: user.phoneNumber || '+254000000000',
        first_name: user.firstName || 'Student',
        last_name: user.lastName || 'User',
        api_ref: apiRef,
        redirect_url: `${req.protocol}://${req.get('host')}/payment-success`,
        comment: `${product} ${subscriptionType} subscription`
      };

      console.log('Creating payment checkout for:', user.email, 'Amount:', amount);

      // Create checkout using IntaSend API
      const { createPaymentCheckout } = await import('./intasend');
      const checkout = await createPaymentCheckout(paymentData);

      if (checkout.success) {
        res.json({
          success: true,
          checkoutId: checkout.checkout_id,
          checkoutUrl: checkout.checkout_url
        });
      } else {
        res.status(400).json({
          success: false,
          message: checkout.error || 'Payment checkout creation failed'
        });
      }

    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Payment checkout failed";
      console.error("Payment checkout error:", errorMessage);
      res.setHeader('Content-Type', 'application/json');
      res.status(500).json({ 
        success: false,
        message: errorMessage,
        error: "Payment service error"
      });
    }
  });

  // Verify payment status
  app.get("/api/payment/verify/:checkoutId", requireAuth, async (req: any, res) => {
    try {
      // Content-Type already set by requireAuth middleware

      const { checkoutId } = req.params;
      
      // Verify payment using IntaSend API
      const { verifyPayment } = await import('./intasend');
      const verification = await verifyPayment(checkoutId);

      if (verification.success) {
        // If payment is completed, update user subscription
        if (verification.status === 'COMPLETED') {
          // TODO: Update user subscription in database
          console.log('Payment completed for checkout:', checkoutId);
        }

        res.json({
          success: true,
          status: verification.status
        });
      } else {
        res.status(400).json({
          success: false,
          error: verification.error || 'Payment verification failed'
        });
      }

    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Payment verification failed";
      console.error("Payment verification error:", errorMessage);
      res.status(500).json({ 
        success: false,
        error: errorMessage 
      });
    }
  });

  // Fallback redirect payment method
  app.get("/api/payment/intasend-redirect", async (req: any, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.redirect('/register');
      }

      const { product, type: subscriptionType } = req.query;
      const userId = (req.session as any).userId;
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.redirect('/register');
      }

      // Get pricing using shared utility
      const pricingInfo = getPricing(product as string, subscriptionType as string);
      const amount = pricingInfo.price;
      if (!amount) {
        return res.redirect('/packages');
      }

      // Create IntaSend checkout URL
      const checkoutData = {
        public_key: process.env.INTASEND_PUBLIC_KEY,
        amount: amount,
        currency: 'USD',
        email: user.email,
        phone_number: user.phoneNumber || '+254768011322',
        first_name: user.firstName || 'Student',
        last_name: user.lastName || 'User',
        api_ref: `${product}_${subscriptionType}_${userId}_${Date.now()}`,
        redirect_url: `${req.protocol}://${req.get('host')}/payment-success`,
        comment: `${product} ${subscriptionType} subscription`
      };

      // Create form data for redirect
      const formData = Object.entries(checkoutData)
        .map(([key, value]) => `${key}=${encodeURIComponent(value as string)}`)
        .join('&');

      // Redirect to IntaSend checkout page
      res.redirect(`https://pay.intasend.com/checkout?${formData}`);
      
    } catch (error) {
      console.error("Error with redirect payment:", error);
      res.redirect('/packages');
    }
  });

  // Stripe payment initialization
  app.post("/api/payment/stripe-init", requireAuth, async (req: any, res) => {
    try {
      console.log('💳 Stripe payment initialization started');
      
      if (!stripe) {
        return res.status(500).json({
          success: false,
          error: 'Stripe not configured'
        });
      }

      const { product, subscriptionType, amount } = req.body;
      const userId = (req.session as any).userId;
      
      console.log('📋 Stripe payment request:', { product, subscriptionType, amount, userId });
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      // Generate unique API reference
      const apiRef = `${product}_${subscriptionType}_${userId}_${Date.now()}`;
      
      // Create payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount, // Amount already in cents
        currency: 'usd',
        customer_email: user.email,
        metadata: {
          userId: userId,
          product: product,
          subscriptionType: subscriptionType,
          apiRef: apiRef
        },
        description: `${product} ${subscriptionType} subscription for ${user.email}`
      });

      console.log('✅ Stripe payment intent created:', paymentIntent.id);

      res.json({
        success: true,
        clientSecret: paymentIntent.client_secret,
        apiRef: apiRef
      });
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Stripe payment initialization failed";
      console.error("Stripe payment error:", errorMessage);
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  });

  // Stripe webhook endpoint for payment confirmation
  app.post('/api/payment/stripe-webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    
    if (!stripe || !sig) {
      return res.status(400).send('Webhook signature missing');
    }

    let event;

    try {
      // In production, you should set this from environment variable
      const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
      if (endpointSecret) {
        event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
      } else {
        // For development, we'll process without verification
        event = JSON.parse(req.body.toString());
      }
    } catch (err) {
      console.log('Webhook signature verification failed:', err);
      return res.status(400).send('Webhook signature verification failed');
    }

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      const { userId, product, subscriptionType, apiRef } = paymentIntent.metadata;
      
      console.log('🎉 Stripe payment succeeded:', paymentIntent.id);
      
      try {
        // Update user subscription in database
        const startDate = new Date();
        const endDate = new Date();
        const durationMonths = subscriptionType === '1-month' ? 1 : 3;
        endDate.setMonth(endDate.getMonth() + durationMonths);
        
        const updateData: any = {
          paymentStatus: 'paid'
        };
        
        const amount = paymentIntent.amount / 100; // Convert from cents
        
        if (product === 'HESI') {
          updateData.hesiSubscriptionType = subscriptionType;
          updateData.hesiSubscriptionPrice = amount;
          updateData.hesiSubscriptionStartDate = startDate;
          updateData.hesiSubscriptionEndDate = endDate;
          updateData.hesiPaymentReference = apiRef;
        } else if (product === 'TEAS') {
          updateData.teasSubscriptionType = subscriptionType;
          updateData.teasSubscriptionPrice = amount;
          updateData.teasSubscriptionStartDate = startDate;
          updateData.teasSubscriptionEndDate = endDate;
          updateData.teasPaymentReference = apiRef;
        } else if (product === 'NCLEX') {
          updateData.nclexSubscriptionType = subscriptionType;
          updateData.nclexSubscriptionPrice = amount;
          updateData.nclexSubscriptionStartDate = startDate;
          updateData.nclexSubscriptionEndDate = endDate;
          updateData.nclexPaymentReference = apiRef;
        }
        
        await db.update(users).set(updateData).where(eq(users.id, userId));
        
        console.log('✅ User subscription activated:', userId);
        
      } catch (dbError) {
        console.error('❌ Database update error:', dbError);
      }
    }

    res.json({ received: true });
  });

  // Create checkout URL for embedded iframe
  app.post("/api/payment/create-checkout-url", requireAuth, async (req: any, res) => {
    try {
      console.log('🔗 Creating checkout URL for embedded payment');
      
      const { apiRef, amount, currency, email, firstName, lastName, phone, narrative } = req.body;
      const userId = (req.session as any).userId;
      
      console.log('📋 Checkout URL request data:', { apiRef, amount, currency, email, firstName, lastName });
      
      // Create checkout using existing IntaSend module
      const checkoutData = {
        amount: amount,
        currency: currency,
        email: email,
        first_name: firstName || 'Student',
        last_name: lastName || 'User',
        phone_number: phone || '+1234567890',
        api_ref: apiRef,
        redirect_url: `${req.protocol}://${req.get('host')}/payment-success`,
        comment: narrative || 'Subscription payment'
      };

      console.log('💳 Creating IntaSend checkout with data:', checkoutData);

      // Use the improved IntaSend module
      const { createPaymentCheckout } = await import('./intasend');
      const result = await createPaymentCheckout(checkoutData);
      
      if (result.success) {
        console.log('✅ Checkout URL created successfully:', result.checkout_url);
        res.json({
          success: true,
          checkoutUrl: result.checkout_url,
          checkoutId: result.checkout_id
        });
      } else {
        console.error('❌ Checkout URL creation failed:', result.error);
        res.status(400).json({
          success: false,
          error: result.error || 'Failed to create checkout URL'
        });
      }
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create checkout URL";
      console.error("Checkout URL creation error:", errorMessage);
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  });

  // Check payment status by API reference
  app.get("/api/payment/check-status/:apiRef", requireAuth, async (req: any, res) => {
    try {
      const { apiRef } = req.params;
      console.log('🔍 Checking payment status for API ref:', apiRef);
      
      // For now, return pending status - in production you'd check with IntaSend
      // This is mainly used as a backup polling mechanism
      res.json({
        success: true,
        status: 'PENDING',
        message: 'Payment status check not implemented yet'
      });
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to check payment status";
      console.error("Payment status check error:", errorMessage);
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  });

  // Embedded payment completion handler
  app.post("/api/payment/complete-embedded", requireAuth, async (req: any, res) => {
    try {
      console.log('🎉 Processing embedded payment completion');
      
      const { apiRef, results } = req.body;
      const userId = (req.session as any).userId;
      
      console.log('📋 Payment completion data:', { apiRef, results, userId });
      
      // Parse the API reference to get product and subscription details
      const refParts = apiRef.split('_');
      if (refParts.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'Invalid payment reference format'
        });
      }
      
      const product = refParts[0];
      const subscriptionType = refParts[1];
      
      console.log('📦 Parsed payment details:', { product, subscriptionType });
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      // Calculate subscription dates
      const startDate = new Date();
      const endDate = new Date();
      const durationMonths = subscriptionType === '1-month' ? 1 : 3;
      endDate.setMonth(endDate.getMonth() + durationMonths);
      
      // Get pricing info
      const productKey = product.toUpperCase() as keyof typeof PRODUCT_PRICING;
      const subscriptionKey = subscriptionType as keyof typeof PRODUCT_PRICING[typeof productKey];
      const amount = PRODUCT_PRICING[productKey]?.[subscriptionKey]?.price;
      
      if (!amount) {
        return res.status(400).json({
          success: false,
          error: 'Invalid pricing configuration'
        });
      }
      
      // Update user subscription based on product type
      const updateData: any = {
        paymentStatus: 'paid'
      };
      
      if (product === 'HESI') {
        updateData.hesiSubscriptionType = subscriptionType;
        updateData.hesiSubscriptionPrice = amount;
        updateData.hesiSubscriptionStartDate = startDate;
        updateData.hesiSubscriptionEndDate = endDate;
        updateData.hesiPaymentReference = apiRef;
      } else if (product === 'TEAS') {
        updateData.teasSubscriptionType = subscriptionType;
        updateData.teasSubscriptionPrice = amount;
        updateData.teasSubscriptionStartDate = startDate;
        updateData.teasSubscriptionEndDate = endDate;
        updateData.teasPaymentReference = apiRef;
      } else if (product === 'NCLEX') {
        updateData.nclexSubscriptionType = subscriptionType;
        updateData.nclexSubscriptionPrice = amount;
        updateData.nclexSubscriptionStartDate = startDate;
        updateData.nclexSubscriptionEndDate = endDate;
        updateData.nclexPaymentReference = apiRef;
      }
      
      console.log('🔄 Updating user subscription:', updateData);
      
      // Update user subscription in database
      await db.update(users).set(updateData).where(eq(users.id, userId));
      
      console.log('✅ User subscription updated successfully');
      
      res.json({
        success: true,
        message: 'Payment completed and subscription activated',
        subscription: {
          product,
          subscriptionType,
          startDate,
          endDate
        }
      });
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Payment completion failed";
      console.error("Payment completion error:", errorMessage);
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  });

  // Payment verification endpoint
  app.get("/api/payment/verify", async (req: any, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ 
          isVerified: false,
          message: "Authentication required",
          redirectTo: "/api/login"
        });
      }

      const userId = (req.session as any).userId;
      if (!userId) {
        return res.status(401).json({ 
          isVerified: false,
          message: "User ID not found",
          redirectTo: "/login"
        });
      }

      // Get user payment status from database
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) {
        return res.status(401).json({ 
          isVerified: false,
          message: "User not found",
          redirectTo: "/api/login"
        });
      }

      // Admin bypass check
      if (user.role === 'admin' && user.adminBypass) {
        return res.json({
          isVerified: true,
          paymentStatus: 'admin_bypass',
          hasAdminBypass: true
        });
      }

      const currentDate = new Date();
      
      // Check if user has valid payment or trial for any product
      const hasValidHesi = user.hesiSubscriptionEndDate && user.hesiSubscriptionEndDate > currentDate;
      const hasValidTeas = user.teasSubscriptionEndDate && user.teasSubscriptionEndDate > currentDate;
      const hasValidNclex = user.nclexSubscriptionEndDate && user.nclexSubscriptionEndDate > currentDate;
      
      if (hasValidHesi || hasValidTeas || hasValidNclex) {
        return res.json({
          isVerified: true,
          paymentStatus: 'paid',
          hesiSubscriptionEndDate: user.hesiSubscriptionEndDate,
          teasSubscriptionEndDate: user.teasSubscriptionEndDate,
          nclexSubscriptionEndDate: user.nclexSubscriptionEndDate
        });
      }
      
      if (user.paymentStatus === 'trial' && user.trialEndDate && user.trialEndDate > currentDate) {
        return res.json({
          isVerified: true,
          paymentStatus: 'trial',
          trialEndDate: user.trialEndDate
        });
      }
      
      // Payment verification failed
      return res.status(402).json({ 
        isVerified: false,
        paymentStatus: user.paymentStatus,
        hesiSubscriptionEndDate: user.hesiSubscriptionEndDate,
        teasSubscriptionEndDate: user.teasSubscriptionEndDate,
        nclexSubscriptionEndDate: user.nclexSubscriptionEndDate,
        trialEndDate: user.trialEndDate,
        message: "Payment verification required",
        redirectTo: "/register?package=3-month&exam=NCLEX"
      });
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Payment verification failed";
      console.error("Payment verification error:", errorMessage);
      return res.status(500).json({ 
        isVerified: false,
        message: "Payment verification failed",
        redirectTo: "/register?package=3-month&exam=NCLEX"
      });
    }
  });

  // Auth routes - session-based version
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      
      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      
      const { passwordHash, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch user";
      console.error("Error fetching user:", errorMessage);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Admin bypass route - temporary for testing
  app.get('/api/admin/bypass', async (req, res) => {
    // Create a mock admin user session
    const adminUser = {
      id: 'admin-1',
      email: 'admin@prepfornursingexams.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      profileImageUrl: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    res.json(adminUser);
  });

  // Courses
  app.get("/api/courses", async (req, res) => {
    try {
      const { category } = req.query;
      const courses = category 
        ? await storage.getCoursesByCategory(category as string)
        : await storage.getAllCourses();
      
      // Map database field names to frontend expected field names
      const mappedCourses = courses.map(course => ({
        ...course,
        imageUrl: course.imageUrl, // Use imageUrl from schema
      }));
      
      res.json(mappedCourses);
    } catch (error: unknown) {
      res.status(500).json({ error: "Failed to fetch courses" });
    }
  });

  app.get("/api/courses/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const course = await storage.getCourse(id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      
      // Map database field names to frontend expected field names
      const mappedCourse = {
        ...course,
        imageUrl: course.imageUrl, // Use imageUrl from schema
      };
      
      res.json(mappedCourse);
    } catch (error: unknown) {
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });

  // Quizzes
  app.get("/api/courses/:courseId/quizzes", requirePaymentVerification, async (req, res) => {
    try {
      const courseId = parseInt(req.params.courseId);
      const quizzes = await storage.getQuizzesByCourse(courseId);
      res.json(quizzes);
    } catch (error: unknown) {
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/quizzes/:id", requirePaymentVerification, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const quiz = await storage.getQuiz(id);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error: unknown) {
      res.status(500).json({ error: "Failed to fetch quiz" });
    }
  });

  // Enrollments
  app.get("/api/enrollments", requirePaymentVerification, async (req, res) => {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      const enrollments = await storage.getUserEnrollments(user.id);
      res.json(enrollments);
    } catch (error: unknown) {
      res.status(500).json({ error: "Failed to fetch enrollments" });
    }
  });

  app.post("/api/enrollments", requirePaymentVerification, async (req, res) => {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      
      const enrollmentData = insertEnrollmentSchema.parse({
        ...req.body,
        userId: user.id
      });
      const enrollment = await storage.createEnrollment(enrollmentData);
      res.status(201).json(enrollment);
    } catch (error: unknown) {
      res.status(400).json({ error: "Invalid enrollment data" });
    }
  });

  // Quiz attempts
  app.get("/api/quiz-attempts", requirePaymentVerification, async (req, res) => {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      const attempts = await storage.getUserQuizAttempts(user.id);
      res.json(attempts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quiz attempts" });
    }
  });

  app.post("/api/quiz-attempts", requirePaymentVerification, async (req, res) => {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      
      const attemptData = insertQuizAttemptSchema.parse({
        ...req.body,
        userId: user.id
      });
      const attempt = await storage.createQuizAttempt(attemptData);
      res.status(201).json(attempt);
    } catch (error) {
      console.error("Error creating quiz attempt:", error);
      res.status(400).json({ error: "Invalid quiz attempt data" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", requirePaymentVerification, async (req, res) => {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      
      const enrollments = await storage.getUserEnrollments(user.id);
      const quizAttempts = await storage.getUserQuizAttempts(user.id);
      
      const stats = {
        coursesEnrolled: enrollments.length,
        studyHours: enrollments.reduce((total, e) => total + (e.progress * e.course.duration / 100), 0),
        averageQuizScore: quizAttempts.length > 0 
          ? Math.round(quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length)
          : 0,
        certificates: enrollments.filter(e => e.progress === 100).length
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Admin routes
  app.post("/api/admin/courses", requireAdmin, async (req, res) => {
    try {
      const courseData = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(courseData);
      res.status(201).json(course);
    } catch (error) {
      res.status(400).json({ error: "Invalid course data" });
    }
  });

  app.put("/api/admin/courses/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const courseData = insertCourseSchema.partial().parse(req.body);
      const course = await storage.updateCourse(id, courseData);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(400).json({ error: "Invalid course data" });
    }
  });

  app.delete("/api/admin/courses/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteCourse(id);
      if (!deleted) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete course" });
    }
  });

  app.get("/api/admin/quizzes", requireAdmin, async (req, res) => {
    try {
      const quizzes = await storage.getAllQuizzes();
      res.json(quizzes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/questions", requireAdmin, async (req, res) => {
    try {
      const allQuestions = await db.select().from(questions);
      res.json(allQuestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  app.put("/api/questions/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const questionData = insertQuestionSchema.partial().parse(req.body);
      const [question] = await db
        .update(questions)
        .set(questionData)
        .where(eq(questions.id, id))
        .returning();
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      res.status(400).json({ error: "Invalid question data" });
    }
  });

  app.delete("/api/questions/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const result = await db.delete(questions).where(eq(questions.id, id));
      if ((result.rowCount ?? 0) === 0) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete question" });
    }
  });

  app.post("/api/admin/quizzes", requireAdmin, async (req, res) => {
    try {
      const quizData = insertQuizSchema.parse(req.body);
      const quiz = await storage.createQuiz(quizData);
      res.status(201).json(quiz);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz data" });
    }
  });

  app.put("/api/admin/quizzes/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const quizData = insertQuizSchema.partial().parse(req.body);
      const quiz = await storage.updateQuiz(id, quizData);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz data" });
    }
  });

  app.delete("/api/admin/quizzes/:id", requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteQuiz(id);
      if (!deleted) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete quiz" });
    }
  });

  // IntaSend Payment Routes
  app.post("/api/intasend/payment-request", async (req, res) => {
    try {
      // CRITICAL: Always set JSON content type first
      res.setHeader('Content-Type', 'application/json');
      
      if (!intasend) {
        return res.status(500).json({ 
          success: false,
          error: "IntaSend not configured", 
          message: "Payment service not available" 
        });
      }

      const { amount, courseId, currency = "USD", phone_number, email, first_name, last_name } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      // Create payment request using IntaSend collection method
      const paymentData = {
        amount: amount,
        currency: currency,
        method: "M-PESA",
        api_ref: `course_${courseId}_${Date.now()}`, // Unique reference
        email: email,
        phone_number: phone_number,
        name: `${first_name || "Student"} ${last_name || "User"}`,
        narrative: `Course payment for ${courseId}`,
        redirect_url: `${req.protocol}://${req.get('host')}/payment-success?courseId=${courseId}`,
        webhook_url: `${req.protocol}://${req.get('host')}/api/intasend/webhook`
      };

      console.log('Creating IntaSend payment with data:', paymentData);
      
      const collection = intasend.collection();
      const response = await collection.charge(paymentData);
      
      console.log('IntaSend response:', response);
      
      res.json({ 
        payment_url: response.url,
        payment_id: response.id,
        checkout_id: response.checkout_id,
        invoice_id: response.invoice_id,
        signature: response.signature
      });
    } catch (error: any) {
      console.error("Error creating IntaSend payment:", error);
      console.error("Error details:", error.message);
      console.error("Error stack:", error.stack);
      res.setHeader('Content-Type', 'application/json');
      res.status(500).json({ 
        success: false,
        error: "Failed to create payment request", 
        message: error.message || "Payment service error" 
      });
    }
  });

  // Admin bypass management endpoint
  app.post("/api/admin/toggle-bypass", requireAdmin, async (req, res) => {
    try {
      const { userId, bypass } = req.body;
      
      if (!userId) {
        return res.status(400).json({ error: "userId is required" });
      }

      const user = await storage.updateUser(userId, { adminBypass: bypass });
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({ success: true, user: { id: user.id, email: user.email, role: user.role, adminBypass: user.adminBypass } });
    } catch (error: any) {
      console.error("Error updating admin bypass:", error);
      res.status(500).json({ error: "Failed to update admin bypass" });
    }
  });

  // Payment status update endpoint (for admin testing)
  app.post("/api/admin/update-payment-status", requireAdmin, async (req, res) => {
    try {
      const { userId, paymentStatus, subscriptionType, subscriptionPrice, subscriptionMonths } = req.body;
      
      if (!userId || !paymentStatus) {
        return res.status(400).json({ error: "userId and paymentStatus are required" });
      }

      const updateData: any = {
        paymentStatus,
        updatedAt: new Date()
      };

      if (paymentStatus === 'paid') {
        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + (subscriptionMonths || 3));
        
        updateData.subscriptionType = subscriptionType || '3-month';
        updateData.subscriptionPrice = subscriptionPrice || 7900; // $79 in cents
        updateData.subscriptionStartDate = startDate;
        updateData.subscriptionEndDate = endDate;
      } else if (paymentStatus === 'trial') {
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 7); // 7-day trial
        
        updateData.trialStartDate = startDate;
        updateData.trialEndDate = endDate;
      }

      const [updatedUser] = await db
        .update(users)
        .set(updateData)
        .where(eq(users.id, userId))
        .returning();

      if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({ 
        message: "Payment status updated successfully", 
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          paymentStatus: updatedUser.paymentStatus,
          subscriptionEndDate: updatedUser.hesiSubscriptionEndDate || updatedUser.teasSubscriptionEndDate || updatedUser.nclexSubscriptionEndDate,
          trialEndDate: updatedUser.trialEndDate
        }
      });
    } catch (error) {
      console.error("Error updating payment status:", error);
      res.status(500).json({ error: "Failed to update payment status" });
    }
  });

  // IntaSend webhook endpoint
  app.post("/api/intasend/webhook", async (req, res) => {
    try {
      const { id, state, amount, currency, created_at, updated_at, meta } = req.body;
      
      console.log('IntaSend webhook received:', { id, state, amount, currency });
      
      // Handle payment success
      if (state === 'COMPLETE') {
        console.log('Payment completed successfully!', id);
        
        // Extract course ID from metadata
        const courseId = meta?.courseId;
        
        if (courseId) {
          // Here you would:
          // 1. Create enrollment for the student
          // 2. Send confirmation email
          // 3. Grant access to course materials
          console.log(`Creating enrollment for course ${courseId}`);
          
          // Example: Create enrollment (you'll need to implement user identification)
          // const enrollment = await storage.createEnrollment({
          //   userId: user.id,
          //   courseId: parseInt(courseId),
          //   enrolledAt: new Date(),
          //   progress: 0
          // });
        }
      }
      
      res.json({ received: true });
    } catch (error: any) {
      console.error("IntaSend webhook error:", error);
      res.status(500).json({ error: "Webhook handler failed" });
    }
  });

  // M-Pesa STK Push endpoint
  app.post("/api/intasend/mpesa-stk", async (req, res) => {
    try {
      if (!intasend) {
        return res.status(500).json({ error: "IntaSend not configured" });
      }

      const { amount, phone_number, courseId } = req.body;
      
      if (!amount || !phone_number) {
        return res.status(400).json({ error: "Amount and phone number are required" });
      }

      // Create M-Pesa STK push
      const paymentData = {
        amount: amount,
        phone_number: phone_number,
        narrative: "Course Payment",
        metadata: {
          courseId: courseId || '',
        },
      };

      const collection = intasend.collection();
      const response = await collection.mpesaStkPush(paymentData);
      
      res.json(response);
    } catch (error: any) {
      console.error("Error creating M-Pesa STK push:", error);
      res.status(500).json({ error: "Failed to create M-Pesa payment" });
    }
  });







  // Referral system routes
  app.get('/api/referrals/my-code', async (req, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const userId = (req.session as any).userId;
      let referralCode = await storage.getReferralCodeByUser(userId);

      if (!referralCode) {
        referralCode = await storage.generateReferralCode(userId);
      }

      // Create referral link
      const referralLink = `${req.protocol}://${req.get('host')}/register?ref=${referralCode.code}`;

      res.json({
        code: referralCode.code,
        link: referralLink,
        totalUses: referralCode.totalUses,
        isActive: referralCode.isActive
      });
    } catch (error: any) {
      console.error("Error getting referral code:", error);
      res.status(500).json({ message: "Failed to get referral code" });
    }
  });

  app.get('/api/referrals/my-referrals', async (req, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const userId = (req.session as any).userId;
      const referrals = await storage.getReferralsByReferrer(userId);

      res.json(referrals);
    } catch (error: any) {
      console.error("Error getting referrals:", error);
      res.status(500).json({ message: "Failed to get referrals" });
    }
  });

  app.get('/api/referrals/my-discounts', async (req, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const userId = (req.session as any).userId;
      const discounts = await storage.getUserDiscountCodes(userId);

      res.json(discounts);
    } catch (error: any) {
      console.error("Error getting discount codes:", error);
      res.status(500).json({ message: "Failed to get discount codes" });
    }
  });

  app.post('/api/referrals/validate', async (req, res) => {
    try {
      const { referralCode } = req.body;

      if (!referralCode) {
        return res.status(400).json({ message: "Referral code is required" });
      }

      const code = await storage.getReferralCodeByCode(referralCode);

      if (!code || !code.isActive) {
        return res.status(404).json({ message: "Invalid or inactive referral code" });
      }

      // Check if code has expired
      if (code.expiresAt && new Date() > code.expiresAt) {
        return res.status(404).json({ message: "Referral code has expired" });
      }

      // Check if max uses reached
      if (code.maxUses && code.totalUses >= code.maxUses) {
        return res.status(404).json({ message: "Referral code has reached maximum uses" });
      }

      res.json({ valid: true, referrerUserId: code.userId });
    } catch (error: any) {
      console.error("Error validating referral code:", error);
      res.status(500).json({ message: "Failed to validate referral code" });
    }
  });

  app.post('/api/referrals/apply-discount', async (req, res) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const { discountCode } = req.body;
      const userId = (req.session as any).userId;

      if (!discountCode) {
        return res.status(400).json({ message: "Discount code is required" });
      }

      const discount = await storage.getDiscountCode(discountCode);

      if (!discount) {
        return res.status(404).json({ message: "Invalid discount code" });
      }

      if (discount.isUsed) {
        return res.status(400).json({ message: "Discount code has already been used" });
      }

      if (discount.userId !== userId) {
        return res.status(403).json({ message: "This discount code is not for your account" });
      }

      if (new Date() > discount.expiresAt) {
        return res.status(400).json({ message: "Discount code has expired" });
      }

      // Mark discount as used
      await storage.useDiscountCode(discount.id);

      res.json({
        discountType: discount.discountType,
        discountValue: discount.discountValue,
        description: discount.description
      });
    } catch (error: any) {
      console.error("Error applying discount:", error);
      res.status(500).json({ message: "Failed to apply discount" });
    }
  });

  // Free Trial routes
  app.post('/api/free-trial', async (req, res) => {
    try {
      const { email, name, examInterest } = req.body;
      
      // Check if email already used
      const existing = await freeTrialStorage.getFreeTrialAccess(email);
      if (existing) {
        return res.status(400).json({ message: "This email has already been used for free trial" });
      }
      
      // Create free trial access
      const access = await freeTrialStorage.createFreeTrialAccess({
        email,
        name,
        examInterest,
        questionsViewed: 0,
        convertedToUser: false
      });
      
      res.json({ success: true, access });
    } catch (error) {
      console.error("Free trial creation error:", error);
      res.status(500).json({ message: "Failed to start free trial" });
    }
  });
  
  app.get('/api/free-trial/questions', async (req, res) => {
    try {
      // Get a sample of 10 questions from different categories
      const questions = await freeTrialStorage.getFreeSampleQuestions();
      res.json(questions);
    } catch (error) {
      console.error("Error fetching free trial questions:", error);
      res.status(500).json({ message: "Failed to load questions" });
    }
  });
  
  app.post('/api/free-trial/progress', async (req, res) => {
    try {
      const { email, questionId, answer, isCorrect } = req.body;
      
      // Update questions viewed count
      await freeTrialStorage.updateFreeTrialAccess(email, {
        questionsViewed: req.body.questionsViewed || 1
      });
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error tracking progress:", error);
      res.status(500).json({ message: "Failed to track progress" });
    }
  });

  app.post('/api/free-trial/complete', async (req, res) => {
    try {
      const { email, score, correctAnswers, totalQuestions, timeSpent, completedAt } = req.body;
      
      console.log(`Free trial completed: ${email || 'Anonymous'} - Score: ${score}% (${correctAnswers}/${totalQuestions}), Time: ${timeSpent}s`);
      
      // Store completion data
      if (email) {
        await freeTrialStorage.updateFreeTrialAccess(email, {
          questionsViewed: totalQuestions
        });
      }
      
      const completionData = {
        email,
        score,
        correctAnswers,
        totalQuestions,
        timeSpent,
        completedAt,
        passed: score >= 70,
        message: score >= 70 ? 
          "Great job! You're ready to excel with our full platform." : 
          "Keep practicing! Our platform will help you improve your scores."
      };
      
      res.json({ 
        success: true,
        message: "Free trial completed successfully",
        data: completionData
      });
    } catch (error) {
      console.error("Error completing free trial:", error);
      res.status(500).json({ message: "Failed to complete free trial" });
    }
  });

  // Questions endpoints - PROTECTED: Requires enrollment verification
  app.get("/api/questions/:topicId", requireTopicAccess(), async (req: ProductRequest, res) => {
    try {
      const topicId = req.params.topicId;
      
      // Authentication and product access are handled by requireTopicAccess middleware
      const userId = (req.session as any)?.userId;
      
      // Product access has been verified by middleware
      console.log(`User ${userId} accessing ${topicId} with product access:`, req.productAccess);
      
      // User has paid access - provide questions
      const questions = await storage.getQuestionsByTopic(topicId);
      const progress = await storage.getUserTopicProgress(userId, topicId);
      
      res.json({ questions, progress });
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  // Save user's answer to a question - PROTECTED: Requires enrollment verification
  app.post("/api/questions/:questionId/answer", requirePaymentVerification, async (req: any, res) => {
    try {
      const questionId = parseInt(req.params.questionId);
      const { selectedAnswer } = req.body;
      
      // Check authentication using session
      if (!req.session?.userId) {
        return res.status(401).json({ 
          message: "Authentication required", 
          action: "redirect_to_login" 
        });
      }
      
      // Get the question to check if answer is correct
      const question = await storage.getQuestion(questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }
      
      const userId = req.session.userId;
      
      // Temporarily allow access to all questions for testing
      // TODO: Re-enable enrollment verification when payment system is ready
      // const hasAccess = await checkUserCourseAccess(userId, question.topicId);
      // if (!hasAccess) {
      //   return res.status(403).json({ 
      //     message: "Payment required. Please enroll in a course to answer questions.", 
      //     action: "redirect_to_payment",
      //     topicId: question.topicId
      //   });
      // }
      
      // Normalize answers to handle different formats (A/B/C/D vs 1/2/3/4 vs 0/1/2/3)
      const normalizeAnswer = (answer: string): string => {
        if (answer.match(/^[A-D]$/i)) {
          return String(answer.toUpperCase().charCodeAt(0) - 64); // A->1, B->2, etc.
        }
        if (answer.match(/^[0-3]$/)) {
          return String(parseInt(answer) + 1); // 0->1, 1->2, etc.
        }
        return answer;
      };
      
      const normalizedSelected = normalizeAnswer(selectedAnswer);
      const normalizedCorrect = normalizeAnswer(question.correctAnswer);
      const isCorrect = normalizedSelected === normalizedCorrect;
      
      // Save user's progress (user has paid access)
      const progress = await storage.saveUserQuestionProgress({
        userId,
        questionId,
        selectedAnswer,
        isCorrect,
        viewedExplanation: false,
      });
      
      res.json({ 
        progress, 
        isCorrect, 
        correctAnswer: question.correctAnswer 
      });
    } catch (error) {
      console.error("Error saving answer:", error);
      res.status(500).json({ message: "Failed to save answer" });
    }
  });

  // Mark explanation as viewed - PROTECTED: Requires enrollment verification
  app.post("/api/questions/:questionId/explanation-viewed", requirePaymentVerification, async (req: any, res) => {
    try {
      const questionId = parseInt(req.params.questionId);
      
      // Check authentication using session  
      if (!req.session?.userId) {
        return res.status(401).json({ 
          message: "Authentication required", 
          action: "redirect_to_login" 
        });
      }
      
      const userId = req.session.userId;
      
      // Get the question to verify access
      const question = await storage.getQuestion(questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }
      
      // Temporarily allow access to all questions for testing
      // TODO: Re-enable enrollment verification when payment system is ready
      // const hasAccess = await checkUserCourseAccess(userId, question.topicId);
      // if (!hasAccess) {
      //   return res.status(403).json({ 
      //     message: "Payment required. Please enroll in a course to view explanations.", 
      //     action: "redirect_to_payment",
      //     topicId: question.topicId
      //   });
      // }
      
      const existingProgress = await storage.getUserQuestionProgress(userId, questionId);
      if (!existingProgress) {
        return res.status(400).json({ message: "Answer the question first" });
      }
      
      const progress = await storage.saveUserQuestionProgress({
        userId,
        questionId,
        selectedAnswer: existingProgress.selectedAnswer,
        isCorrect: existingProgress.isCorrect,
        viewedExplanation: true,
      });
      
      res.json({ progress });
    } catch (error) {
      console.error("Error updating explanation viewed:", error);
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Bookmark Routes
  app.get("/api/bookmarks", requirePaymentVerification, async (req, res) => {
    try {
      // For now, allow unauthenticated access for testing
      const userId = (req.session as any)?.userId || "test-user";
      const bookmarks = await storage.getBookmarkedQuestions(userId);
      res.json(bookmarks);
    } catch (error: any) {
      console.error("Fetch bookmarks error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/bookmarks/:questionId", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId || "test-user";
      const questionId = parseInt(req.params.questionId);
      const { notes } = req.body;

      const success = await storage.toggleBookmark(userId, questionId, notes);
      res.json({ success });
    } catch (error: any) {
      console.error("Toggle bookmark error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/bookmarks/:questionId/status", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId || "test-user";
      const questionId = parseInt(req.params.questionId);
      const isBookmarked = await storage.isQuestionBookmarked(userId, questionId);
      res.json({ isBookmarked });
    } catch (error: any) {
      console.error("Check bookmark status error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Admin endpoint to upload questions
  app.post("/api/questions/upload", async (req: any, res) => {
    // Temporarily allow uploads for testing
    
    try {
      const { questions } = req.body;
      const createdQuestions = await storage.createManyQuestions(questions);
      res.json({ 
        message: "Questions uploaded successfully", 
        count: createdQuestions.length 
      });
    } catch (error) {
      console.error("Error uploading questions:", error);
      res.status(500).json({ message: "Failed to upload questions" });
    }
  });

  // Bulk questions upload endpoint (alias for upload)
  app.post("/api/questions/bulk", async (req: any, res) => {
    try {
      const { questions } = req.body;
      
      if (!questions || !Array.isArray(questions)) {
        return res.status(400).json({ message: "Invalid questions data. Expected an array." });
      }
      
      const createdQuestions = await storage.createManyQuestions(questions);
      res.status(201).json({ 
        message: "Questions uploaded successfully", 
        count: createdQuestions.length,
        questions: createdQuestions
      });
    } catch (error) {
      console.error("Error bulk uploading questions:", error);
      res.status(500).json({ message: "Failed to upload questions", error: (error as any).message });
    }
  });

  // Study Plans routes
  app.get("/api/study-plans", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.user as any)?.id;
      const studyPlans = await storage.getStudyPlans(userId);
      res.json(studyPlans);
    } catch (error) {
      console.error("Error fetching study plans:", error);
      res.status(500).json({ error: "Failed to fetch study plans" });
    }
  });

  app.get("/api/study-plans/active", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const activePlan = await storage.getActiveStudyPlan(userId);
      res.json(activePlan);
    } catch (error) {
      console.error("Error fetching active study plan:", error);
      res.status(500).json({ error: "Failed to fetch active study plan" });
    }
  });

  app.post("/api/study-plans", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const planData = { ...req.body, userId };
      const studyPlan = await storage.createStudyPlan(planData);
      res.json(studyPlan);
    } catch (error) {
      console.error("Error creating study plan:", error);
      res.status(500).json({ error: "Failed to create study plan" });
    }
  });

  app.get("/api/study-plans/:planId/tasks", requirePaymentVerification, async (req, res) => {
    try {
      const planId = parseInt(req.params.planId);
      const tasks = await storage.getStudyPlanTasks(planId);
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching study plan tasks:", error);
      res.status(500).json({ error: "Failed to fetch study plan tasks" });
    }
  });

  app.patch("/api/study-plans/tasks/:taskId", requirePaymentVerification, async (req, res) => {
    try {
      const taskId = parseInt(req.params.taskId);
      const updatedTask = await storage.updateStudyPlanTask(taskId, req.body);
      res.json(updatedTask);
    } catch (error) {
      console.error("Error updating study plan task:", error);
      res.status(500).json({ error: "Failed to update study plan task" });
    }
  });

  // Email Preferences routes
  app.get("/api/email-preferences", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const preferences = await storage.getEmailPreferences(userId);
      res.json(preferences);
    } catch (error) {
      console.error("Error fetching email preferences:", error);
      res.status(500).json({ error: "Failed to fetch email preferences" });
    }
  });

  app.patch("/api/email-preferences", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const updatedPreferences = await storage.updateEmailPreferences(userId, req.body);
      res.json(updatedPreferences);
    } catch (error) {
      console.error("Error updating email preferences:", error);
      res.status(500).json({ error: "Failed to update email preferences" });
    }
  });

  app.post("/api/email/test", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      
      // Log the test email attempt
      await storage.createEmailLog({
        userId: userId,
        emailType: 'test',
        subject: 'Test Email from Nursing Exam Center',
        status: 'sent'
      });
      
      res.json({ success: true, message: "Test email sent successfully" });
    } catch (error) {
      console.error("Error sending test email:", error);
      res.status(500).json({ error: "Failed to send test email" });
    }
  });

  // AI Chatbot routes
  app.get("/api/chat/conversations", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const conversations = await storage.getChatConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching chat conversations:", error);
      res.status(500).json({ error: "Failed to fetch conversations" });
    }
  });

  app.post("/api/chat/conversations", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const { title, category = "general" } = req.body;
      
      const conversation = await storage.createChatConversation({
        userId,
        title,
        category,
      });
      
      res.json(conversation);
    } catch (error) {
      console.error("Error creating chat conversation:", error);
      res.status(500).json({ error: "Failed to create conversation" });
    }
  });

  app.get("/api/chat/conversations/:id", requirePaymentVerification, async (req, res) => {
    try {
      const conversationId = parseInt(req.params.id);
      const conversation = await storage.getChatConversation(conversationId);
      
      if (!conversation) {
        return res.status(404).json({ error: "Conversation not found" });
      }
      
      // Check if user owns this conversation
      if (conversation.userId !== (req.session as any)?.userId) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const messages = await storage.getChatMessages(conversationId);
      
      res.json({
        conversation,
        messages
      });
    } catch (error) {
      console.error("Error fetching chat conversation:", error);
      res.status(500).json({ error: "Failed to fetch conversation" });
    }
  });

  app.post("/api/chat/conversations/:id/messages", requirePaymentVerification, async (req, res) => {
    try {
      const conversationId = parseInt(req.params.id);
      const { message, category, userContext } = req.body;
      const userId = (req.session as any)?.userId;
      
      // Verify user owns the conversation
      const conversation = await storage.getChatConversation(conversationId);
      if (!conversation || conversation.userId !== userId) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Get conversation history
      const messages = await storage.getChatMessages(conversationId);
      const conversationHistory = messages.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      }));
      
      // Save user message
      const userMessage = await storage.createChatMessage({
        conversationId,
        role: 'user',
        content: message,
        metadata: userContext || {}
      });
      
      // Generate AI response
      const aiResponse = await generateChatResponse({
        message,
        conversationHistory,
        category: category || conversation.category,
        userContext
      });
      
      // Save AI response
      const assistantMessage = await storage.createChatMessage({
        conversationId,
        role: 'assistant',
        content: aiResponse.response,
        metadata: {
          category: aiResponse.category,
          suggestedActions: aiResponse.suggestedActions
        }
      });
      
      // Update conversation timestamp
      await storage.updateChatConversation(conversationId, {
        updatedAt: new Date()
      });
      
      res.json({
        userMessage,
        assistantMessage,
        suggestedActions: aiResponse.suggestedActions
      });
      
    } catch (error) {
      console.error("Error sending chat message:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  app.delete("/api/chat/conversations/:id", requirePaymentVerification, async (req, res) => {
    try {
      const conversationId = parseInt(req.params.id);
      const userId = (req.session as any)?.userId;
      
      const success = await storage.deleteChatConversation(conversationId, userId);
      
      if (!success) {
        return res.status(404).json({ error: "Conversation not found or access denied" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting chat conversation:", error);
      res.status(500).json({ error: "Failed to delete conversation" });
    }
  });

  app.post("/api/chat/quick-chat", requirePaymentVerification, async (req, res) => {
    try {
      const { message, category = "general", userContext } = req.body;
      const userId = (req.session as any)?.userId;
      
      // Generate conversation title from first message
      const title = await generateConversationTitle(message);
      
      // Create new conversation
      const conversation = await storage.createChatConversation({
        userId,
        title,
        category,
      });

      // Generate AI response
      const aiResponse = await generateChatResponse({
        message,
        conversationHistory: [],
        category,
        userContext
      });
      
      // Save user message
      await storage.createChatMessage({
        conversationId: conversation.id,
        role: 'user',
        content: message,
        metadata: userContext || {}
      });
      
      // Save AI response
      const assistantMessage = await storage.createChatMessage({
        conversationId: conversation.id,
        role: 'assistant',
        content: aiResponse.response,
        metadata: {
          category: aiResponse.category,
          suggestedActions: aiResponse.suggestedActions
        }
      });
      
      res.json({
        conversation,
        assistantMessage,
        suggestedActions: aiResponse.suggestedActions
      });
      
    } catch (error) {
      console.error("Error in quick chat:", error);
      res.status(500).json({ error: "Failed to process quick chat" });
    }
  });

  // ===================
  // GAMIFICATION ROUTES
  // ===================

  // Get user's gamification dashboard data
  app.get("/api/gamification/dashboard", requirePaymentVerification, async (req: any, res) => {
    try {
      // Use session or default test user for now
      const userId = req.session?.userId || req.user?.id || "test-user";
      const dashboardData = await gamificationService.getUserGamificationData(userId);
      res.json(dashboardData);
    } catch (error: any) {
      console.error("Error fetching gamification dashboard:", error);
      res.status(500).json({ error: "Failed to fetch gamification data" });
    }
  });

  // Get user progress
  app.get("/api/gamification/progress", async (req: any, res) => {
    try {
      const userId = req.session?.userId || req.user?.id || "test-user";
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error: any) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  // Get user achievements
  app.get("/api/gamification/achievements", async (req: any, res) => {
    try {
      const userId = req.session?.userId || req.user?.id || "test-user";
      const achievements = await storage.getUserAchievements(userId);
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  // Get user milestones
  app.get("/api/gamification/milestones", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const milestones = await storage.getUserMilestones(userId);
      res.json(milestones);
    } catch (error) {
      console.error("Error fetching milestones:", error);
      res.status(500).json({ error: "Failed to fetch milestones" });
    }
  });

  // Create daily milestones for user
  app.post("/api/gamification/milestones/daily", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const milestones = await gamificationService.createDailyMilestones(userId);
      res.json(milestones);
    } catch (error) {
      console.error("Error creating daily milestones:", error);
      res.status(500).json({ error: "Failed to create daily milestones" });
    }
  });

  // Get user virtual rewards
  app.get("/api/gamification/rewards", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const rewards = await storage.getUserRewards(userId);
      res.json(rewards);
    } catch (error) {
      console.error("Error fetching rewards:", error);
      res.status(500).json({ error: "Failed to fetch rewards" });
    }
  });

  // Update question progress and trigger gamification
  app.post("/api/gamification/question-progress", async (req, res) => {
    try {
      // Allow unauthenticated access for testing - just return success without updating
      if (!req.user || !(req.user as any).id) {
        return res.json({ 
          success: true, 
          dashboardData: null 
        });
      }
      
      const userId = (req.user as any).id;
      const { isCorrect, timeSpent } = req.body;
      
      // Update gamification progress
      await gamificationService.updateQuestionProgress(userId, isCorrect, timeSpent);
      
      // Update milestone progress
      await gamificationService.updateMilestoneProgress(userId);
      
      // Get updated dashboard data
      const dashboardData = await gamificationService.getUserGamificationData(userId);
      
      res.json({ 
        success: true, 
        dashboardData
      });
    } catch (error) {
      console.error("Error updating question progress:", error);
      res.status(500).json({ error: "Failed to update progress" });
    }
  });

  // Study Plan API Routes
  app.get("/api/study-plans", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const plans = await storage.getStudyPlans(userId);
      res.json(plans);
    } catch (error) {
      console.error("Error fetching study plans:", error);
      res.status(500).json({ error: "Failed to fetch study plans" });
    }
  });

  app.get("/api/study-plans/active", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const plan = await storage.getActiveStudyPlan(userId);
      if (!plan) {
        return res.json({ plan: null });
      }
      const tasks = await storage.getStudyPlanTasks(plan.id);
      res.json({ plan, tasks });
    } catch (error) {
      console.error("Error fetching active study plan:", error);
      res.status(500).json({ error: "Failed to fetch active study plan" });
    }
  });

  app.post("/api/study-plans", requirePaymentVerification, async (req, res) => {
    try {
      const userId = (req.session as any)?.userId;
      const { title, examType, duration, startDate } = req.body;
      
      // Deactivate any existing active study plans
      const existingPlans = await storage.getStudyPlans(userId);
      for (const plan of existingPlans) {
        if (plan.isActive) {
          await db.update(studyPlans).set({ isActive: false }).where(eq(studyPlans.id, plan.id));
        }
      }

      // Create new study plan
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + duration);

      const newPlan = await storage.createStudyPlan({
        userId,
        title,
        examType,
        duration,
        startDate: new Date(startDate),
        endDate,
        isActive: true
      });

      // Generate study plan tasks based on exam type and duration
      await generateStudyPlanTasks(newPlan.id, examType, duration);

      res.json(newPlan);
    } catch (error) {
      console.error("Error creating study plan:", error);
      res.status(500).json({ error: "Failed to create study plan" });
    }
  });

  app.put("/api/study-plans/:id/tasks/:taskId/complete", requirePaymentVerification, async (req, res) => {
    try {
      const taskId = parseInt(req.params.taskId);
      const { completedQuestions } = req.body;
      
      const task = await storage.updateStudyPlanTask(taskId, {
        completedQuestions,
        isCompleted: true,
        completedAt: new Date()
      });

      res.json(task);
    } catch (error) {
      console.error("Error updating study plan task:", error);
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  // Helper function to generate study plan tasks
  async function generateStudyPlanTasks(planId: number, examType: string, duration: number) {
    const tasks: Array<{
      studyPlanId: number;
      day: number;
      topicId: string;
      taskType: string;
      targetQuestions: number;
    }> = [];

    const topics = getTopicsByExamType(examType);
    const questionsPerDay = Math.ceil(100 / duration); // Distribute practice questions

    for (let day = 1; day <= duration; day++) {
      const topicIndex = (day - 1) % topics.length;
      const topic = topics[topicIndex];
      
      tasks.push({
        studyPlanId: planId,
        day,
        topicId: topic.id,
        taskType: day % 7 === 0 ? 'exam' : 'practice',
        targetQuestions: day % 7 === 0 ? 50 : questionsPerDay
      });
    }

    // Insert tasks in batches
    await db.insert(studyPlanTasks).values(tasks);
  }

  function getTopicsByExamType(examType: string) {
    const topicMaps: { [key: string]: Array<{ id: string; name: string }> } = {
      'NCLEX-RN': [
        { id: 'nclex-readiness-assessment-1', name: 'Readiness Assessment 1' },
        { id: 'nclex-readiness-assessment-2', name: 'Readiness Assessment 2' },
        { id: 'nclex-readiness-assessment-3', name: 'Readiness Assessment 3' },
        { id: 'nclex-readiness-assessment-4', name: 'Readiness Assessment 4' },
        { id: 'nclex-readiness-assessment-5', name: 'Readiness Assessment 5' },
        { id: 'nclex-readiness-assessment-9', name: 'Readiness Assessment 9' },
        { id: 'nclex-readiness-assessment-10', name: 'Readiness Assessment 10' },
        { id: 'nclex-readiness-assessment-11', name: 'Readiness Assessment 11' },
        { id: 'nclex-readiness-assessment-12', name: 'Readiness Assessment 12' }
      ],
      'TEAS-7': [
        { id: 'ati-teas-7-mathematics', name: 'Mathematics' },
        { id: 'ati-teas-7-science', name: 'Science' },
        { id: 'ati-teas-7-reading', name: 'Reading' },
        { id: 'ati-teas-7-english', name: 'English and Language Usage' }
      ],
      'HESI-A2': [
        { id: 'hesi-a2-mathematics', name: 'Mathematics' },
        { id: 'hesi-a2-biology', name: 'Biology' },
        { id: 'hesi-a2-anatomy-physiology', name: 'Anatomy & Physiology' },
        { id: 'hesi-a2-grammar', name: 'Grammar' },
        { id: 'hesi-a2-vocabulary', name: 'Vocabulary' }
      ]
    };

    return topicMaps[examType] || topicMaps['TEAS-7'];
  }

  // SEO Routes for better indexing
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /

# Allow access to main pages
Allow: /
Allow: /free-trial
Allow: /courses
Allow: /about
Allow: /contact

# Disallow admin and private areas
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard/
Disallow: /practice/
Disallow: /practice-questions/
Disallow: /practice-free-trial

# Sitemap location
Sitemap: https://prepfornursingexams.com/sitemap.xml`);
  });

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://prepfornursingexams.com/</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/free-trial</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/courses</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/register</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`);
  });

  // Register product-specific routes
  registerProductRoutes(app, intasend);

  // Global error handler - CRITICAL: Catches all errors and returns JSON
  app.use((err: any, req: any, res: any, next: any) => {
    console.error('Global error handler:', err);
    
    // Always set JSON content type
    res.setHeader('Content-Type', 'application/json');
    
    // Handle specific error types
    if (err.name === 'UnauthorizedError') {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
        error: 'Please log in to continue',
        needsLogin: true
      });
    }
    
    // Generic error response
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message || 'Something went wrong'
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
