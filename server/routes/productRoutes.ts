import type { Express, Request, Response } from "express";
import { storage } from "../storage";
import { requireProductAccess, requireAnyProductAccess, getUserProductAccess } from "../productAccess";
import { PRODUCT_PRICING, hasProductAccess, type ProductType, type SubscriptionType } from "@shared/pricing";

// Product access check endpoint
export function registerProductRoutes(app: Express, requireProductAccess: any, requireAnyProductAccess: any) {
  
  // Get user's product access status
  app.get("/api/user/product-access", async (req: Request, res: Response) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      const access = await getUserProductAccess((req.session as any).userId);
      res.json(access);
    } catch (error) {
      console.error("Product access error:", error);
      res.status(500).json({ message: "Failed to get product access" });
    }
  });

  // Legacy payment endpoints - deprecated in favor of Stripe (completely removed)

  // Protected routes - require specific product access
  app.get("/api/questions/hesi", requireProductAccess('HESI'), async (req: Request, res: Response) => {
    try {
      const questions = await storage.getQuestionsByTopic('hesi');
      res.json(questions);
    } catch (error) {
      console.error("HESI questions error:", error);
      res.status(500).json({ message: "Failed to fetch HESI questions" });
    }
  });

  app.get("/api/questions/teas", requireProductAccess('TEAS'), async (req: Request, res: Response) => {
    try {
      const questions = await storage.getQuestionsByTopic('teas');
      res.json(questions);
    } catch (error) {
      console.error("TEAS questions error:", error);
      res.status(500).json({ message: "Failed to fetch TEAS questions" });
    }
  });

  app.get("/api/questions/nclex", requireProductAccess('NCLEX'), async (req: Request, res: Response) => {
    try {
      const questions = await storage.getQuestionsByTopic('nclex');
      res.json(questions);
    } catch (error) {
      console.error("NCLEX questions error:", error);
      res.status(500).json({ message: "Failed to fetch NCLEX questions" });
    }
  });

  // Dashboard access - requires any valid product subscription
  app.get("/api/dashboard/access", requireAnyProductAccess, async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      // User has valid product access, return dashboard data
      res.json({
        message: "Dashboard access granted",
        products: await getUserProductAccess((req.session as any).userId)
      });
    } catch (error) {
      console.error("Dashboard access error:", error);
      res.status(500).json({ message: "Failed to verify dashboard access" });
    }
  });
}