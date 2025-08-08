// Use built-in fetch API (available in Node 18+)
declare const fetch: typeof globalThis.fetch;

// IntaSend API configuration
const INTASEND_SECRET_KEY = process.env.INTASEND_SECRET_KEY;
const INTASEND_PUBLIC_KEY = process.env.INTASEND_PUBLIC_KEY;
const INTASEND_BASE_URL = 'https://payment.intasend.com/api/v1';

if (!INTASEND_SECRET_KEY || !INTASEND_PUBLIC_KEY) {
  throw new Error('IntaSend API keys not found in environment variables');
}

// IntaSend API interface
export interface IntaSendPaymentRequest {
  amount: number;
  currency: string;
  email: string;
  phone_number?: string;
  first_name?: string;
  last_name?: string;
  api_ref: string;
  comment?: string;
  redirect_url?: string;
}

export interface IntaSendPaymentResponse {
  success: boolean;
  checkout_id?: string;
  checkout_url?: string;
  error?: string;
  message?: string;
}

// Create payment checkout
export async function createPaymentCheckout(paymentData: IntaSendPaymentRequest): Promise<IntaSendPaymentResponse> {
  try {
    console.log('Creating IntaSend checkout with data:', {
      ...paymentData,
      // Don't log sensitive data
      amount: paymentData.amount,
      currency: paymentData.currency,
      api_ref: paymentData.api_ref
    });

    const response = await fetch(`${INTASEND_BASE_URL}/checkout/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${INTASEND_SECRET_KEY}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        ...paymentData,
        live: true, // Use live mode
        payment_methods: ['CARD', 'APPLE-PAY', 'GOOGLE-PAY', 'BANK-TRANSFER'] // All except M-PESA
      })
    });

    const responseData = await response.json() as any;

    if (!response.ok) {
      console.error('IntaSend API error:', responseData);
      return {
        success: false,
        error: responseData.error || responseData.message || 'Payment initialization failed'
      };
    }

    console.log('IntaSend checkout created successfully:', responseData.id);

    return {
      success: true,
      checkout_id: responseData.id,
      checkout_url: responseData.checkout_url
    };

  } catch (error: any) {
    console.error('IntaSend payment error:', error);
    return {
      success: false,
      error: error.message || 'Failed to create payment checkout'
    };
  }
}

// Verify payment status
export async function verifyPayment(checkoutId: string): Promise<{ success: boolean; status?: string; error?: string }> {
  try {
    const response = await fetch(`${INTASEND_BASE_URL}/checkout/${checkoutId}/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${INTASEND_SECRET_KEY}`,
        'Accept': 'application/json'
      }
    });

    const data = await response.json() as any;

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Failed to verify payment'
      };
    }

    return {
      success: true,
      status: data.state || data.status
    };

  } catch (error: any) {
    console.error('Payment verification error:', error);
    return {
      success: false,
      error: error.message || 'Payment verification failed'
    };
  }
}

export { INTASEND_PUBLIC_KEY };