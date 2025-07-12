import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Shield, CheckCircle, Lock } from "lucide-react";

// Declare IntaSend type
declare global {
  interface Window {
    IntaSend: any;
  }
}

export default function TestInlinePayment() {
  const [loading, setLoading] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const { toast } = useToast();

  // Load IntaSend SDK
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/intasend-inlinejs-sdk@4.0.5/build/intasend-inline.js';
    script.async = true;
    script.onload = () => {
      setSdkLoaded(true);
      console.log('IntaSend SDK loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load IntaSend SDK');
      toast({
        title: "SDK Loading Error",
        description: "Failed to load IntaSend SDK. Please refresh the page.",
        variant: "destructive",
      });
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [toast]);

  const handleTestPayment = async () => {
    if (!sdkLoaded || !window.IntaSend) {
      toast({
        title: "Payment System Not Ready",
        description: "Please wait for the payment system to load and try again.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      // Check if we have the public key
      const publicKey = import.meta.env.VITE_INTASEND_PUBLIC_KEY;
      if (!publicKey) {
        throw new Error("IntaSend public key not configured");
      }

      console.log('Initializing IntaSend with public key:', publicKey.substring(0, 10) + '...');

      // Initialize IntaSend
      const intasendInstance = new window.IntaSend({
        publicAPIKey: publicKey,
        live: true
      })
      .on("COMPLETE", (results: any) => {
        console.log("Payment successful:", results);
        toast({
          title: "Payment Successful!",
          description: "Test payment completed successfully.",
        });
        setLoading(false);
      })
      .on("FAILED", (results: any) => {
        console.log("Payment failed:", results);
        toast({
          title: "Payment Failed",
          description: "Test payment failed. This is normal for testing.",
          variant: "destructive",
        });
        setLoading(false);
      })
      .on("CLOSED", () => {
        console.log("Payment modal closed");
        setLoading(false);
      });

      // Test payment data
      const testPaymentData = {
        amount: 1, // $1 for testing
        currency: 'USD',
        email: 'test@example.com',
        phone_number: '+1234567890',
        first_name: 'Test',
        last_name: 'User',
        api_ref: `test_payment_${Date.now()}`,
        comment: 'Test payment for inline integration',
        card_tarrif: "BUSINESS-PAYS",
        mobile_tarrif: "BUSINESS-PAYS"
      };

      console.log('Running payment with data:', testPaymentData);

      // Launch payment modal
      await intasendInstance.run(testPaymentData);

    } catch (error: any) {
      console.error('Payment initialization error:', error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to initialize payment system.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-xl border-0 overflow-hidden card-gradient-purple">
          <CardHeader>
            <CardTitle className="text-center">Test Inline Payment System</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                This is a test page to verify the IntaSend inline payment system works correctly on your website.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle className={`h-5 w-5 ${sdkLoaded ? 'text-green-500' : 'text-gray-400'}`} />
                <span className={sdkLoaded ? 'text-green-600' : 'text-gray-500'}>
                  IntaSend SDK {sdkLoaded ? 'Loaded' : 'Loading...'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className={`h-5 w-5 ${import.meta.env.VITE_INTASEND_PUBLIC_KEY ? 'text-green-500' : 'text-red-500'}`} />
                <span className={import.meta.env.VITE_INTASEND_PUBLIC_KEY ? 'text-green-600' : 'text-red-500'}>
                  Public Key {import.meta.env.VITE_INTASEND_PUBLIC_KEY ? 'Configured' : 'Missing'}
                </span>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold mb-3">Test Payment Details</h3>
              <div className="card-gradient-blue p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span className="font-medium">$1.00 USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Email:</span>
                  <span className="font-medium">test@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span>Phone:</span>
                  <span className="font-medium">+1234567890</span>
                </div>
              </div>
            </div>

            <Button
              onClick={handleTestPayment}
              disabled={loading || !sdkLoaded}
              className="w-full bg-primary hover:bg-primary/90"
              size="lg"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Opening Payment...
                </div>
              ) : (
                <div className="flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Test $1 Payment
                </div>
              )}
            </Button>

            <div className="text-center text-sm text-gray-500">
              <p>This will open a payment modal on this page</p>
              <p>No actual payment will be processed</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}