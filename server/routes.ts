import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
// PayPal integration removed - using IntaSend instead
import { createMpesaPayment, checkMpesaPaymentStatus, handleMpesaWebhook, getMpesaPaymentMethods } from "./intasend";

import { insertCourseSchema, insertQuizSchema, insertEnrollmentSchema, insertQuizAttemptSchema } from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function registerRoutes(app: Express): Promise<Server> {
  // Courses
  app.get("/api/courses", async (req, res) => {
    try {
      const { category } = req.query;
      const courses = category 
        ? await storage.getCoursesByCategory(category as string)
        : await storage.getAllCourses();
      res.json(courses);
    } catch (error) {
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
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });

  // Quizzes
  app.get("/api/courses/:courseId/quizzes", async (req, res) => {
    try {
      const courseId = parseInt(req.params.courseId);
      const quizzes = await storage.getQuizzesByCourse(courseId);
      res.json(quizzes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/quizzes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const quiz = await storage.getQuiz(id);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quiz" });
    }
  });

  // Enrollments (mock user ID for demo)
  app.get("/api/enrollments", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const enrollments = await storage.getUserEnrollments(userId);
      res.json(enrollments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch enrollments" });
    }
  });

  app.post("/api/enrollments", async (req, res) => {
    try {
      const enrollmentData = insertEnrollmentSchema.parse({
        ...req.body,
        userId: 1 // Mock user ID
      });
      const enrollment = await storage.createEnrollment(enrollmentData);
      res.status(201).json(enrollment);
    } catch (error) {
      res.status(400).json({ error: "Invalid enrollment data" });
    }
  });

  // Quiz attempts
  app.get("/api/quiz-attempts", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const attempts = await storage.getUserQuizAttempts(userId);
      res.json(attempts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quiz attempts" });
    }
  });

  app.post("/api/quiz-attempts", async (req, res) => {
    try {
      const attemptData = insertQuizAttemptSchema.parse({
        ...req.body,
        userId: 1 // Mock user ID
      });
      const attempt = await storage.createQuizAttempt(attemptData);
      res.status(201).json(attempt);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz attempt data" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const enrollments = await storage.getUserEnrollments(userId);
      const quizAttempts = await storage.getUserQuizAttempts(userId);
      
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
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Admin routes
  app.post("/api/admin/courses", async (req, res) => {
    try {
      const courseData = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(courseData);
      res.status(201).json(course);
    } catch (error) {
      res.status(400).json({ error: "Invalid course data" });
    }
  });

  app.put("/api/admin/courses/:id", async (req, res) => {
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

  app.delete("/api/admin/courses/:id", async (req, res) => {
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

  app.get("/api/admin/quizzes", async (req, res) => {
    try {
      const quizzes = await storage.getAllQuizzes();
      res.json(quizzes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.post("/api/admin/quizzes", async (req, res) => {
    try {
      const quizData = insertQuizSchema.parse(req.body);
      const quiz = await storage.createQuiz(quizData);
      res.status(201).json(quiz);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz data" });
    }
  });

  app.put("/api/admin/quizzes/:id", async (req, res) => {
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

  app.delete("/api/admin/quizzes/:id", async (req, res) => {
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

  // IntaSend payment routes (M-Pesa and other mobile money)
  app.post("/api/intasend/payment", async (req, res) => {
    await createMpesaPayment(req, res);
  });

  app.get("/api/intasend/payment/:id/status", async (req, res) => {
    await checkMpesaPaymentStatus(req, res);
  });

  app.post("/api/intasend/webhook", async (req, res) => {
    await handleMpesaWebhook(req, res);
  });

  app.get("/api/intasend/payment-methods", async (req, res) => {
    await getMpesaPaymentMethods(req, res);
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, courseId, currency = "usd" } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: currency,
        metadata: {
          courseId: courseId || '',
        },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ error: "Failed to create payment intent" });
    }
  });

  // Stripe webhook endpoint
  app.post("/api/stripe/webhook", async (req, res) => {
    try {
      const sig = req.headers['stripe-signature'];
      let event;

      if (sig && process.env.STRIPE_WEBHOOK_SECRET) {
        try {
          const signature = Array.isArray(sig) ? sig[0] : sig;
          event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
        } catch (err: any) {
          console.log(`Webhook signature verification failed.`, err.message);
          return res.status(400).send(`Webhook Error: ${err.message}`);
        }
      } else {
        // For development, just parse the body directly
        event = req.body;
      }

      // Handle the event
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object;
          console.log('PaymentIntent was successful!', paymentIntent.id);
          // Here you could create enrollment, send confirmation email, etc.
          break;
        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      res.json({ received: true });
    } catch (error: any) {
      console.error("Webhook error:", error);
      res.status(500).json({ error: "Webhook handler failed" });
    }
  });

  // IntaSend M-Pesa routes
  app.post("/api/mpesa/payment", async (req, res) => {
    await createMpesaPayment(req, res);
  });

  app.get("/api/mpesa/status/:invoice_id", async (req, res) => {
    await checkMpesaPaymentStatus(req, res);
  });

  app.post("/api/mpesa/webhook", async (req, res) => {
    await handleMpesaWebhook(req, res);
  });

  app.get("/api/mpesa/methods", async (req, res) => {
    await getMpesaPaymentMethods(req, res);
  });



  const httpServer = createServer(app);
  return httpServer;
}
