// Product-specific access control middleware and functions

import { hasProductAccess, getUserActiveProducts, type ProductType } from "@shared/pricing";
import type { Request, Response, NextFunction } from "express";

// Middleware to check if user has access to a specific product
export function requireProductAccess(product: ProductType) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      
      if (!user) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      if (!hasProductAccess(user, product)) {
        return res.status(403).json({ 
          message: `Access denied. Please purchase ${product} subscription to access this content.`,
          requiredProduct: product,
          hasAccess: false
        });
      }

      next();
    } catch (error) {
      console.error("Product access check error:", error);
      res.status(500).json({ message: "Error checking product access" });
    }
  };
}

// Helper function to get user's product access status
export function getUserProductAccess(user: any) {
  const activeProducts = getUserActiveProducts(user);
  
  return {
    hasHesiAccess: hasProductAccess(user, 'HESI'),
    hasTeasAccess: hasProductAccess(user, 'TEAS'), 
    hasNclexAccess: hasProductAccess(user, 'NCLEX'),
    activeProducts,
    hesiEndDate: user.hesiSubscriptionEndDate,
    teasEndDate: user.teasSubscriptionEndDate,
    nclexEndDate: user.nclexSubscriptionEndDate
  };
}

// Middleware to check if user has access to any product (for general dashboard access)
export const requireAnyProductAccess = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
    
    if (!user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const activeProducts = getUserActiveProducts(user);
    
    if (activeProducts.length === 0) {
      return res.status(403).json({ 
        message: "Access denied. Please purchase a subscription to access dashboard content.",
        hasAccess: false,
        activeProducts: []
      });
    }

    next();
  } catch (error) {
    console.error("Product access check error:", error);
    res.status(500).json({ message: "Error checking product access" });
  }
};

// Function to check if question belongs to user's accessible products
export function canAccessQuestion(user: any, questionProduct: string): boolean {
  switch (questionProduct) {
    case 'HESI':
      return hasProductAccess(user, 'HESI');
    case 'TEAS':
      return hasProductAccess(user, 'TEAS');
    case 'NCLEX':
      return hasProductAccess(user, 'NCLEX');
    default:
      return false;
  }
}