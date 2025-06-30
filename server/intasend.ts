import { Request, Response } from "express";

// IntaSend SDK for M-Pesa integration
import IntaSend from 'intasend-node';

const { INTASEND_TOKEN, INTASEND_PUBLIC_KEY } = process.env;

// Check if IntaSend credentials are available
const isIntaSendConfigured = INTASEND_TOKEN && INTASEND_PUBLIC_KEY;

// Initialize IntaSend only if credentials are available
let intasend: any = null;
if (isIntaSendConfigured) {
  intasend = new IntaSend(
    INTASEND_PUBLIC_KEY!,
    INTASEND_TOKEN!,
    process.env.NODE_ENV !== "production" // test mode in development
  );
}

export async function createMpesaPayment(req: Request, res: Response) {
  try {
    // Check if IntaSend is configured
    if (!isIntaSendConfigured || !intasend) {
      return res.status(503).json({
        error: "M-Pesa payment service is not configured",
        message: "IntaSend credentials are required to process M-Pesa payments"
      });
    }

    const { phone_number, amount, email, narrative } = req.body;

    // Validate required fields
    if (!phone_number || !amount || !email) {
      return res.status(400).json({
        error: "Missing required fields: phone_number, amount, email"
      });
    }

    // Format phone number for Kenya (254 prefix)
    let formattedPhone = phone_number.toString();
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '254' + formattedPhone.substring(1);
    } else if (formattedPhone.startsWith('+254')) {
      formattedPhone = formattedPhone.substring(1);
    } else if (!formattedPhone.startsWith('254')) {
      formattedPhone = '254' + formattedPhone;
    }

    // Create M-Pesa STK Push payment
    const response = await intasend.collection().mpesaStkPush({
      phone_number: parseInt(formattedPhone),
      email: email,
      amount: parseFloat(amount),
      narrative: narrative || "Payment for Nursing Exams Centre course"
    });

    res.json({
      success: true,
      invoice_id: response.invoice_id,
      payment_id: response.id,
      phone_number: formattedPhone,
      amount: amount,
      status: response.state
    });

  } catch (error: any) {
    console.error("IntaSend M-Pesa payment error:", error);
    res.status(500).json({
      error: "Failed to create M-Pesa payment",
      details: error.message
    });
  }
}

export async function checkMpesaPaymentStatus(req: Request, res: Response) {
  try {
    // Check if IntaSend is configured
    if (!isIntaSendConfigured || !intasend) {
      return res.status(503).json({
        error: "M-Pesa payment service is not configured",
        message: "IntaSend credentials are required to check payment status"
      });
    }

    const { invoice_id } = req.params;

    if (!invoice_id) {
      return res.status(400).json({
        error: "Missing invoice_id parameter"
      });
    }

    // Check payment status
    const status = await intasend.collection().status(invoice_id);

    res.json({
      success: true,
      invoice_id: invoice_id,
      status: status.state,
      payment_details: status
    });

  } catch (error: any) {
    console.error("IntaSend status check error:", error);
    res.status(500).json({
      error: "Failed to check payment status",
      details: error.message
    });
  }
}

export async function handleMpesaWebhook(req: Request, res: Response) {
  try {
    // Check if IntaSend is configured
    if (!isIntaSendConfigured) {
      console.log("IntaSend webhook received but service is not configured");
      return res.status(503).json({
        error: "M-Pesa webhook service is not configured"
      });
    }

    const webhookData = req.body;
    
    console.log("IntaSend webhook received:", webhookData);

    // Process webhook data
    const { invoice_id, state, amount, phone_number } = webhookData;

    // Here you would typically:
    // 1. Verify webhook signature
    // 2. Update database with payment status
    // 3. Send confirmation emails
    // 4. Grant course access

    if (state === "COMPLETE") {
      console.log(`Payment completed: ${invoice_id} - ${amount} KES from ${phone_number}`);
      // Grant course access logic here
    }

    res.json({ success: true });

  } catch (error: any) {
    console.error("IntaSend webhook error:", error);
    res.status(500).json({
      error: "Webhook processing failed",
      details: error.message
    });
  }
}

export async function getMpesaPaymentMethods(req: Request, res: Response) {
  try {
    // Return available payment methods
    res.json({
      success: true,
      payment_methods: [
        {
          type: "mpesa",
          name: "M-Pesa",
          description: "Pay using M-Pesa mobile money",
          currency: "KES",
          min_amount: 1,
          max_amount: 70000
        }
      ]
    });
  } catch (error: any) {
    console.error("Error getting payment methods:", error);
    res.status(500).json({
      error: "Failed to get payment methods"
    });
  }
}