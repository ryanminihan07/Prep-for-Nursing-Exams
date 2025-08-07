import { Request, Response, NextFunction } from 'express';
import { db } from '../db';
import { users } from '@shared/schema';
import { eq } from 'drizzle-orm';

export type ProductType = 'hesi' | 'teas' | 'nclex';

// Extended Express Request type to include product access info
export interface ProductRequest extends Request {
  user?: any;
  productAccess?: {
    hesi: boolean;
    teas: boolean;
    nclex: boolean;
    isAdmin: boolean;
  };
}

/**
 * Middleware to check if user has access to a specific product
 */
export function requireProductAccess(product: ProductType) {
  return async (req: ProductRequest, res: Response, next: NextFunction) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ 
          message: "Authentication required",
          redirectTo: "/login"
        });
      }

      const userId = (req.session as any).userId;
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) {
        return res.status(401).json({ 
          message: "User not found",
          redirectTo: "/login"
        });
      }

      // Admin bypass - admins can access all content
      if (user.role === 'admin' && user.adminBypass) {
        req.productAccess = {
          hesi: true,
          teas: true,
          nclex: true,
          isAdmin: true
        };
        return next();
      }

      const currentDate = new Date();
      
      // Check product-specific access
      const hasValidHesi = user.hesiSubscriptionEndDate && user.hesiSubscriptionEndDate > currentDate;
      const hasValidTeas = user.teasSubscriptionEndDate && user.teasSubscriptionEndDate > currentDate;
      const hasValidNclex = user.nclexSubscriptionEndDate && user.nclexSubscriptionEndDate > currentDate;
      const hasValidTrial = user.trialEndDate && user.trialEndDate > currentDate;

      // Set product access info
      req.productAccess = {
        hesi: Boolean(hasValidHesi || hasValidTrial),
        teas: Boolean(hasValidTeas || hasValidTrial),
        nclex: Boolean(hasValidNclex || hasValidTrial),
        isAdmin: user.role === 'admin'
      };

      // Check if user has access to the required product
      if (!req.productAccess[product]) {
        return res.status(403).json({ 
          message: `Access denied. You need a valid ${product.toUpperCase()} subscription to access this content.`,
          requiredProduct: product,
          currentAccess: req.productAccess,
          redirectTo: "/pricing"
        });
      }

      next();
    } catch (error) {
      console.error('Product access check error:', error);
      res.status(500).json({ message: "Internal server error during access verification" });
    }
  };
}

/**
 * Middleware to check if user has access to any product (for general content)
 */
export function requireAnyProductAccess() {
  return async (req: ProductRequest, res: Response, next: NextFunction) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ 
          message: "Authentication required",
          redirectTo: "/login"
        });
      }

      const userId = (req.session as any).userId;
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) {
        return res.status(401).json({ 
          message: "User not found",
          redirectTo: "/login"
        });
      }

      // Admin bypass
      if (user.role === 'admin' && user.adminBypass) {
        req.productAccess = {
          hesi: true,
          teas: true,
          nclex: true,
          isAdmin: true
        };
        return next();
      }

      const currentDate = new Date();
      
      const hasValidHesi = user.hesiSubscriptionEndDate && user.hesiSubscriptionEndDate > currentDate;
      const hasValidTeas = user.teasSubscriptionEndDate && user.teasSubscriptionEndDate > currentDate;
      const hasValidNclex = user.nclexSubscriptionEndDate && user.nclexSubscriptionEndDate > currentDate;
      const hasValidTrial = user.trialEndDate && user.trialEndDate > currentDate;

      req.productAccess = {
        hesi: Boolean(hasValidHesi || hasValidTrial),
        teas: Boolean(hasValidTeas || hasValidTrial),
        nclex: Boolean(hasValidNclex || hasValidTrial),
        isAdmin: user.role === 'admin'
      };

      // Check if user has access to any product
      if (!hasValidHesi && !hasValidTeas && !hasValidNclex && !hasValidTrial) {
        return res.status(403).json({ 
          message: "Access denied. You need a valid subscription to access this content.",
          currentAccess: req.productAccess,
          redirectTo: "/pricing"
        });
      }

      next();
    } catch (error) {
      console.error('Product access check error:', error);
      res.status(500).json({ message: "Internal server error during access verification" });
    }
  };
}

/**
 * Utility function to get product type from topic/question ID
 */
export function getProductFromTopicId(topicId: string): ProductType | null {
  if (topicId.includes('hesi')) return 'hesi';
  if (topicId.includes('teas') || topicId.includes('ati-teas')) return 'teas';
  if (topicId.includes('nclex')) return 'nclex';
  return null;
}

/**
 * Middleware to check product access based on topic ID in request
 */
export function requireTopicAccess() {
  return async (req: ProductRequest, res: Response, next: NextFunction) => {
    try {
      const topicId = req.params.topicId || req.body.topicId || req.query.topicId;
      
      if (!topicId) {
        return res.status(400).json({ message: "Topic ID is required" });
      }

      const product = getProductFromTopicId(topicId);
      
      if (!product) {
        return res.status(400).json({ message: "Invalid topic ID format" });
      }

      // Use the product-specific middleware
      return requireProductAccess(product)(req, res, next);
    } catch (error) {
      console.error('Topic access check error:', error);
      res.status(500).json({ message: "Internal server error during topic access verification" });
    }
  };
}