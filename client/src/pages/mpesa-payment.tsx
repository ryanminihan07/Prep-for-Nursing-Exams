import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Smartphone, CreditCard } from "lucide-react";
import IntaSendButton from "@/components/IntaSendButton";
import { trackPaymentSuccess } from "@/lib/analytics";

export default function MpesaPayment() {
  const [, navigate] = useLocation();
  const [selectedMethod, setSelectedMethod] = useState<'mpesa' | 'card'>('mpesa');
  const [courseId, setCourseId] = useState<string>("");
  const [courseName, setCourseName] = useState<string>("");

  // Get course details from URL parameters or state
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('courseId') || '1';
    const name = urlParams.get('courseName') || 'NCLEX-RN Preparation';
    setCourseId(id);
    setCourseName(name);
  }, []);

  const coursePrice = 39; // $39 USD = approximately 5,000 KES
  const kenyaPrice = 5000; // KES equivalent

  const handlePaymentSuccess = (paymentData: any) => {
    console.log("Payment successful:", paymentData);
    
    // Track successful payment
    trackPaymentSuccess(courseId, selectedMethod === 'mpesa' ? kenyaPrice : coursePrice, selectedMethod === 'mpesa' ? 'KES' : 'USD');
    
    // Navigate to success page
    navigate('/dashboard?enrolled=true');
  };

  const handlePaymentError = (error: any) => {
    console.error("Payment failed:", error);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/courses')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Payment
          </h1>
          <p className="text-gray-600">
            You're enrolling in: <strong>{courseName}</strong>
          </p>
        </div>

        {/* Payment Method Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Choose Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant={selectedMethod === 'mpesa' ? 'default' : 'outline'}
                onClick={() => setSelectedMethod('mpesa')}
                className="h-16 flex-col"
              >
                <Smartphone className="h-6 w-6 mb-2" />
                <span>M-Pesa</span>
                <span className="text-sm opacity-70">KES {kenyaPrice.toLocaleString()}</span>
              </Button>
              
              <Button
                variant={selectedMethod === 'card' ? 'default' : 'outline'}
                onClick={() => setSelectedMethod('card')}
                className="h-16 flex-col"
              >
                <CreditCard className="h-6 w-6 mb-2" />
                <span>Credit Card</span>
                <span className="text-sm opacity-70">USD ${coursePrice}</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment Form */}
        <div className="flex justify-center">
          {selectedMethod === 'mpesa' ? (
            <IntaSendButton
              amount={kenyaPrice}
              currency="KES"
              description={`${courseName} - Full Course Access`}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />
          ) : (
            <div className="w-full max-w-md">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    Pay with Credit Card
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Amount:</span>
                      <span className="text-lg font-bold">USD ${coursePrice}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{courseName}</div>
                  </div>
                  
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700" 
                    onClick={() => {
                      // Store course data for Stripe checkout
                      const courseData = sessionStorage.getItem('mpesa-course') || sessionStorage.getItem('checkout-course');
                      if (courseData) {
                        sessionStorage.setItem('checkout-course', courseData);
                      }
                      window.location.href = '/checkout';
                    }}
                  >
                    Continue to Card Payment
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Payment Security Info */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Secure Payment</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <h4 className="font-medium text-gray-900">M-Pesa</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Secure mobile money payment</li>
                  <li>Instant confirmation</li>
                  <li>No card details required</li>
                  <li>Available 24/7</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Credit Cards (Stripe)</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>International payment accepted</li>
                  <li>Visa, Mastercard, Amex support</li>
                  <li>3D Secure authentication</li>
                  <li>Bank-level encryption</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Need help with payment? Contact us at{" "}
            <a 
              href="mailto:support@prepfornursingexams.com" 
              className="text-blue-600 hover:underline"
            >
              support@prepfornursingexams.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}