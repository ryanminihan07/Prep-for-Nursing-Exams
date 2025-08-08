// Use built-in fetch API (available in Node 18+)
declare const fetch: typeof globalThis.fetch;

// IntaSend API configuration
const INTASEND_SECRET_KEY = process.env.INTASEND_SECRET_KEY;
const INTASEND_PUBLIC_KEY = process.env.INTASEND_PUBLIC_KEY;
const INTASEND_BASE_URL = 'https://payment.intasend.com/api/v1';

// Debug environment variables loading
console.log('🔧 IntaSend Configuration Debug:');
console.log('INTASEND_SECRET_KEY exists:', !!INTASEND_SECRET_KEY);
console.log('INTASEND_PUBLIC_KEY exists:', !!INTASEND_PUBLIC_KEY);
console.log('INTASEND_SECRET_KEY prefix:', INTASEND_SECRET_KEY?.substring(0, 20) + '...');
console.log('INTASEND_PUBLIC_KEY prefix:', INTASEND_PUBLIC_KEY?.substring(0, 20) + '...');
console.log('INTASEND_BASE_URL:', INTASEND_BASE_URL);

// Detect mode (test vs live) based on key prefix
const isLiveMode = INTASEND_PUBLIC_KEY?.startsWith('ISPubKey_live_');
const isTestMode = INTASEND_PUBLIC_KEY?.startsWith('ISPubKey_test_');
console.log('IntaSend Mode - Live:', isLiveMode, 'Test:', isTestMode);

if (!INTASEND_SECRET_KEY || !INTASEND_PUBLIC_KEY) {
  console.error('❌ IntaSend API keys not found in environment variables');
  console.error('Required env vars: INTASEND_SECRET_KEY, INTASEND_PUBLIC_KEY');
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
    console.log('🚀 Starting IntaSend payment checkout creation');
    console.log('📥 Payment data received:', {
      amount: paymentData.amount,
      currency: paymentData.currency,
      api_ref: paymentData.api_ref,
      email: paymentData.email,
      phone_number: paymentData.phone_number,
      first_name: paymentData.first_name,
      last_name: paymentData.last_name,
      redirect_url: paymentData.redirect_url,
      comment: paymentData.comment
    });

    // Prepare the exact payload to send to IntaSend
    const requestPayload = {
      public_key: INTASEND_PUBLIC_KEY,
      amount: paymentData.amount,
      currency: paymentData.currency,
      email: paymentData.email,
      phone_number: paymentData.phone_number,
      first_name: paymentData.first_name,
      last_name: paymentData.last_name,
      api_ref: paymentData.api_ref,
      comment: paymentData.comment,
      redirect_url: paymentData.redirect_url,
      payment_methods: ['CARD-PAYMENT', 'BANK', 'APPLE-PAY', 'GOOGLE-PAY']
    };

    console.log('📤 Request payload to IntaSend:', {
      ...requestPayload,
      public_key: INTASEND_PUBLIC_KEY?.substring(0, 20) + '...' // Mask key for security
    });
    console.log('🌐 Request URL:', `${INTASEND_BASE_URL}/checkout/`);
    console.log('🔧 Request headers:', {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    // Make the API call to IntaSend
    const response = await fetch(`${INTASEND_BASE_URL}/checkout/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestPayload)
    });

    console.log('📡 IntaSend response status:', response.status, response.statusText);
    console.log('📡 IntaSend response headers:', Object.fromEntries(response.headers.entries()));

    let responseData;
    try {
      responseData = await response.json() as any;
      console.log('📥 IntaSend response body:', responseData);
    } catch (jsonError) {
      console.error('❌ Failed to parse IntaSend response as JSON:', jsonError);
      const textResponse = await response.text();
      console.error('📄 Raw response text:', textResponse);
      return {
        success: false,
        error: 'Invalid response format from payment provider'
      };
    }

    if (!response.ok) {
      console.error('❌ IntaSend API error - Status:', response.status);
      console.error('❌ IntaSend API error - Body:', responseData);
      
      // Extract detailed error information
      let errorMessage = 'Payment initialization failed';
      if (responseData.errors && Array.isArray(responseData.errors)) {
        errorMessage = responseData.errors.map((err: any) => err.detail || err.message || err).join(', ');
      } else if (responseData.error) {
        errorMessage = responseData.error;
      } else if (responseData.message) {
        errorMessage = responseData.message;
      }

      return {
        success: false,
        error: errorMessage,
        message: `IntaSend API error (${response.status}): ${errorMessage}`
      };
    }

    console.log('✅ IntaSend checkout created successfully');
    console.log('🔗 Checkout ID:', responseData.id);
    console.log('🔗 Checkout URL:', responseData.url);

    return {
      success: true,
      checkout_id: responseData.id,
      checkout_url: responseData.url // IntaSend returns 'url' not 'checkout_url'
    };

  } catch (error: any) {
    console.error('💥 IntaSend payment error - Exception caught:', error);
    console.error('💥 Error message:', error.message);
    console.error('💥 Error stack:', error.stack);
    return {
      success: false,
      error: error.message || 'Failed to create payment checkout'
    };
  }
}

// Verify payment status (this requires secret key)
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
      console.error('Payment verification error:', data);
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