import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CreditCard, Shield, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";

export default function EmbeddedCheckout() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [paymentWindow, setPaymentWindow] = useState<Window | null>(null);

  // Parse URL parameters
  const params = new URLSearchParams(window.location.search);
  const product = params.get("product") as "HESI" | "TEAS" | "NCLEX";
  const subscriptionType = params.get("type") as "1-month" | "3-month";

  useEffect(() => {
    if (product && subscriptionType) {
      initializePayment();
    } else {
      setError("Missing product or subscription information");
      setLoading(false);
    }
  }, []);

  const initializePayment = async () => {
    try {
      const response = await fetch("/api/payment/product-subscription", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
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
      } else {
        throw new Error("No payment URL received");
      }
    } catch (error: any) {
      console.error("Payment initialization error:", error);
      setError(error.message || "Failed to initialize payment");
      toast({
        title: "Payment Error",
        description: error.message || "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const openPaymentWindow = () => {
    if (!paymentUrl) return;
    
    // Open payment in a popup window instead of iframe
    const width = 500;
    const height = 700;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    
    const newWindow = window.open(
      paymentUrl,
      'IntaSendPayment',
      `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no,scrollbars=yes,resizable=yes`
    );
    
    if (newWindow) {
      setPaymentWindow(newWindow);
      
      // Check if payment window is closed
      const checkInterval = setInterval(() => {
        if (newWindow.closed) {
          clearInterval(checkInterval);
          checkPaymentStatus();
        }
      }, 1000);
    } else {
      toast({
        title: "Popup Blocked",
        description: "Please allow popups for this site to complete payment.",
        variant: "destructive",
      });
    }
  };

  const checkPaymentStatus = async () => {
    // Check payment status after window closes
    try {
      const response = await fetch("/api/payment/verify", {
        credentials: "include"
      });
      
      const data = await response.json();
      
      if (data.isVerified) {
        toast({
          title: "Payment Successful!",
          description: "Your subscription has been activated.",
        });
        setTimeout(() => {
          window.location.href = "/payment-success";
        }, 2000);
      } else {
        toast({
          title: "Payment Incomplete",
          description: "Please complete your payment to activate your subscription.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error checking payment status:", error);
    }
  };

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

          {/* Payment Section - Right Side */}
          <div className="md:col-span-2">
            <Card>
              <CardContent className="p-8">
                {loading ? (
                  <div className="text-center py-16">
                    <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600">Preparing secure payment...</p>
                  </div>
                ) : error ? (
                  <div className="text-center py-16">
                    <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <p className="text-red-600 mb-4">{error}</p>
                    {error.includes("Missing product") ? (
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
                ) : paymentUrl ? (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Ready to Complete Payment
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Click the button below to open the secure IntaSend payment form. 
                        The payment will open in a new window for your security.
                      </p>
                      
                      <div className="space-y-4">
                        <Button 
                          onClick={openPaymentWindow}
                          className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold"
                        >
                          <CreditCard className="mr-2 h-5 w-5" />
                          Open Secure Payment Form
                        </Button>
                        
                        <div className="text-center">
                          <p className="text-sm text-gray-500 mb-2">
                            Payment window not opening?
                          </p>
                          <a 
                            href={paymentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 hover:underline inline-flex items-center gap-1 text-sm"
                          >
                            Open payment in new tab
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t pt-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What happens next?</h4>
                      <ol className="space-y-2 text-sm text-gray-600">
                        <li>1. Click the payment button above</li>
                        <li>2. Complete payment in the secure IntaSend window</li>
                        <li>3. Return to this page after payment</li>
                        <li>4. Your subscription will be activated automatically</li>
                      </ol>
                    </div>
                    
                    {paymentWindow && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                          Payment window is open. Complete your payment and return to this page.
                        </p>
                      </div>
                    )}
                  </div>
                ) : null}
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