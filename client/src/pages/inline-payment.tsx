import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ShieldCheck, CreditCard } from "lucide-react";
import { PRODUCT_NAMES, type ProductType, type SubscriptionType } from "@shared/pricing";

export default function InlinePayment() {
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState<{
    product: ProductType;
    subscriptionType: SubscriptionType;
    productName: string;
    price: number;
    duration: number;
  } | null>(null);
  const [registrationData, setRegistrationData] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Retrieve stored data from registration
    const storedProduct = sessionStorage.getItem('checkout-product');
    const storedRegistration = sessionStorage.getItem('user-registration');
    
    if (storedProduct && storedRegistration) {
      try {
        setProductData(JSON.parse(storedProduct));
        setRegistrationData(JSON.parse(storedRegistration));
      } catch (error) {
        console.error('Error parsing stored data:', error);
        toast({
          title: "Data Error",
          description: "Please complete registration again.",
          variant: "destructive",
        });
        window.location.href = '/packages';
      }
    } else {
      // No stored data, redirect to packages
      toast({
        title: "Session Expired",
        description: "Please select a package and register again.",
        variant: "destructive",
      });
      window.location.href = '/packages';
    }
  }, [toast]);

  const handlePayment = async () => {
    if (!productData || !registrationData) {
      toast({
        title: "Missing Data",
        description: "Please complete registration again.",
        variant: "destructive",
      });
      window.location.href = '/packages';
      return;
    }

    setLoading(true);

    try {
      // Create payment request for product-specific subscription
      const response = await fetch("/api/payment/product-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: productData.product,
          subscriptionType: productData.subscriptionType,
          amount: productData.price, // Price is already in cents from PRODUCT_PRICING
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Payment request failed");
      }

      const data = await response.json();

      if (data.checkout_url) {
        toast({
          title: "Redirecting to Payment",
          description: "You will be redirected to complete your payment securely.",
        });

        // Clear stored data since we're going to payment
        sessionStorage.removeItem('checkout-product');
        sessionStorage.removeItem('user-registration');

        // Redirect to IntaSend payment page
        window.location.href = data.checkout_url;
      } else {
        throw new Error('Payment URL not received');
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to process payment request",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!productData || !registrationData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-green-600" />
          <p className="text-gray-600">Loading payment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Complete Payment</h1>
          <p className="text-gray-600">Secure your access to {productData.productName} practice materials</p>
        </div>

        <Card className="shadow-lg border border-gray-200 mb-6">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6 text-green-600 mr-2" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-medium">Product:</span>
                  <span className="text-gray-900 font-bold">{productData.productName}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-medium">Duration:</span>
                  <span className="text-gray-900">{productData.subscriptionType === '1-month' ? '1 Month' : '3 Months'}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-medium">Customer:</span>
                  <span className="text-gray-900">{registrationData.firstName} {registrationData.lastName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Email:</span>
                  <span className="text-gray-900">{registrationData.email}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span className="text-gray-900">Total:</span>
                  <span className="text-green-600">${productData.price}</span>
                </div>
              </div>

              <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded">
                <p className="mb-1">✓ Secure payment processing by IntaSend</p>
                <p className="mb-1">✓ Instant access after payment confirmation</p>
                <p className="mb-1">✓ {productData.productName}-specific practice questions</p>
                <p>✓ Performance analytics and progress tracking</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={handlePayment}
          disabled={loading}
          className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-medium text-lg flex items-center justify-center"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="h-5 w-5 mr-2" />
              Pay ${productData.price} - Complete Purchase
            </>
          )}
        </Button>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            By completing this purchase, you agree to our terms of service.
            You will be redirected to IntaSend for secure payment processing.
          </p>
        </div>
      </div>
    </div>
  );
}