import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    IntaSend: any;
  }
}

interface IntaSendPaymentModalProps {
  product: string;
  subscriptionType: string;
  price: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function IntaSendPaymentModal({ product, subscriptionType, price, onClose, onSuccess }: IntaSendPaymentModalProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [intasendReady, setIntasendReady] = useState(false);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const { toast } = useToast();

  // Get the public key from our backend
  const getPublicKey = async () => {
    try {
      const response = await fetch("/api/payment/intasend-public-key", {
        credentials: "include"
      });
      
      if (!response.ok) {
        throw new Error("Failed to get public key");
      }
      
      const data = await response.json();
      setPublicKey(data.publicKey);
      return data.publicKey;
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "Configuration Error",
        description: "Failed to initialize payment system",
        variant: "destructive",
      });
      return null;
    }
  };

  // Initialize IntaSend when component mounts
  useEffect(() => {
    const initializeIntaSend = async () => {
      setLoading(true);
      
      try {
        // Wait for IntaSend script to load
        let attempts = 0;
        while (!window.IntaSend && attempts < 50) {
          await new Promise(resolve => setTimeout(resolve, 100));
          attempts++;
        }
        
        if (!window.IntaSend) {
          throw new Error("IntaSend SDK failed to load");
        }

        const key = await getPublicKey();
        if (!key) {
          throw new Error("Failed to get public key");
        }

        // Initialize IntaSend with our configuration
        new window.IntaSend({
          publicAPIKey: key,
          live: !key.includes('test'), // Use live mode if not a test key
        })
        .on("COMPLETE", async (results: any) => {
          console.log("Payment completed:", results);
          
          // Call our backend to process the payment success
          try {
            const response = await fetch("/api/payment/intasend-success", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ results })
            });
            
            if (response.ok) {
              toast({
                title: "Payment Successful!",
                description: "Your subscription has been activated.",
              });
              onSuccess();
            } else {
              const errorData = await response.json();
              throw new Error(errorData.error || "Failed to activate subscription");
            }
          } catch (err: any) {
            console.error("Payment processing error:", err);
            toast({
              title: "Payment Processing Error",
              description: err.message || "Please contact support",
              variant: "destructive",
            });
          }
        })
        .on("FAILED", (results: any) => {
          console.log("Payment failed:", results);
          toast({
            title: "Payment Failed",
            description: "Please try again or contact support.",
            variant: "destructive",
          });
          setError("Payment failed. Please try again.");
        })
        .on("IN-PROGRESS", (results: any) => {
          console.log("Payment in progress:", results);
          toast({
            title: "Processing Payment",
            description: "Please complete the payment process.",
          });
        });

        setIntasendReady(true);
        setLoading(false);
        
        // Give the button a moment to render, then manually initialize if needed
        setTimeout(() => {
          const button = document.querySelector('.intaSendPayButton');
          if (button && window.IntaSend) {
            console.log('💡 IntaSend button found, SDK should handle click events automatically');
          }
        }, 100);
      } catch (err: any) {
        console.error("IntaSend initialization error:", err);
        setError(err.message);
        setLoading(false);
        toast({
          title: "Payment Error",
          description: err.message,
          variant: "destructive",
        });
      }
    };

    initializeIntaSend();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  // Create payment reference ID
  const apiRef = `${product}_${subscriptionType}_${Date.now()}`;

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
              <p className="text-gray-600">Initializing payment system...</p>
            </div>
          )}

          {error && !loading && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
              <Button 
                onClick={() => window.location.reload()} 
                className="mt-2 w-full"
                variant="outline"
              >
                Reload Page
              </Button>
            </div>
          )}

          {/* IntaSend Payment Button - This is the key component copying naxlex.com's approach */}
          {intasendReady && !error && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CreditCard className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">Secure Payment</span>
                </div>
                <p className="text-green-700 text-sm mb-4">
                  Click the button below to complete your payment securely through IntaSend.
                </p>
                
                {/* This is the actual IntaSend payment button following their documentation */}
                <button 
                  className="intaSendPayButton w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center"
                  data-amount={price}
                  data-currency="USD"
                  data-api-ref={apiRef}
                  data-comment={`${product} ${subscriptionType} subscription`}
                  data-method="CARD-PAYMENT"
                  data-email=""
                  data-phone=""
                  data-country="US"
                >
                  <CreditCard className="h-5 w-5 mr-2" />
                  Pay {formatPrice(price)} Now
                </button>
              </div>
              
              <div className="text-center text-xs text-gray-500">
                <p>✓ Secure 256-bit SSL encryption</p>
                <p>✓ PCI DSS compliant payment processing</p>
                <p>✓ Cards, M-Pesa, Bank transfers supported</p>
              </div>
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