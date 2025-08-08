import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, CreditCard, Loader2 } from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";

export default function PaymentCheckout() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [paymentReady, setPaymentReady] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);

  // Parse URL parameters manually
  const params = new URLSearchParams(location.split('?')[1] || '');
  const product = params.get("product") as "HESI" | "TEAS" | "NCLEX";
  const subscriptionType = params.get("type") as "1-month" | "3-month";

  useEffect(() => {
    // Load IntaSend script
    const script = document.createElement("script");
    script.src = "https://unpkg.com/intasend-inlinejs-sdk@3.0.7/build/intasend-inline.js";
    script.async = true;
    script.charset = "UTF-8";
    script.onload = () => {
      setLoading(false);
      if (product && subscriptionType) {
        initializePayment();
      }
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [product, subscriptionType]);

  const initializePayment = async () => {
    try {
      // Get payment session from backend
      const response = await fetch("/api/payment/product-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          subscriptionType,
          amount: PRODUCT_PRICING[product][subscriptionType].price
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to initialize payment");
      }

      const data = await response.json();
      setPaymentData(data);

      if (data.success) {
        // Store payment URL for iframe embedding
        setPaymentReady(true);
        
        // Option 1: Redirect to IntaSend payment page (current approach)
        // This is more reliable for production
        window.location.href = data.payment_url;
        
        // Option 2: Embed in iframe (can be blocked by some browsers)
        // Uncomment below to use iframe approach instead
        /*
        const iframe = document.createElement('iframe');
        iframe.src = data.payment_url;
        iframe.style.width = '100%';
        iframe.style.height = '600px';
        iframe.style.border = 'none';
        const container = document.getElementById('intasend-payment-container');
        if (container) {
          container.appendChild(iframe);
        }
        */
      }
    } catch (error) {
      console.error("Payment initialization error:", error);
      toast({
        title: "Payment Error",
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (response: any) => {
    toast({
      title: "Payment Successful!",
      description: "Your subscription has been activated.",
    });

    // Verify payment on backend
    await fetch("/api/payment/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        payment_id: response.tracking_id,
        api_ref: response.api_ref,
        product,
        subscriptionType
      }),
    });

    // Redirect to success page
    setTimeout(() => {
      window.location.href = "/payment-success";
    }, 2000);
  };

  const handlePaymentFailure = (response: any) => {
    toast({
      title: "Payment Failed",
      description: response.reason || "Please try again or contact support.",
      variant: "destructive",
    });
  };

  const productInfo = product && subscriptionType ? PRODUCT_PRICING[product][subscriptionType] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-xl border-green-200">
          <CardHeader className="text-center bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl font-bold">Complete Your Payment</CardTitle>
            <CardDescription className="text-green-50">
              Secure payment powered by IntaSend
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {productInfo && (
              <div className="mb-6 p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Order Summary</h3>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-700">{product} Exam Prep</p>
                    <p className="text-sm text-gray-600">{subscriptionType === "1-month" ? "1 Month" : "3 Months"} Access</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">
                      ${(productInfo.price / 100).toFixed(0)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {loading ? (
              <div className="text-center py-8">
                <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                <p className="text-gray-600">Initializing secure payment...</p>
              </div>
            ) : paymentReady ? (
              <div>
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    <p className="font-semibold text-gray-900">Payment Methods Accepted:</p>
                  </div>
                  <ul className="text-sm text-gray-600 ml-7 space-y-1">
                    <li>✓ Credit/Debit Cards (Visa, Mastercard, etc.)</li>
                    <li>✓ Apple Pay</li>
                    <li>✓ Google Pay</li>
                    <li>✓ Bank Transfer</li>
                    <li>✓ CashApp</li>
                  </ul>
                </div>
                <div id="intasend-payment-container" className="min-h-[400px]">
                  <div className="text-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600">Redirecting to secure payment...</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-red-600">Failed to load payment form. Please refresh the page.</p>
                <Button 
                  onClick={() => window.location.reload()} 
                  className="mt-4 bg-green-600 hover:bg-green-700"
                >
                  Refresh Page
                </Button>
              </div>
            )}

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Your payment is secured by IntaSend</p>
              <p>Questions? Contact support@prepfornursingexams.com</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}