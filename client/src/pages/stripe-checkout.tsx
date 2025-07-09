import { useState, useEffect } from "react";
import { useStripe, useElements, PaymentElement, Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

// Load Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function CheckoutForm({ clientSecret, packageData }: { clientSecret: string; packageData: any }) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setProcessing(true);

    if (!stripe || !elements) {
      return;
    }

    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/payment-success",
      },
    });

    if (result.error) {
      toast({
        title: "Payment Failed",
        description: result.error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Your purchase has been completed successfully!",
      });
      setLocation("/payment-success");
    }
    
    setProcessing(false);
  };

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-brand-navy">Complete Your Purchase</CardTitle>
            <p className="text-gray-600">
              {packageData?.title} - ${packageData?.price}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <PaymentElement />
              <Button 
                type="submit" 
                disabled={!stripe || processing}
                className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white"
              >
                {processing ? "Processing..." : `Pay $${packageData?.price}`}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function StripeCheckout() {
  const [clientSecret, setClientSecret] = useState("");
  const [packageData, setPackageData] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get package data from URL params or session storage
    const urlParams = new URLSearchParams(window.location.search);
    const packageType = urlParams.get('package') || '3-month';
    
    // Package information
    const packageInfo = {
      '1-month': { title: '1 Month Access', price: 39, duration: '30 days' },
      '3-month': { title: '3 Months Access', price: 79, duration: '90 days' },
      '6-month': { title: '6 Months Access', price: 129, duration: '180 days' }
    };

    const selectedPackage = packageInfo[packageType as keyof typeof packageInfo] || packageInfo['3-month'];
    setPackageData(selectedPackage);

    // Create payment intent
    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: selectedPackage.price,
        currency: 'usd',
        packageData: {
          packageType,
          packageDuration: selectedPackage.duration
        }
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
      } else {
        toast({
          title: "Error",
          description: "Failed to initialize payment",
          variant: "destructive",
        });
      }
    })
    .catch(error => {
      console.error('Payment setup error:', error);
      toast({
        title: "Error",
        description: "Failed to setup payment",
        variant: "destructive",
      });
    });
  }, [toast]);

  if (!clientSecret || !packageData) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-coral border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm clientSecret={clientSecret} packageData={packageData} />
    </Elements>
  );
}