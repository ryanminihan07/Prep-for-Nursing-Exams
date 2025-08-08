import { useState } from "react";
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
  const { toast } = useToast();

  const handlePayment = async () => {
    console.log('🚀 Frontend: Starting payment process');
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

      if (data?.success && data?.checkoutUrl) {
        // Open IntaSend checkout in new window/tab
        const paymentWindow = window.open(
          data.checkoutUrl,
          'intasend-payment',
          'width=600,height=700,scrollbars=yes,resizable=yes'
        );

        if (!paymentWindow) {
          throw new Error('Please allow popups to complete payment');
        }

        // Listen for payment completion with safe fetch
        const checkPaymentStatus = setInterval(async () => {
          try {
            const statusResult = await safePaymentFetch(`/api/payment/verify/${data.checkoutId}`);
            
            // Handle authentication issues
            if (!statusResult.success && statusResult.needsLogin) {
              clearInterval(checkPaymentStatus);
              toast({
                title: "Session Expired",
                description: "Please log in again to check payment status.",
                variant: "destructive",
              });
              return;
            }

            if (statusResult.success && statusResult.data?.success) {
              const statusData = statusResult.data;
              
              if (statusData.status === 'COMPLETED') {
                clearInterval(checkPaymentStatus);
                paymentWindow.close();
                
                toast({
                  title: "Payment Successful!",
                  description: "Your subscription has been activated.",
                });
                
                onSuccess();
              } else if (statusData.status === 'FAILED') {
                clearInterval(checkPaymentStatus);
                paymentWindow.close();
                throw new Error('Payment was not successful');
              }
            }
          } catch (err) {
            // Continue polling - payment might still be processing
            console.log('Checking payment status...');
          }
        }, 3000); // Check every 3 seconds

        // Stop checking after 10 minutes
        setTimeout(() => {
          clearInterval(checkPaymentStatus);
        }, 600000);

      } else {
        throw new Error(data?.error || 'Failed to initialize payment');
      }

    } catch (err: any) {
      console.error('💥 Frontend: Payment error caught:', err);
      console.error('💥 Frontend: Error message:', err.message);
      console.error('💥 Frontend: Error stack:', err.stack);
      
      setError(err.message || 'Payment failed');
      
      toast({
        title: "Payment Error",
        description: err.message || "Unable to process payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg font-semibold">Complete Payment</CardTitle>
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
            disabled={loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="mr-2 h-4 w-4" />
                Pay ${price} Now
              </>
            )}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Your payment is secured by IntaSend. You'll be redirected to complete the payment safely.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}