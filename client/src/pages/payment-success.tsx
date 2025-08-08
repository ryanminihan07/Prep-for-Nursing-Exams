import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, BookOpen, Clock, Award, Loader2 } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();
  const [paymentData, setPaymentData] = useState<{
    product?: string;
    type?: string;
    demo?: boolean;
  } | null>(null);
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const product = urlParams.get('product');
    const type = urlParams.get('type');
    const demo = urlParams.get('demo') === 'true';
    
    setPaymentData({ 
      product: product || undefined, 
      type: type || undefined, 
      demo 
    });
    
    // Give webhook time to process (only for real payments)
    if (!demo) {
      setTimeout(() => setVerifying(false), 3000);
    } else {
      setVerifying(false);
    }
  }, []);

  const goToDashboard = () => {
    setLocation('/dashboard');
  };

  const getProductName = (product: string | undefined) => {
    switch (product) {
      case 'HESI': return 'HESI A2';
      case 'TEAS': return 'TEAS 7';
      case 'NCLEX': return 'NCLEX-RN';
      default: return 'Nursing Exam Prep';
    }
  };

  const getSubscriptionName = (type: string | undefined) => {
    switch (type) {
      case '1-month': return '1 Month Access';
      case '3-month': return '3 Month Access';
      default: return 'Subscription';
    }
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Card className="shadow-lg max-w-md mx-auto">
          <CardContent className="text-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Processing Your Payment...
            </h2>
            <p className="text-gray-600">
              Please wait while we activate your subscription.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-lg border-green-200 bg-green-50">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-800">
              {paymentData?.demo ? 'Demo Payment Complete!' : 'Payment Successful!'}
            </CardTitle>
            <p className="text-green-700">
              Your {getProductName(paymentData?.product)} subscription has been activated
            </p>
            {paymentData?.demo && (
              <p className="text-sm text-orange-600 mt-2">
                This is a demo payment for development testing
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-lg text-green-800 mb-2">
                Welcome to {getProductName(paymentData?.product)} Prep!
              </p>
              <p className="text-green-700">
                You now have {getSubscriptionName(paymentData?.type)} to comprehensive {getProductName(paymentData?.product)} preparation materials.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">What's included in your {getProductName(paymentData?.product)} package:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-green-700">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Complete access to {getProductName(paymentData?.product)} study materials
                </li>
                <li className="flex items-center text-green-700">
                  <Clock className="h-4 w-4 mr-2" />
                  Unlimited practice questions and mock exams
                </li>
                <li className="flex items-center text-green-700">
                  <Award className="h-4 w-4 mr-2" />
                  Progress tracking and performance analytics
                </li>
              </ul>
            </div>

            <div className="bg-green-100 rounded-lg p-4 border border-green-300">
              <h3 className="font-semibold text-green-800 mb-2">Next Steps:</h3>
              <p className="text-green-700 text-sm mb-3">
                Start your {getProductName(paymentData?.product)} preparation journey today!
              </p>
              <Button 
                onClick={goToDashboard}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Go to Your Dashboard
              </Button>
            </div>

            <div className="text-center text-sm text-gray-600">
              <p>
                Need help getting started? Contact us at{" "}
                <a href="mailto:support@prepfornursingexams.com" className="text-brand-teal hover:underline">
                  support@prepfornursingexams.com
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}