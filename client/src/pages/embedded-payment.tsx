import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Shield, CheckCircle, Lock, ArrowLeft } from "lucide-react";

export default function EmbeddedPayment() {
  const [, setLocation] = useLocation();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get user registration and course data
    const userData = sessionStorage.getItem('user-registration');
    const courseData = sessionStorage.getItem('checkout-course');
    
    console.log('Session data:', { userData, courseData });
    
    if (!userData || !courseData) {
      console.log('Missing session data, redirecting to home');
      setLocation('/');
      return;
    }

    try {
      const parsedUserData = JSON.parse(userData);
      const parsedCourseData = JSON.parse(courseData);
      
      console.log('Parsed data:', { parsedUserData, parsedCourseData });
      
      setUserDetails(parsedUserData);
      setCourseDetails(parsedCourseData);
    } catch (error) {
      console.error('Error parsing session data:', error);
      setLocation('/');
    }
  }, [setLocation]);

  const handleMakePayment = async () => {
    setLoading(true);
    
    try {
      if (!userDetails || !courseDetails) {
        throw new Error("Missing checkout data");
      }

      console.log('Creating payment with:', { userDetails, courseDetails });

      // Create IntaSend payment request
      const paymentRequest = {
        amount: courseDetails.price,
        currency: 'USD',
        courseId: courseDetails.id,
        email: userDetails.email,
        first_name: userDetails.firstName || userDetails.name?.split(' ')[0] || userDetails.name,
        last_name: userDetails.lastName || userDetails.name?.split(' ').slice(1).join(' ') || '',
        phone_number: userDetails.phoneNumber || userDetails.phone
      };

      console.log('Payment request data:', paymentRequest);

      const response = await fetch('/api/intasend/payment-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentRequest)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Payment response:', data);
        setPaymentData(data);
        setShowPaymentForm(true);
      } else {
        const errorData = await response.json();
        console.error('Payment error response:', errorData);
        throw new Error(errorData.error || 'Payment request failed');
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
        setTimeout(() => {
          setLocation('/payment-success?courseId=' + courseDetails?.id);
        }, 1000);
      } else if (event.data.type === 'payment_error') {
        toast({
          title: "Payment Failed",
          description: event.data.message || "Please try again.",
          variant: "destructive",
        });
        setShowPaymentForm(false);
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

  // Show embedded payment form
  if (showPaymentForm && paymentData) {
    return (
      <div className="min-h-screen bg-brand-gray py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-6">
            <Button
              onClick={() => setShowPaymentForm(false)}
              variant="ghost"
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Payment Details
            </Button>
            <h1 className="text-2xl font-bold text-brand-navy">Complete Your Payment</h1>
            <p className="text-gray-600">Secure checkout for {courseDetails.title}</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 bg-brand-teal text-white">
              <h3 className="font-semibold flex items-center">
                <Lock className="mr-2 h-5 w-5" />
                Secure Payment Gateway
              </h3>
            </div>
            <div className="h-96">
              <iframe
                src={paymentData.payment_url}
                className="w-full h-full border-0"
                title="IntaSend Payment"
                allow="payment *"
                sandbox="allow-scripts allow-same-origin allow-forms allow-top-navigation allow-popups allow-presentation"
                onLoad={() => console.log('Payment iframe loaded')}
                onError={() => console.error('Payment iframe error')}
              />
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              🔒 Your payment is secured with industry-standard encryption
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-gray py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-2">Complete Your Purchase</h1>
          <p className="text-gray-600">Secure payment for nursing exam preparation</p>
        </div>

        {/* Payment Type Notice - Similar to Naxlex */}
        <Alert className="mb-6 border-blue-200 bg-blue-50">
          <AlertDescription className="text-blue-800">
            This is a <strong>one-time payment</strong> and not a subscription.
          </AlertDescription>
        </Alert>

        {/* Selected Package - Similar to Naxlex */}
        <Card className="mb-6 border-gray-200">
          <CardHeader className="bg-gray-50">
            <CardTitle className="text-xl text-brand-navy">
              Selected Package: {courseDetails.title} (${courseDetails.price})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {/* Security Message - Similar to Naxlex */}
              <div className="flex items-center text-sm text-gray-700">
                <Shield className="h-4 w-4 mr-2 text-green-600" />
                Our payments are secure and are encrypted from end to end.
              </div>

              {/* Student Details */}
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-1">Student Details:</p>
                <p className="font-medium text-brand-navy">{userDetails.name}</p>
                <p className="text-sm text-gray-600">{userDetails.email}</p>
                <p className="text-sm text-gray-600">{userDetails.phoneNumber}</p>
              </div>

              {/* Package Details */}
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">Package includes:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    Full access to all nursing exam content
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    Practice questions and mock exams
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    TEAS, NCLEX, and HESI preparation materials
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                    Progress tracking and analytics
                  </li>
                </ul>
              </div>

              {/* Payment Button - Similar to Naxlex */}
              <Button
                onClick={handleMakePayment}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold"
              >
                {loading ? "Processing..." : "Click Here to Make Payment"}
              </Button>

              {/* Package Update Option - Similar to Naxlex */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Do you wish to update your package?{" "}
                  <Button
                    onClick={() => setLocation('/')}
                    variant="link"
                    className="text-green-600 hover:text-green-700 p-0 h-auto font-medium"
                  >
                    Update Package
                  </Button>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Terms Notice - Similar to Naxlex */}
        <Alert className="border-yellow-200 bg-yellow-50">
          <AlertDescription className="text-yellow-800">
            By <strong>proceeding to make payment</strong>, you agree to our{" "}
            <Button
              onClick={() => setLocation('/terms-of-service')}
              variant="link"
              className="text-yellow-800 hover:text-yellow-900 p-0 h-auto underline"
            >
              refund policy
            </Button>
            , that <strong>by purchasing, you are agreeing to no refunds!</strong>
          </AlertDescription>
        </Alert>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-2">
            Need help? Contact support at{" "}
            <a href="mailto:support@prepfornursingexams.com" className="text-brand-teal hover:underline">
              support@prepfornursingexams.com
            </a>
          </p>
          <p className="text-xs text-gray-500">
            Secure payment processing powered by IntaSend
          </p>
        </div>
      </div>
    </div>
  );
}