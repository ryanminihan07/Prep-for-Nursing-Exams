import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, X, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { safeFetch } from "@/lib/safeFetch";

interface IntaSendPaymentModalProps {
  product: string;
  subscriptionType: string;
  price: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function IntaSendPaymentModal({ product, subscriptionType, price, onClose, onSuccess }: IntaSendPaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [polling, setPolling] = useState(false);
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const { toast } = useToast();

  const initializePayment = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await safeFetch("/api/payment/intasend-init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: {
          product,
          subscriptionType,
          amount: Math.round(price * 100), // Convert to cents for consistency
        },
      });

      if (!response.success) {
        throw new Error(response.error || "Failed to initialize payment");
      }

      const data = response.data;
      
      if (data && (data.success || data.checkout_url)) {
        setCheckoutUrl(data.checkout_url);
        setCheckoutId(data.checkout_id);
        // Open payment in new tab
        window.open(data.checkout_url, '_blank', 'width=600,height=700');
        startPolling(data.checkout_id);
      } else {
        throw new Error(data?.error || "Payment initialization failed");
      }
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "Payment Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const startPolling = (id: string) => {
    setPolling(true);
    
    const pollInterval = setInterval(async () => {
      try {
        const response = await safeFetch(`/api/payment/check-status?checkout_id=${id}`, {
          credentials: "include",
        });
        
        if (response.success) {
          const data = response.data;
          
          if (data.status === 'COMPLETE') {
            clearInterval(pollInterval);
            setPolling(false);
            toast({
              title: "Payment Successful!",
              description: "Your subscription has been activated.",
            });
            onSuccess();
          } else if (data.status === 'FAILED') {
            clearInterval(pollInterval);
            setPolling(false);
            setError("Payment failed. Please try again.");
            toast({
              title: "Payment Failed",
              description: "Please try again or contact support.",
              variant: "destructive",
            });
          }
        }
      } catch (error) {
        console.log('Polling error (will retry):', error);
      }
    }, 3000); // Poll every 3 seconds

    // Stop polling after 5 minutes
    setTimeout(() => {
      clearInterval(pollInterval);
      if (polling) {
        setPolling(false);
        toast({
          title: "Payment Timeout",
          description: "Please refresh the page and try again if your payment was successful.",
          variant: "destructive",
        });
      }
    }, 300000);
  };

  useEffect(() => {
    initializePayment();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl">Complete Payment</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Order Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Order Summary</h3>
            <div className="flex justify-between items-center">
              <span>{product} - {subscriptionType}</span>
              <Badge variant="secondary">{formatPrice(price)}</Badge>
            </div>
          </div>

          {/* Payment Status */}
          {loading && (
            <div className="text-center py-4">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Initializing payment...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
              <Button 
                onClick={initializePayment} 
                className="mt-2 w-full"
                variant="outline"
              >
                Try Again
              </Button>
            </div>
          )}

          {checkoutUrl && !error && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-blue-800">Payment Window Opened</span>
                </div>
                <p className="text-blue-700 text-sm mb-3">
                  A secure payment window has opened in a new tab. Complete your payment there.
                </p>
                <Button 
                  onClick={() => window.open(checkoutUrl, '_blank', 'width=600,height=700')}
                  className="w-full"
                  variant="outline"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Reopen Payment Window
                </Button>
              </div>

              {polling && (
                <div className="text-center py-4">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                  <p className="text-gray-600 text-sm">
                    Waiting for payment confirmation...
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    This page will update automatically when payment is complete
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Security Notice */}
          <div className="text-center text-xs text-gray-500">
            <p>Secure payment powered by IntaSend</p>
            <p>Your payment information is encrypted and secure</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}