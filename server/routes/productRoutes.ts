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

      // Create IntaSend payment request for card payments only
      const collection = intasend.collection();
      
      // Build minimal payment data - let IntaSend handle payment method selection
      const baseUrl = process.env.REPLIT_DOMAINS?.split(',')[0] || 
        (req.get('host')?.includes('.replit.dev') ? req.get('host') : 'prepfornursingexams.com');
      const fullBaseUrl = `https://${baseUrl}`;
      
      // Encode URL parameters to handle special characters
      const encodedProduct = encodeURIComponent(product);
      const encodedType = encodeURIComponent(subscriptionType);
      
      const paymentData = {
        amount: amount / 100, // Convert cents to dollars for IntaSend
        currency: "USD",
        api_ref: `${product}_${subscriptionType}_${user.id}_${Date.now()}`,
        email: user.email!,
        name: `${user.firstName} ${user.lastName || "User"}`.trim(),
        narrative: `${product} ${subscriptionType} subscription`,
        redirect_url: `${fullBaseUrl}/payment-success?product=${encodedProduct}&type=${encodedType}`,
        webhook_url: `${fullBaseUrl}/api/webhook/payment-success`
      };

      console.log('Payment data being sent to IntaSend:', JSON.stringify(paymentData, null, 2));
      
      // Try payment with production credentials - students must pay real money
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
            signature: response.signature,
            message: "Payment initialized successfully"
          });
        } else {
          throw new Error("No payment URL returned from IntaSend");
        }
      } catch (intasendError: any) {
        console.error("IntaSend Request HTTP Error Code:", intasendError.response?.status);
        console.error("IntaSend Raw Error:", intasendError);
        console.error("IntaSend Response Data:", intasendError.response?.data);
        console.error("IntaSend Error Message:", intasendError.message);
        
        // Decode buffer if present
        if (intasendError && Buffer.isBuffer(intasendError)) {
          const decodedError = intasendError.toString('utf-8');
          console.error("Decoded IntaSend Error:", decodedError);
          try {
            const parsedError = JSON.parse(decodedError);
            console.error("Parsed Buffer Error:", JSON.stringify(parsedError, null, 2));
          } catch (e) {
            console.error("Could not parse decoded buffer error");
          }
        }
        
        // Decode and log specific validation errors
        if (intasendError.response?.data) {
          const errorData = intasendError.response.data;
          console.error("Raw IntaSend error data:", errorData);
          
          try {
            // Try to parse as JSON string
            let parsedError;
            if (typeof errorData === 'string') {
              parsedError = JSON.parse(errorData);
            } else if (errorData.toString) {
              parsedError = JSON.parse(errorData.toString());
            } else {
              parsedError = errorData;
            }
            
            console.error("Parsed IntaSend error:", JSON.stringify(parsedError, null, 2));
            
            if (parsedError.errors && Array.isArray(parsedError.errors)) {
              console.log("Specific validation errors:");
              parsedError.errors.forEach((err: any, i: number) => {
                console.log(`${i+1}. Field: ${err.field || 'unknown'}, Code: ${err.code}, Message: ${err.message || 'Validation failed'}`);
              });
            }
          } catch (parseError) {
            console.log("Could not parse error details:", parseError);
            console.log("Raw error data type:", typeof errorData);
          }
        }
        
        // Payment processing unavailable - students must wait for IntaSend account activation
        return res.status(400).json({
          success: false,
          error: "Payment processing temporarily unavailable",
          message: "Our payment system is being updated to support more payment methods. Please try again later or contact support at support@prepfornursingexams.com",
          technical_details: "IntaSend validation errors - account activation pending"
        });
      }
      
      // If we reach here, IntaSend didn't return a valid response
      return res.status(500).json({
        success: false,
        error: "Payment processing failed",
        message: "Unable to create payment request. Please try again."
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