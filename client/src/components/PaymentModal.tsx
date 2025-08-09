import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { safePaymentFetch } from "@/lib/safeFetch";

interface PaymentModalProps {
  product: string;
  subscriptionType: string;
  price: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentModal({ product, subscriptionType, price, onClose, onSuccess }: PaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const paymentContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Load IntaSend SDK
  useEffect(() => {
    const existingScript = document.querySelector('script[src*="intasend-inlinejs-sdk"]');
    if (existingScript) {
      setSdkLoaded(true);
      return;
    }

    console.log('🔧 Loading IntaSend SDK...');
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/intasend-inlinejs-sdk@3.0.4/build/intasend-inline.js';
    script.async = true;
    script.charset = 'UTF-8';
    script.onload = () => {
      console.log('✅ IntaSend SDK loaded successfully');
      console.log('IntaSend object available:', !!(window as any).IntaSend);
      setSdkLoaded(true);
    };
    script.onerror = () => {
      console.error('❌ Failed to load IntaSend SDK');
      setError('Failed to load payment system');
    };
    
    document.head.appendChild(script);
    
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const handlePayment = async () => {
    if (!sdkLoaded) {
      setError('Payment system not ready. Please try again.');
      return;
    }

    console.log('🚀 Frontend: Starting embedded payment process');
    console.log('💳 Frontend: Payment details:', { product, subscriptionType, price });
    
    setLoading(true);
    setError(null);

    try {
      // Debug authentication status
      console.log('🔍 Frontend: Checking authentication status');
      console.log('🍪 Frontend: Document cookies:', document.cookie);
      
      // Debug request parameters
      const requestBody = { product, subscriptionType };
      console.log('📤 Frontend: Request body:', requestBody);
      console.log('🌐 Frontend: Making request to /api/payment/intasend-init');

      // Initialize payment with proper credentials and authentication
      const result = await safePaymentFetch('/api/payment/intasend-init', {
        method: 'POST',
        credentials: 'include', // Ensure cookies are sent for session auth
        body: requestBody
      });

      console.log('📥 Frontend: Raw result from safePaymentFetch:', result);
      console.log('📥 Frontend: Result success:', result.success);
      console.log('📥 Frontend: Result data:', result.data);
      console.log('📥 Frontend: Result error:', result.error);

      // Handle authentication errors gracefully
      if (!result.success && (result.needsLogin || result.isAuthError)) {
        console.error('🔐 Frontend: Authentication error detected');
        toast({
          title: "Authentication Required",
          description: "Redirecting to login...",
          variant: "destructive",
        });
        // Smooth redirect to login with return URL
        setTimeout(() => {
          window.location.href = '/login?returnTo=' + encodeURIComponent(window.location.pathname);
        }, 1000);
        return;
      }

      // Handle other errors
      if (!result.success) {
        console.error('❌ Frontend: Payment initialization failed:', result.error);
        throw new Error(result.error || 'Payment initialization failed');
      }

      const data = result.data;
      console.log('✅ Frontend: Payment initialization successful, data:', data);

      if (data?.success && data?.mode === 'embedded') {
        setPaymentData(data);
        setShowPaymentForm(true);
        
        // Create embedded checkout using server-provided data
        setTimeout(() => createEmbeddedCheckout(data), 100);

      } else {
        console.error('❌ Invalid payment data received:', data);
        throw new Error(data?.error || 'Invalid payment response format');
      }

    } catch (err: any) {
      console.error('💥 Frontend: Payment error caught:', err);
      console.error('💥 Frontend: Error type:', typeof err);
      console.error('💥 Frontend: Error message:', err?.message);
      console.error('💥 Frontend: Error stack:', err?.stack);
      
      const errorMessage = err?.message || err || 'Payment failed';
      setError(errorMessage);
      
      toast({
        title: "Payment Error", 
        description: errorMessage || "Unable to process payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createEmbeddedCheckout = async (data: any) => {
    try {
      if (!paymentContainerRef.current) {
        console.error('❌ Payment container not found');
        return;
      }

      console.log('🎨 Creating embedded checkout with server data');
      console.log('📋 Payment data:', data);

      // Clear container first
      paymentContainerRef.current.innerHTML = '';

      try {
        // First, create a checkout URL on the server using the data we have
        console.log('🔄 Creating IntaSend checkout URL...');
        const checkoutResult = await safePaymentFetch('/api/payment/create-checkout-url', {
          method: 'POST',
          body: {
            apiRef: data.apiRef,
            amount: data.amount,
            currency: data.currency,
            email: data.customerEmail,
            firstName: data.customerFirstName,
            lastName: data.customerLastName,
            phone: data.customerPhone,
            narrative: data.narrative
          }
        });

        if (checkoutResult.success && checkoutResult.data?.checkoutUrl) {
          console.log('✅ Checkout URL created:', checkoutResult.data.checkoutUrl);
          
          // Create an embedded iframe with the checkout URL
          const iframe = document.createElement('iframe');
          iframe.src = checkoutResult.data.checkoutUrl;
          iframe.style.width = '100%';
          iframe.style.height = '600px';
          iframe.style.border = 'none';
          iframe.style.borderRadius = '8px';
          iframe.style.backgroundColor = '#ffffff';
          iframe.setAttribute('allow', 'payment');
          iframe.setAttribute('sandbox', 'allow-forms allow-scripts allow-same-origin allow-top-navigation');
          
          // Add loading state
          const loadingDiv = document.createElement('div');
          loadingDiv.innerHTML = `
            <div style="display: flex; items-center: justify-center; height: 200px; flex-direction: column;">
              <div style="width: 32px; height: 32px; border: 3px solid #f3f4f6; border-top: 3px solid #16a34a; border-radius: 50%; animation: spin 1s linear infinite;"></div>
              <p style="margin-top: 16px; color: #6b7280;">Loading secure payment form...</p>
            </div>
          `;
          
          paymentContainerRef.current.appendChild(loadingDiv);
          
          // Handle iframe load
          iframe.onload = () => {
            console.log('✅ Payment iframe loaded successfully');
            if (paymentContainerRef.current?.contains(loadingDiv)) {
              paymentContainerRef.current.removeChild(loadingDiv);
            }
            setLoading(false);
          };

          // Add iframe to container
          paymentContainerRef.current.appendChild(iframe);
          
          // Set up message listener for payment completion
          const handlePaymentMessage = (event: MessageEvent) => {
            // Only accept messages from IntaSend domain
            if (!event.origin.includes('intasend.com')) return;
            
            console.log('📨 Message received from payment iframe:', event.data);
            
            if (event.data.status === 'COMPLETE' || event.data.type === 'payment_success') {
              console.log('✅ Payment completed via iframe');
              
              // Complete payment server-side
              handlePaymentCompletion(data.apiRef);
            } else if (event.data.status === 'FAILED' || event.data.type === 'payment_error') {
              console.error('❌ Payment failed via iframe');
              toast({
                title: "Payment Failed",
                description: "Please try again or contact support.",
                variant: "destructive",
              });
              setError('Payment failed. Please try again.');
            }
          };

          window.addEventListener('message', handlePaymentMessage);
          
          // Poll for payment status every 5 seconds as backup
          const statusInterval = setInterval(async () => {
            try {
              const statusCheck = await safePaymentFetch(`/api/payment/check-status/${data.apiRef}`);
              if (statusCheck.success && statusCheck.data?.status === 'COMPLETED') {
                clearInterval(statusInterval);
                window.removeEventListener('message', handlePaymentMessage);
                handlePaymentCompletion(data.apiRef);
              }
            } catch (err) {
              console.log('Status check failed:', err);
            }
          }, 5000);

          // Clean up after 10 minutes
          setTimeout(() => {
            clearInterval(statusInterval);
            window.removeEventListener('message', handlePaymentMessage);
          }, 600000);
          
        } else {
          throw new Error(checkoutResult.data?.error || 'Failed to create checkout URL');
        }

      } catch (checkoutError: any) {
        console.error('❌ Checkout creation error:', checkoutError);
        setError('Failed to load payment form. Please try again.');
        setLoading(false);
      }

    } catch (err: any) {
      console.error('💥 Error creating embedded checkout:', err);
      setError('Failed to load payment form. Please try again.');
      setLoading(false);
    }
  };

  const handlePaymentCompletion = async (apiRef: string) => {
    try {
      console.log('🔄 Completing payment server-side...');
      const completionResult = await safePaymentFetch('/api/payment/complete-embedded', {
        method: 'POST',
        body: {
          apiRef: apiRef,
          results: { status: 'COMPLETED' }
        }
      });
      
      if (completionResult.success && completionResult.data?.success) {
        console.log('✅ Payment completion successful:', completionResult.data);
        
        toast({
          title: "Payment Successful!",
          description: "Your subscription has been activated. Redirecting to dashboard...",
        });
        
        // Redirect to dashboard after successful payment completion
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        throw new Error(completionResult.data?.error || 'Failed to activate subscription');
      }
    } catch (completionError: any) {
      console.error('❌ Payment completion error:', completionError);
      toast({
        title: "Payment Completed",
        description: "Payment successful, but subscription activation failed. Please contact support.",
        variant: "destructive",
      });
      setError('Payment completed but subscription activation failed. Please contact support.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className={`w-full mx-4 ${showPaymentForm ? 'max-w-4xl' : 'max-w-md'}`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg font-semibold">
            {showPaymentForm ? 'Complete Your Payment' : 'Complete Payment'}
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={loading}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {!showPaymentForm ? (
            <>
              {/* Order Summary */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{product} Exam Prep</span>
                  <Badge variant="outline">{subscriptionType}</Badge>
                </div>
                <div className="flex justify-between items-center text-2xl font-bold">
                  <span>Total:</span>
                  <span>${price}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Accepted payment methods:</p>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                  <span>💳 Credit/Debit Cards</span>
                  <span>🍎 Apple Pay</span>
                  <span>📱 Google Pay</span>
                  <span>🏦 Bank Transfer</span>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Payment Button */}
              <Button 
                onClick={handlePayment}
                disabled={loading || !sdkLoaded}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : !sdkLoaded ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading Payment System...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pay ${price} Now
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                Your payment is secured by IntaSend. Complete your payment safely below.
              </p>
            </>
          ) : (
            <>
              {/* Order Summary - Compact version for payment form */}
              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{product} Exam Prep ({subscriptionType})</span>
                  <span className="text-lg font-bold">${price}</span>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md mb-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Embedded Payment Container */}
              <div className="space-y-4">
                <div className="text-center text-sm text-gray-600">
                  Complete your payment using the secure form below
                </div>
                
                <div 
                  ref={paymentContainerRef} 
                  className="w-full min-h-[500px] border rounded-lg bg-white"
                  style={{ minHeight: '500px' }}
                >
                  {loading && (
                    <div className="flex items-center justify-center h-64">
                      <div className="text-center">
                        <Loader2 className="mx-auto h-8 w-8 animate-spin mb-2" />
                        <p className="text-sm text-gray-600">Loading payment form...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-xs text-gray-500 text-center">
                <p className="mb-1">🔒 Your payment is secured by IntaSend</p>
                <p>All payment information is encrypted and protected</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}