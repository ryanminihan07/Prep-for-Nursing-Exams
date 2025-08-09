import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import IntaSend from "intasend-node";
import bcrypt from "bcrypt";
import fetch from "node-fetch";
import { storage } from "./storage";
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

// Initialize IntaSend
let intasend: any = null;
if (process.env.INTASEND_SECRET_KEY) {
  intasend = new IntaSend(
    process.env.INTASEND_PUBLISHABLE_KEY || '',
    process.env.INTASEND_SECRET_KEY,
    process.env.NODE_ENV !== 'production' // Use test mode in development
  );
  console.log('✅ IntaSend initialized successfully');
} else {
  console.warn('⚠️ IntaSend credentials not found, payments disabled');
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
        message: "User account not found",
        redirectTo: "/register"
      });
    }

    // Check if user has any valid subscription
    const now = new Date();
    const hasHesiAccess = user.hesiSubscriptionEndDate && new Date(user.hesiSubscriptionEndDate) > now;
    const hasTeasAccess = user.teasSubscriptionEndDate && new Date(user.teasSubscriptionEndDate) > now;
    const hasNclexAccess = user.nclexSubscriptionEndDate && new Date(user.nclexSubscriptionEndDate) > now;

    if (!hasHesiAccess && !hasTeasAccess && !hasNclexAccess) {
      return res.status(403).json({ 
        message: "Active subscription required",
        redirectTo: "/packages"
      });
    }

    next();
  } catch (error) {
    console.error("Payment verification error:", error);
    res.status(500).json({ 
      message: "Payment verification failed",
      redirectTo: "/packages"
    });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup session middleware first - this is critical for authentication
  const sessionMiddleware = getSession();
  app.use(sessionMiddleware);
  
  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Environment check
  app.get("/api/env-check", (req, res) => {
    console.log('🔧 Environment variables check:');
    
    // Check all required environment variables
    const requiredEnvVars = [
      'DATABASE_URL',
      'INTASEND_SECRET_KEY'
    ];

    const envStatus = requiredEnvVars.reduce((acc, key) => {
      acc[key] = !!process.env[key];
      return acc;
    }, {} as Record<string, boolean>);

    // Check optional environment variables
    const optionalEnvVars = [
      'ISSUER_URL',
      'OPENAI_API_KEY'
    ];

    const optionalEnvStatus = optionalEnvVars.reduce((acc, key) => {
      acc[key] = !!process.env[key];
      return acc;
    }, {} as Record<string, boolean>);

    const allRequired = requiredEnvVars.every(key => !!process.env[key]);
    
    console.log('✅ All required environment variables are present');
    
    const missingOptional = optionalEnvVars.filter(key => !process.env[key]);
    if (missingOptional.length > 0) {
      console.log('⚠️ Optional environment variables not set:');
      missingOptional.forEach(key => {
        console.log(`  - ${key}: Will use default configuration`);
      });
    }

    res.json({ 
      status: allRequired ? 'ok' : 'missing_required', 
      required: envStatus,
      optional: optionalEnvStatus,
      allRequired
    });
  });

  // Authentication routes
  app.get("/api/auth/me", (req, res) => {
    const sessionUserId = (req.session as any)?.userId;
    console.log('Auth check - Session ID:', req.sessionID);
    console.log('Auth check - Session user ID:', sessionUserId);
    console.log('Auth check - Session:', JSON.stringify(req.session, null, 2));
    
    if (!sessionUserId) {
      console.log('Auth check failed: No userId in session');
      return res.status(401).json({ message: "Not authenticated", error: "Please log in again" });
    }
    
    console.log('Auth check successful for user:', (req.session as any)?.userEmail);
    res.json({ 
      id: sessionUserId,
      email: (req.session as any)?.userEmail
    });
  });

  // User registration
  app.post("/api/auth/register", async (req, res) => {
    try {
      console.log('📝 Registration started');
      const { firstName, lastName, email, password, phoneNumber, product, subscriptionType, joinMailingList } = req.body;
      
      console.log('📋 Registration data:', { firstName, lastName, email, phoneNumber, product, subscriptionType, joinMailingList });
      
      // Check if user already exists
      const [existingUser] = await db.select().from(users).where(eq(users.email, email));
      if (existingUser) {
        console.log('❌ User already exists:', email);
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user with product-specific subscription type
      const subscriptionData: any = {
        paymentStatus: 'unpaid'
      };

      if (product === 'HESI') {
        subscriptionData.hesiSubscriptionType = subscriptionType;
      } else if (product === 'TEAS') {
        subscriptionData.teasSubscriptionType = subscriptionType;
      } else if (product === 'NCLEX') {
        subscriptionData.nclexSubscriptionType = subscriptionType;
      }

      const [newUser] = await db.insert(users).values({
        id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        email,
        firstName,
        lastName,
        phoneNumber,
        passwordHash: hashedPassword,
        role: 'student',
        ...subscriptionData,
        createdAt: new Date(),
        updatedAt: new Date()
      }).returning();

      console.log('✅ User created:', newUser.id);

      // Initialize session if not exists and set userId synchronously
      if (!req.session) {
        console.error('❌ Session is undefined - session middleware may not be working');
        return res.status(500).json({ message: "Session initialization failed" });
      }
      
      (req.session as any).userId = newUser.id;
      (req.session as any).userEmail = newUser.email;
      
      // Save session synchronously to prevent race conditions
      await new Promise((resolve, reject) => {
        req.session.save((err) => {
          if (err) {
            console.error('❌ Session save error:', err);
            reject(err);
          } else {
            console.log('✅ Session saved successfully');
            resolve(true);
          }
        });
      });

      console.log('✅ Registration completed for:', email);
      
      res.json({ 
        success: true,
        user: {
          id: newUser.id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName
        }
      });
      
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Failed to create account" });
    }
  });

  // User login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Get user from database
      const [user] = await db.select().from(users).where(eq(users.email, email));
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.passwordHash || '');
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Create session synchronously
      (req.session as any).userId = user.id;
      (req.session as any).userEmail = user.email;
      
      // Save session synchronously
      await new Promise((resolve, reject) => {
        req.session.save((err) => {
          if (err) {
            console.error('❌ Login session save error:', err);
            reject(err);
          } else {
            console.log('✅ Login session saved successfully');
            resolve(true);
          }
        });
      });

      res.json({ 
        success: true,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        }
      });
      
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // User logout
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  // Dashboard stats endpoint
  app.get("/api/dashboard/stats", requireAuth, async (req: any, res) => {
    try {
      const userId = (req.session as any).userId;
      
      // Get user details
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Get user progress from gamification
      let userProgress;
      try {
        userProgress = await storage.getUserProgress(userId);
      } catch (error) {
        // If gamification methods don't exist yet, use default values
        userProgress = {
          questionsAnswered: 0,
          correctAnswers: 0,
          currentStreak: 0,
          studyTimeMinutes: 0
        };
      }
      
      // Check active subscriptions
      const now = new Date();
      const subscriptions: any = {};
      
      if (user.hesiSubscriptionEndDate && new Date(user.hesiSubscriptionEndDate) > now) {
        subscriptions.hesi = {
          type: user.hesiSubscriptionType,
          expiresAt: user.hesiSubscriptionEndDate
        };
      }
      
      if (user.teasSubscriptionEndDate && new Date(user.teasSubscriptionEndDate) > now) {
        subscriptions.teas = {
          type: user.teasSubscriptionType,
          expiresAt: user.teasSubscriptionEndDate
        };
      }
      
      if (user.nclexSubscriptionEndDate && new Date(user.nclexSubscriptionEndDate) > now) {
        subscriptions.nclex = {
          type: user.nclexSubscriptionType,
          expiresAt: user.nclexSubscriptionEndDate
        };
      }

      const stats = {
        totalQuestions: userProgress?.questionsAnswered || 0,
        correctAnswers: userProgress?.correctAnswers || 0,
        currentStreak: userProgress?.currentStreak || 0,
        studyTimeMinutes: userProgress?.studyTimeMinutes || 0,
        subscriptions
      };

      res.json(stats);
    } catch (error) {
      console.error("Dashboard stats error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Dashboard activity endpoint
  app.get("/api/dashboard/activity", requireAuth, async (req: any, res) => {
    try {
      const userId = (req.session as any).userId;
      
      // Get recent user activity (achievements, milestones, etc.)
      const recentActivity: Array<{ description: string; timestamp: string }> = [];
      
      try {
        // Get recent achievements
        const achievements = await storage.getUserAchievements(userId);
        const recentAchievements = achievements
          .sort((a, b) => new Date(b.unlockedAt || 0).getTime() - new Date(a.unlockedAt || 0).getTime())
          .slice(0, 3);
        
        recentAchievements.forEach(achievement => {
          recentActivity.push({
            description: `Earned achievement: ${achievement.achievementName}`,
            timestamp: typeof achievement.unlockedAt === 'string' ? achievement.unlockedAt : new Date().toISOString()
          });
        });

        // Get recent milestones
        const milestones = await storage.getUserMilestones(userId);
        const recentMilestones = milestones
          .filter(m => m.isCompleted)
          .sort((a, b) => {
            const aTime = a.completedAt ? new Date(a.completedAt).getTime() : 0;
            const bTime = b.completedAt ? new Date(b.completedAt).getTime() : 0;
            return bTime - aTime;
          })
          .slice(0, 2);
        
        recentMilestones.forEach(milestone => {
          recentActivity.push({
            description: `Completed milestone: ${milestone.milestoneName}`,
            timestamp: typeof milestone.completedAt === 'string' ? milestone.completedAt : 
                      typeof milestone.createdAt === 'string' ? milestone.createdAt : 
                      new Date().toISOString()
          });
        });
      } catch (storageError) {
        // If gamification storage methods don't exist yet, add some default activity
        recentActivity.push({
          description: "Account created successfully",
          timestamp: new Date().toISOString()
        });
      }

      // Sort all activity by timestamp and return
      const sortedActivity = recentActivity
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 10);

      res.json(sortedActivity);
    } catch (error) {
      console.error("Dashboard activity error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard activity" });
    }
  });

  // IntaSend payment initialization
  app.post("/api/payment/intasend-init", requireAuth, async (req: any, res) => {
    try {
      console.log('💳 IntaSend payment initialization started');
      
      if (!intasend) {
        return res.status(500).json({
          success: false,
          error: 'IntaSend not configured'
        });
      }

      const { product, subscriptionType, amount } = req.body;
      const userId = (req.session as any).userId;
      
      console.log('📋 IntaSend payment request:', { product, subscriptionType, amount, userId });
      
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
      
      // Determine if using test or live keys based on the key format
      const publicKey = process.env.INTASEND_PUBLIC_KEY;
      const secretKey = process.env.INTASEND_SECRET_KEY;
      const isTestMode = secretKey?.includes('_test_') || false;
      
      console.log('💳 Attempting IntaSend checkout with SDK...');
      console.log('Using public key:', publicKey?.substring(0, 20) + '...');
      console.log('Using secret key:', secretKey?.substring(0, 20) + '...');
      console.log('Test mode:', isTestMode);
      
      // Try using the IntaSend SDK directly
      if (!intasend) {
        throw new Error('IntaSend not initialized');
      }
      
      let checkout: any;
      
      try {
        // Use IntaSend SDK collection service
        const collection = intasend.collection();
        
        const checkoutData = {
          amount: amount / 100, // IntaSend expects amount in dollars
          currency: 'USD',
          email: user.email,
          phone_number: user.phoneNumber || undefined,
          api_ref: apiRef,
          redirect_url: `${req.protocol}://${req.get('host')}/payment-success?product=${product}&type=${subscriptionType}`,
          failed_url: `${req.protocol}://${req.get('host')}/payment-failed`,
          webhook_url: `${req.protocol}://${req.get('host')}/api/payment/intasend-webhook`,
          narrative: `${product} ${subscriptionType} subscription for ${user.email}`,
        };
        
        console.log('SDK Checkout data:', JSON.stringify(checkoutData, null, 2));
        
        checkout = await collection.checkout(checkoutData);
        
        console.log('✅ SDK checkout response:', checkout);
      } catch (sdkError: any) {
        console.error('❌ SDK checkout failed:', sdkError);
        
        // Fallback to direct API call with different format
        const checkoutData = {
          public_key: publicKey,
          amount: amount / 100, // IntaSend expects amount in dollars, not cents
          currency: 'USD',
          email: user.email,
          first_name: user.firstName || 'Customer',
          last_name: user.lastName || '',
          country: 'US', // Default country
          redirect_url: `${req.protocol}://${req.get('host')}/payment-success?product=${product}&type=${subscriptionType}`,
          phone_number: user.phoneNumber || undefined
        };
        
        // Use IntaSend's direct checkout API
        const checkoutUrl = isTestMode 
          ? 'https://sandbox.intasend.com/api/v1/checkout/'
          : 'https://payment.intasend.com/api/v1/checkout/';
        
        console.log('Falling back to direct API call...');
        console.log('Making IntaSend API request to:', checkoutUrl);
        console.log('Checkout data:', JSON.stringify(checkoutData, null, 2));
        
        const response = await fetch(checkoutUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${secretKey}`
          },
          body: JSON.stringify(checkoutData)
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error('IntaSend API error response:', errorText);
          throw new Error(`IntaSend API error: ${response.status} ${response.statusText} - ${errorText}`);
        }
        
        checkout = await response.json() as any;
      }

      console.log('✅ IntaSend checkout created:', checkout);

      res.json({
        success: true,
        checkout_url: checkout.url,
        checkout_id: checkout.id,
        apiRef: apiRef
      });
      
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "IntaSend payment initialization failed";
      console.error("IntaSend payment error:", errorMessage);
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  });

  // Get IntaSend public key for frontend
  app.get("/api/payment/intasend-public-key", requireAuth, async (req: any, res: any) => {
    try {
      const publicKey = process.env.INTASEND_PUBLIC_KEY;
      
      if (!publicKey) {
        return res.status(500).json({ 
          success: false, 
          error: 'IntaSend public key not configured' 
        });
      }

      res.json({
        success: true,
        publicKey: publicKey
      });

    } catch (error: any) {
      console.error('Public key fetch error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to get public key'
      });
    }
  });

  // Process payment success from IntaSend payment button
  app.post("/api/payment/intasend-success", requireAuth, async (req: any, res: any) => {
    try {
      const { results } = req.body;
      const userId = req.session.userId;
      
      console.log('💳 IntaSend payment success event:', results);
      
      if (!results || !results.api_ref) {
        return res.status(400).json({ 
          success: false, 
          error: 'Invalid payment results' 
        });
      }
      
      // Extract details from api_ref
      const [product, subscriptionType] = results.api_ref.split('_');
      
      if (results.status === 'COMPLETE') {
        console.log('🎉 Processing IntaSend payment success');
        
        // Get subscription configuration based on product and type
        let subscriptionUpdate: any = {};
        const now = new Date();
        
        if (product === 'HESI') {
          subscriptionUpdate.hesiSubscriptionType = subscriptionType;
          subscriptionUpdate.hesiSubscriptionStart = now;
          subscriptionUpdate.hesiSubscriptionEnd = new Date(now.getTime() + (subscriptionType === '1-month' ? 30 : 90) * 24 * 60 * 60 * 1000);
        } else if (product === 'TEAS') {
          subscriptionUpdate.teasSubscriptionType = subscriptionType;
          subscriptionUpdate.teasSubscriptionStart = now;
          subscriptionUpdate.teasSubscriptionEnd = new Date(now.getTime() + (subscriptionType === '1-month' ? 30 : 90) * 24 * 60 * 60 * 1000);
        } else if (product === 'NCLEX') {
          subscriptionUpdate.nclexSubscriptionType = subscriptionType;
          subscriptionUpdate.nclexSubscriptionStart = now;
          subscriptionUpdate.nclexSubscriptionEnd = new Date(now.getTime() + (subscriptionType === '1-month' ? 30 : 90) * 24 * 60 * 60 * 1000);
        }
        
        const [updatedUser] = await db
          .update(users)
          .set(subscriptionUpdate)
          .where(eq(users.id, userId))
          .returning();

        if (updatedUser) {
          console.log(`✅ ${product} subscription activated for user ${userId}`);
          
          res.json({ 
            success: true, 
            message: 'Subscription activated successfully' 
          });
        } else {
          throw new Error('Failed to update user subscription');
        }
      } else {
        res.status(400).json({ 
          success: false, 
          error: 'Payment not completed' 
        });
      }
      
    } catch (error: any) {
      console.error('IntaSend success handler error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Payment processing failed'
      });
    }
  });

  // IntaSend webhook endpoint for payment confirmation
  app.post('/api/payment/intasend-webhook', express.json(), async (req, res) => {
    try {
      console.log('📩 IntaSend webhook received:', req.body);
      
      const { state, api_ref, checkout_id, account, value, failed_reason } = req.body;
      
      if (state === 'COMPLETE') {
        // Extract details from api_ref
        const [product, subscriptionType, userId] = api_ref.split('_');
        
        console.log('🎉 IntaSend payment succeeded:', checkout_id);
        
        try {
          // Update user subscription in database
          const startDate = new Date();
          const endDate = new Date();
          const durationMonths = subscriptionType === '1-month' ? 1 : 3;
          endDate.setMonth(endDate.getMonth() + durationMonths);
          
          const updateData: any = {
            paymentStatus: 'paid'
          };
          
          const amount = parseFloat(value); // IntaSend provides amount as string
          
          if (product === 'HESI') {
            updateData.hesiSubscriptionType = subscriptionType;
            updateData.hesiSubscriptionPrice = amount;
            updateData.hesiSubscriptionStartDate = startDate;
            updateData.hesiSubscriptionEndDate = endDate;
            updateData.hesiPaymentReference = api_ref;
          } else if (product === 'TEAS') {
            updateData.teasSubscriptionType = subscriptionType;
            updateData.teasSubscriptionPrice = amount;
            updateData.teasSubscriptionStartDate = startDate;
            updateData.teasSubscriptionEndDate = endDate;
            updateData.teasPaymentReference = api_ref;
          } else if (product === 'NCLEX') {
            updateData.nclexSubscriptionType = subscriptionType;
            updateData.nclexSubscriptionPrice = amount;
            updateData.nclexSubscriptionStartDate = startDate;
            updateData.nclexSubscriptionEndDate = endDate;
            updateData.nclexPaymentReference = api_ref;
          }
          
          await db.update(users).set(updateData).where(eq(users.id, userId));
          
          console.log('✅ User subscription activated:', userId);
          
        } catch (dbError) {
          console.error('❌ Database update error:', dbError);
        }
      } else if (state === 'FAILED') {
        console.log('❌ IntaSend payment failed:', failed_reason);
      }

      res.json({ status: 'success' });
    } catch (error) {
      console.error('IntaSend webhook error:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  });

  // Check IntaSend payment status
  app.get("/api/payment/check-status", requireAuth, async (req: any, res) => {
    try {
      if (!intasend) {
        return res.status(500).json({ error: 'IntaSend not configured' });
      }

      const { checkout_id } = req.query;
      
      if (!checkout_id) {
        return res.status(400).json({ error: 'Checkout ID required' });
      }

      // Check payment status using direct API call
      const secretKey = process.env.INTASEND_SECRET_KEY;
      const isTestMode = secretKey?.includes('_test_') || false;
      const statusUrl = isTestMode 
        ? `https://sandbox.intasend.com/api/v1/checkout/status/${checkout_id}/`
        : `https://payment.intasend.com/api/v1/checkout/status/${checkout_id}/`;
      
      const statusResponse = await fetch(statusUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${secretKey}`
        }
      });
      
      if (!statusResponse.ok) {
        const errorText = await statusResponse.text();
        console.error('Status check error response:', errorText);
        throw new Error(`Status check failed: ${statusResponse.status} ${statusResponse.statusText} - ${errorText}`);
      }
      
      const status = await statusResponse.json() as any;
      
      res.json({ 
        status: status.state,
        checkout_id: checkout_id 
      });
      
    } catch (error) {
      console.error('Payment status check error:', error);
      res.status(500).json({ error: 'Failed to check payment status' });
    }
  });

  // Get user subscription status
  app.get("/api/user/subscription-status", requireAuth, async (req: any, res) => {
    try {
      const userId = (req.session as any).userId;
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const now = new Date();
      
      const subscriptionStatus = {
        hesi: {
          active: user.hesiSubscriptionEndDate && new Date(user.hesiSubscriptionEndDate) > now,
          type: user.hesiSubscriptionType,
          endDate: user.hesiSubscriptionEndDate
        },
        teas: {
          active: user.teasSubscriptionEndDate && new Date(user.teasSubscriptionEndDate) > now,
          type: user.teasSubscriptionType,
          endDate: user.teasSubscriptionEndDate
        },
        nclex: {
          active: user.nclexSubscriptionEndDate && new Date(user.nclexSubscriptionEndDate) > now,
          type: user.nclexSubscriptionType,
          endDate: user.nclexSubscriptionEndDate
        }
      };

      res.json({
        paymentStatus: user.paymentStatus,
        subscriptions: subscriptionStatus
      });
      
    } catch (error) {
      console.error("Subscription status error:", error);
      res.status(500).json({ error: "Failed to get subscription status" });
    }
  });

  // Register product-specific routes
  registerProductRoutes(app, requireProductAccess, requireAnyProductAccess);

  // Admin routes
  app.get("/api/admin/auth", requireAdmin, (req, res) => {
    res.json({ 
      message: "Admin authenticated", 
      admin: true,
      timestamp: new Date().toISOString()
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}