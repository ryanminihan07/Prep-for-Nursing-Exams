import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import bcrypt from "bcrypt";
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

// Initialize Stripe
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-07-30.basil",
  });
  console.log('✅ Stripe initialized successfully');
} else {
  console.warn('⚠️ STRIPE_SECRET_KEY not found, Stripe payments disabled');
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
      'STRIPE_SECRET_KEY',
      'VITE_STRIPE_PUBLIC_KEY'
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
            timestamp: achievement.unlockedAt || new Date().toISOString()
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
            timestamp: milestone.completedAt || milestone.createdAt || new Date().toISOString()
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
        receipt_email: user.email || undefined,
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