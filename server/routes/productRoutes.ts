// Product-specific routes and payment processing

import type { Express, Request, Response } from "express";
import { storage } from "../storage";
import { requireProductAccess, requireAnyProductAccess, getUserProductAccess } from "../productAccess";
import { PRODUCT_PRICING, hasProductAccess, type ProductType, type SubscriptionType } from "@shared/pricing";
import IntaSend from "intasend-node";

// Product access check endpoint
export function registerProductRoutes(app: Express, intasend: IntaSend | null) {
  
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

      const productAccess = getUserProductAccess(user);
      res.json(productAccess);
    } catch (error: any) {
      console.error("Product access check error:", error);
      res.status(500).json({ message: "Failed to check product access" });
    }
  });

  // Payment processing for product-specific subscriptions
  app.post("/api/payment/product-subscription", async (req: Request, res: Response) => {
    try {
      if (!(req.session as any).userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const { product, subscriptionType, amount } = req.body as {
        product: ProductType;
        subscriptionType: SubscriptionType;
        amount: number;
      };

      // Validate product and subscription type
      if (!PRODUCT_PRICING[product] || !PRODUCT_PRICING[product][subscriptionType]) {
        return res.status(400).json({ message: "Invalid product or subscription type" });
      }

      const expectedAmount = PRODUCT_PRICING[product][subscriptionType].price;
      if (amount !== expectedAmount) {
        return res.status(400).json({ message: "Invalid payment amount" });
      }

      const user = await storage.getUser((req.session as any).userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      if (!intasend) {
        return res.status(500).json({ message: "Payment service not configured" });
      }

      // Create IntaSend payment request with proper phone format and method
      const collection = intasend.collection();
      
      // Format phone number for IntaSend (remove + and ensure proper format)
      let formattedPhone = user.phoneNumber?.replace(/^\+/, '') || '254700000000';
      
      // Use CARD-PAYMENT method for better international compatibility
      let paymentMethod = "CARD-PAYMENT"; // Use card payment for all customers
      
      // Alternative: Use IntaSend Collection method which handles multiple payment types
      // paymentMethod = "COLLECTION"; // This allows customers to choose payment method
      
      // Build payment data based on method
      const paymentData: any = {
        amount: amount / 100, // Convert cents to dollars
        currency: "USD",
        method: paymentMethod,
        api_ref: `${product}_${subscriptionType}_${user.id}_${Date.now()}`,
        email: user.email!,
        name: `${user.firstName} ${user.lastName || "User"}`.trim(),
        narrative: `${product} ${subscriptionType} subscription`,
        redirect_url: `${req.protocol}://${req.get('host')}/payment-success?product=${product}&type=${subscriptionType}`,
        webhook_url: `${req.protocol}://${req.get('host')}/api/webhook/payment-success`
      };

      // Only add phone for M-PESA payments
      if (paymentMethod === "M-PESA") {
        paymentData.phone_number = formattedPhone;
      }

      console.log('Creating product payment with data:', {
        ...paymentData,
        phone_debug: { original: user.phoneNumber, formatted: formattedPhone }
      });
      
      // For demo purposes, if this fails, still provide a demo payment URL
      try {
        const response = await collection.charge(paymentData);
        
        if (response && response.url) {
          // Store payment intent in user record for verification
          const updateData: any = {};
          updateData[`${product.toLowerCase()}PaymentReference`] = response.api_ref;
          
          await storage.updateUser(user.id, updateData);
          
          return res.json({
            success: true,
            payment_url: response.url,
            payment_id: response.id,
            signature: response.signature
          });
        }
      } catch (intasendError: any) {
        console.error("IntaSend error:", intasendError);
        if (intasendError.response && intasendError.response.data) {
          const errorBuffer = intasendError.response.data;
          console.error("IntaSend Error Details:", errorBuffer.toString());
        }
        // Continue to fallback demo mode
      }
      
      // Demo fallback for development
      const demoPaymentId = `demo_${product}_${subscriptionType}_${Date.now()}`;
      res.json({
        success: true,
        payment_url: `${req.protocol}://${req.get('host')}/payment-success?product=${product}&type=${subscriptionType}&demo=true`,
        payment_id: demoPaymentId,
        demo: true
      });

    } catch (error: any) {
      console.error("Payment creation error:", error);
      if (error.response && error.response.data) {
        const errorData = error.response.data.toString();
        console.error("IntaSend API Response:", errorData);
        console.error("IntaSend API Status:", error.response.status);
        
        try {
          const parsedError = JSON.parse(errorData);
          console.error("Parsed Error:", parsedError);
        } catch (e) {
          console.error("Could not parse error response");
        }
      }
      res.status(500).json({ 
        message: "Failed to create payment request",
        error: error.message 
      });
    }
  });

  // Payment verification webhook
  app.post("/api/webhook/payment-success", async (req: Request, res: Response) => {
    try {
      const { api_ref, invoice_id, state } = req.body;
      
      if (state !== 'COMPLETE') {
        console.log('Payment not completed:', { api_ref, state });
        return res.status(200).json({ status: 'ignored' });
      }

      // Parse api_ref to get product and user info
      // Format: PRODUCT_SUBSCRIPTIONTYPE_USERID_TIMESTAMP
      const refParts = api_ref.split('_');
      if (refParts.length < 4) {
        console.error('Invalid api_ref format:', api_ref);
        return res.status(400).json({ message: 'Invalid reference format' });
      }

      const [product, subscriptionType, ...userIdParts] = refParts;
      // userId could contain underscores, so rejoin all parts except the last (timestamp)
      const userId = userIdParts.slice(0, -1).join('_');
      

      
      // Validate product type
      if (!['HESI', 'TEAS', 'NCLEX'].includes(product)) {
        console.error('Invalid product in api_ref:', product);
        return res.status(400).json({ message: 'Invalid product' });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        console.error('User not found:', userId);
        return res.status(400).json({ message: 'User not found' });
      }

      // Calculate subscription dates
      const startDate = new Date();
      const endDate = new Date();
      const duration = PRODUCT_PRICING[product as ProductType][subscriptionType as SubscriptionType].duration;
      endDate.setDate(startDate.getDate() + duration);

      // Update user with product-specific subscription
      const updateData: any = {
        paymentStatus: 'paid',
      };
      
      // Set product-specific fields
      const productLower = product.toLowerCase();
      updateData[`${productLower}SubscriptionType`] = subscriptionType;
      updateData[`${productLower}SubscriptionPrice`] = PRODUCT_PRICING[product as ProductType][subscriptionType as SubscriptionType].price;
      updateData[`${productLower}SubscriptionStartDate`] = startDate;
      updateData[`${productLower}SubscriptionEndDate`] = endDate;
      updateData[`${productLower}PaymentReference`] = api_ref;

      await storage.updateUser(userId, updateData);

      console.log(`Product subscription activated: ${product} for user ${userId}`);
      res.status(200).json({ status: 'success' });
    } catch (error: any) {
      console.error("Payment webhook error:", error);
      res.status(500).json({ message: "Webhook processing failed" });
    }
  });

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

      const productAccess = getUserProductAccess(user);
      res.json({
        hasAccess: true,
        ...productAccess
      });
    } catch (error) {
      console.error("Dashboard access error:", error);
      res.status(500).json({ message: "Failed to check dashboard access" });
    }
  });
}