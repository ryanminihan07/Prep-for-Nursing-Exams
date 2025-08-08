import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CreditCard, Shield, CheckCircle } from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";

export default function IntaSendCheckout() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Parse URL parameters from window.location for better reliability
  const params = new URLSearchParams(window.location.search);
  const product = params.get("product") as "HESI" | "TEAS" | "NCLEX";
  const subscriptionType = params.get("type") as "1-month" | "3-month";
  
  console.log("Checkout params:", { product, subscriptionType, search: window.location.search });

  useEffect(() => {
    if (product && subscriptionType) {
      console.log("Initializing payment for:", product, subscriptionType);
      initializePayment();
    } else {
      console.error("Missing params:", { product, subscriptionType });
      setError("Missing product or subscription information");
      toast({
        title: "Invalid Request",
        description: "Missing product or subscription information. Please select a package first.",
        variant: "destructive",
      });
      setLoading(false);
    }
  }, []); // Run only once on mount

  const initializePayment = async () => {
    try {
      const response = await fetch("/api/payment/product-subscription", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "credentials": "include" 
        },
        credentials: "include",
        body: JSON.stringify({
          product,
          subscriptionType,
          amount: PRODUCT_PRICING[product][subscriptionType].price
        }),
      });

      if (response.status === 401) {
        toast({
          title: "Authentication Required",
          description: "Please log in or register to continue with payment.",
          variant: "destructive",
        });
        setLoading(false);
        // Redirect to register page with product info
        setTimeout(() => {
          window.location.href = `/register?product=${product}&type=${subscriptionType}`;
        }, 2000);
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to initialize payment");
      }

      const data = await response.json();
      
      if (data.success && data.payment_url) {
        setPaymentUrl(data.payment_url);
        setLoading(false);
        
        // Create iframe after DOM is ready
        setTimeout(() => {
          const container = document.getElementById('payment-iframe-container');
          if (container && data.payment_url) {
            // Clear any existing content
            container.innerHTML = '';
            
            // Create iframe for embedded payment
            const iframe = document.createElement('iframe');
            iframe.src = data.payment_url;
            iframe.style.width = '100%';
            iframe.style.height = '600px';
            iframe.style.border = 'none';
            iframe.style.borderRadius = '8px';
            iframe.title = 'IntaSend Payment Form';
            iframe.setAttribute('allowfullscreen', 'true');
            iframe.setAttribute('allow', 'payment');
            
            container.appendChild(iframe);
          }
        }, 100);
      } else {
        throw new Error("No payment URL received");
      }
    } catch (error: any) {
      console.error("Payment initialization error:", error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    toast({
      title: "Payment Successful!",
      description: "Your subscription has been activated.",
    });
    
    setTimeout(() => {
      window.location.href = "/payment-success";
    }, 2000);
  };

  const handlePaymentFailure = () => {
    toast({
      title: "Payment Failed",
      description: "Please try again or contact support.",
      variant: "destructive",
    });
  };

  // Listen for payment completion messages
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Check if message is from IntaSend
      if (event.origin && event.origin.includes('intasend.com')) {
        console.log('Received message from IntaSend:', event.data);
        
        if (event.data && event.data.status === 'SUCCESS') {
          handlePaymentSuccess();
        } else if (event.data && event.data.status === 'FAILED') {
          handlePaymentFailure();
        }
      }
    };

    window.addEventListener('message', handleMessage);
    
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const productInfo = product && subscriptionType ? PRODUCT_PRICING[product][subscriptionType] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Payment</h1>
          <p className="text-gray-600">Secure payment powered by IntaSend</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Order Summary - Left Side */}
          <div className="md:col-span-1">
            <Card className="sticky top-4">
              <CardHeader className="bg-green-50">
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {productInfo && (
                  <>
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-gray-900">{product} Exam Prep</p>
                        <p className="text-sm text-gray-600">
                          {subscriptionType === "1-month" ? "1 Month" : "3 Months"} Access
                        </p>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-semibold">
                            ${(productInfo.price / 100).toFixed(0)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-900">Total:</span>
                          <span className="text-2xl font-bold text-green-600">
                            ${(productInfo.price / 100).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Instant Access</p>
                          <p>Start studying immediately after payment</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Secure Payment</p>
                          <p>Your information is protected</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <CreditCard className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Multiple Payment Options</p>
                          <p>Cards, Apple Pay, Google Pay & more</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Payment Form - Right Side */}
          <div className="md:col-span-2">
            <Card>
              <CardContent className="p-0">
                {loading ? (
                  <div className="text-center py-16">
                    <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading secure payment form...</p>
                    <p className="text-sm text-gray-500 mt-2">Please wait while we prepare your payment...</p>
                  </div>
                ) : paymentUrl ? (
                  <div className="w-full">
                    <div id="payment-iframe-container" className="w-full min-h-[600px] bg-gray-50 rounded-lg">
                      {/* Iframe will be inserted here dynamically */}
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-xs text-gray-500">
                        Secure payment powered by IntaSend. 
                        <a 
                          href={paymentUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-green-600 hover:underline ml-1"
                        >
                          Having trouble? Open in new window
                        </a>
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-red-600 mb-4">{error || "Unable to load payment form"}</p>
                    {error && error.includes("Missing product") ? (
                      <Button 
                        onClick={() => window.location.href = '/packages'}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Select a Package
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => window.location.reload()}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Try Again
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="mt-4 text-center text-sm text-gray-500">
              <p>Having trouble? Contact us at support@prepfornursingexams.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}