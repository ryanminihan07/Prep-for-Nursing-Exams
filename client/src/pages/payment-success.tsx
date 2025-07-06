import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, BookOpen, ArrowRight } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    // Get payment details from URL params or session storage
    const urlParams = new URLSearchParams(window.location.search);
    const paymentId = urlParams.get('payment_id');
    const checkoutId = urlParams.get('checkout_id');
    
    if (paymentId || checkoutId) {
      setPaymentDetails({
        paymentId,
        checkoutId,
        courseName: sessionStorage.getItem('course-name') || 'Selected Course',
        coursePrice: sessionStorage.getItem('course-price') || '$39'
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Payment Successful!
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Your enrollment has been confirmed. Welcome to your nursing exam preparation journey!
            </p>
          </div>

          {/* Payment Details */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Enrollment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Course:</span>
                <span className="font-semibold">{paymentDetails?.courseName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Amount Paid:</span>
                <span className="font-semibold text-green-600">{paymentDetails?.coursePrice}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Payment Method:</span>
                <Badge variant="outline">IntaSend</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Payment ID:</span>
                <span className="font-mono text-sm">{paymentDetails?.paymentId || 'Processing...'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Enrolled:</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date().toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Access Your Course</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Your course materials are now available in your dashboard.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Start Learning</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Begin with the course modules and practice questions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Track Progress</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Monitor your learning progress and quiz scores.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => setLocation('/dashboard')}
              className="bg-medical-blue hover:bg-blue-700"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline"
              onClick={() => setLocation('/courses')}
            >
              Browse More Courses
            </Button>
          </div>

          {/* Support */}
          <div className="text-center mt-8 pt-8 border-t">
            <p className="text-gray-600 dark:text-gray-300">
              Need help? Contact us at{" "}
              <a href="mailto:support@prepfornursingexams.com" className="text-blue-600 hover:underline">
                support@prepfornursingexams.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}