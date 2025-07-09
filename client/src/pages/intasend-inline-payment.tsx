import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Shield, CheckCircle, Lock, ArrowLeft } from "lucide-react";

// Declare IntaSend type
declare global {
  interface Window {
    IntaSend: any;
  }
}

export default function IntaSendInlinePayment() {
  const [, setLocation] = useLocation();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Get user registration and course data
    const userData = sessionStorage.getItem('user-registration');
    const courseData = sessionStorage.getItem('checkout-course');
    
    if (!userData || !courseData) {
      console.log('Missing session data, redirecting to home');
      setLocation('/');
      return;
    }

    try {
      const parsedUserData = JSON.parse(userData);
      const parsedCourseData = JSON.parse(courseData);
      
      setUserDetails(parsedUserData);
      setCourseDetails(parsedCourseData);
    } catch (error) {
      console.error('Error parsing session data:', error);
      setLocation('/');
    }
  }, [setLocation]);

  // Load IntaSend SDK
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/intasend-inlinejs-sdk@4.0.5/build/intasend-inline.js';
    script.async = true;
    script.onload = () => {
      setSdkLoaded(true);
      console.log('IntaSend SDK loaded');
    };
    script.onerror = () => {
      console.error('Failed to load IntaSend SDK');
      toast({
        title: "Loading Error",
        description: "Failed to load payment system. Please try again.",
        variant: "destructive",
      });
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [toast]);

  const handleEmbeddedPayment = async () => {
    if (!sdkLoaded || !window.IntaSend) {
      toast({
        title: "Payment System Not Ready",
        description: "Please wait a moment and try again.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      if (!userDetails || !courseDetails) {
        throw new Error("Missing checkout data");
      }

      // Initialize IntaSend with your public key
      const intasendInstance = new window.IntaSend({
        publicAPIKey: import.meta.env.VITE_INTASEND_PUBLIC_KEY,
        live: true // Set to true for production
      })
      .on("COMPLETE", (results: any) => {
        console.log("Payment successful:", results);
        toast({
          title: "Payment Successful!",
          description: "Your payment has been processed successfully.",
        });
        
        // Store payment confirmation
        sessionStorage.setItem('payment-confirmation', JSON.stringify({
          ...results,
          courseId: courseDetails.id,
          timestamp: new Date().toISOString()
        }));
        
        // Redirect to success page
        setTimeout(() => {
          setLocation(`/payment-success?courseId=${courseDetails.id}`);
        }, 2000);
      })
      .on("FAILED", (results: any) => {
        console.log("Payment failed:", results);
        toast({
          title: "Payment Failed",
          description: "Your payment could not be processed. Please try again.",
          variant: "destructive",
        });
      })
      .on("CLOSED", () => {
        console.log("Payment modal closed");
        setLoading(false);
      });

      // Create payment with IntaSend
      await intasendInstance.run({
        amount: courseDetails.price,
        currency: 'USD',
        email: userDetails.email,
        phone_number: userDetails.phoneNumber || userDetails.phone,
        first_name: userDetails.firstName || userDetails.name?.split(' ')[0] || userDetails.name,
        last_name: userDetails.lastName || userDetails.name?.split(' ').slice(1).join(' ') || '',
        api_ref: `course_${courseDetails.id}_${Date.now()}`,
        comment: `Payment for ${courseDetails.title || courseDetails.name}`,
        card_tarrif: "BUSINESS-PAYS",
        mobile_tarrif: "BUSINESS-PAYS"
      });

    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: error.message || "An error occurred during payment processing.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  if (!userDetails || !courseDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => setLocation('/register')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Registration
        </Button>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">{courseDetails.title || courseDetails.name}</h3>
                <p className="text-sm text-gray-600">{courseDetails.duration} access</p>
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${courseDetails.price}</span>
                </div>
                <div className="flex justify-between items-center font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${courseDetails.price}</span>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Instant access after payment</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>All exam prep materials included</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Secure payment processing</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="font-medium">{userDetails.name}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-medium">{userDetails.email}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone</p>
                <p className="font-medium">{userDetails.phoneNumber || userDetails.phone}</p>
              </div>

              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Your payment will be processed securely through IntaSend. A payment window will open on this page.
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleEmbeddedPayment}
                disabled={loading || !sdkLoaded}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Processing...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Lock className="h-4 w-4 mr-2" />
                    Pay ${courseDetails.price} Now
                  </div>
                )}
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <Lock className="h-3 w-3" />
                <span>Payments secured by IntaSend</span>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-3">Accepted payment methods:</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Visa</Badge>
                  <Badge variant="secondary">Mastercard</Badge>
                  <Badge variant="secondary">Apple Pay</Badge>
                  <Badge variant="secondary">Google Pay</Badge>
                  <Badge variant="secondary">M-Pesa</Badge>
                  <Badge variant="secondary">CashApp</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}