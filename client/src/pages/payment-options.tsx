import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { CreditCard, Smartphone, Apple, ArrowRight, CheckCircle } from "lucide-react";
import { safeFetch, safePaymentFetch } from "@/lib/safeFetch";

export default function PaymentOptions() {
  const [, setLocation] = useLocation();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showEmbeddedCheckout, setShowEmbeddedCheckout] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get user registration and course data
    const userData = sessionStorage.getItem('user-registration');
    const courseData = sessionStorage.getItem('checkout-course');
    
    if (!userData || !courseData) {
      setLocation('/courses');
      return;
    }

    setUserDetails(JSON.parse(userData));
    setCourseDetails(JSON.parse(courseData));
  }, [setLocation]);

  const handleIntaSendPayment = async () => {
    setLoading(true);
    
    try {
      if (!userDetails || !courseDetails) {
        throw new Error("Missing checkout data");
      }

      // Create IntaSend payment request
      const result = await safePaymentFetch('/api/intasend/payment-request', {
        method: 'POST',
        body: {
          amount: courseDetails.price,
          currency: 'USD',
          courseId: courseDetails.id,
          email: userDetails.email,
          first_name: userDetails.firstName || userDetails.name.split(' ')[0] || userDetails.name,
          last_name: userDetails.lastName || userDetails.name.split(' ').slice(1).join(' ') || '',
          phone_number: userDetails.phoneNumber || userDetails.phone
        }
      });
      
      if (!result.success) {
        throw new Error(result.error || 'Payment initialization failed');
      }
      
      const data = result.data;
      if (data && data.payment_url) {
        setPaymentData(data);
        setShowEmbeddedCheckout(true);
      } else {
        throw new Error('Payment request failed - no payment URL received');
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Listen for payment completion messages
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://payment.intasend.com') return;
      
      if (event.data.type === 'payment_success') {
        toast({
          title: "Payment Successful!",
          description: "Your enrollment has been confirmed.",
        });
        // Redirect to success page
        setTimeout(() => {
          setLocation('/payment-success?courseId=' + courseDetails?.id);
        }, 1000);
      } else if (event.data.type === 'payment_error') {
        toast({
          title: "Payment Failed",
          description: event.data.message || "Please try again.",
          variant: "destructive",
        });
        setShowEmbeddedCheckout(false);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [courseDetails, setLocation, toast]);



  if (!userDetails || !courseDetails) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-coral border-t-transparent rounded-full"></div>
      </div>
    );
  }

  // Show embedded checkout
  if (showEmbeddedCheckout && paymentData) {
    return (
      <div className="min-h-screen bg-brand-gray py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-brand-navy mb-4">Complete Your Payment</h1>
            <p className="text-gray-600">Secure checkout for {courseDetails.title}</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-brand-navy">{courseDetails.title}</h3>
                <p className="text-gray-600">Student: {userDetails.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-brand-navy">${courseDetails.price}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 bg-brand-teal text-white">
              <h3 className="font-semibold flex items-center">
                <CreditCard className="mr-2" />
                Secure Payment
              </h3>
            </div>
            <div className="h-96">
              <iframe
                ref={iframeRef}
                src={paymentData.payment_url}
                className="w-full h-full border-0"
                title="IntaSend Payment"
                allow="payment *"
                sandbox="allow-scripts allow-same-origin allow-forms allow-top-navigation allow-popups"
              />
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button
              onClick={() => setShowEmbeddedCheckout(false)}
              variant="outline"
              className="mr-4"
            >
              Back to Payment Options
            </Button>
            <p className="text-sm text-gray-600 mt-2">
              🔒 Your payment is secured with industry-standard encryption
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-4">Complete Your Purchase</h1>
          <p className="text-gray-600">Secure payment processing for your nursing exam prep</p>
        </div>

        {/* Order Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-brand-navy">Order Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold text-brand-navy">{courseDetails.title}</h3>
                <p className="text-gray-600">Full access to all nursing exam content</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-brand-navy">${courseDetails.price}</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Student: {userDetails.name}</span>
                <span>Email: {userDetails.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Options */}
        <div className="max-w-md mx-auto">
          {/* IntaSend - Only Option */}
          <Card className="border-2 border-brand-teal">
            <CardHeader>
              <CardTitle className="flex items-center text-brand-navy text-center justify-center">
                <CreditCard className="h-6 w-6 mr-3 text-brand-teal" />
                Secure Payment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 text-center">Complete your purchase with secure payment processing</p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-700">
                    <CreditCard className="h-4 w-4 mr-2 text-brand-teal" />
                    Credit & Debit Cards
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <Apple className="h-4 w-4 mr-2 text-brand-teal" />
                    Apple Pay & Google Pay
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <Smartphone className="h-4 w-4 mr-2 text-brand-teal" />
                    Mobile Money
                  </div>
                </div>
                <Button 
                  onClick={handleIntaSendPayment}
                  disabled={loading}
                  className="w-full bg-brand-teal hover:bg-brand-teal-alt text-white"
                >
                  {loading ? "Processing..." : `Pay $${courseDetails.price}`}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            🔒 Your payment is secured with industry-standard encryption
          </p>
        </div>
      </div>
    </div>
  );
}