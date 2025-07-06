import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function CheckoutSummary() {
  const [, setLocation] = useLocation();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [referenceNo, setReferenceNo] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Get user registration data
    const userData = sessionStorage.getItem('user-registration');
    const courseData = sessionStorage.getItem('checkout-course');
    
    if (!userData || !courseData) {
      // Redirect back if no data
      setLocation('/courses');
      return;
    }

    const parsedUserData = JSON.parse(userData);
    const parsedCourseData = JSON.parse(courseData);
    
    setUserDetails(parsedUserData);
    setCourseDetails(parsedCourseData);
    
    // Generate reference number
    setReferenceNo(`#course_${parsedCourseData.id}_${Date.now()}`);
  }, [setLocation]);

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      if (!userDetails || !courseDetails) {
        throw new Error("Missing checkout data");
      }

      // Create IntaSend payment request
      const response = await fetch('/api/intasend/payment-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: courseDetails.price,
          currency: 'USD',
          courseId: courseDetails.id,
          email: userDetails.email,
          first_name: userDetails.name.split(' ')[0] || userDetails.name,
          last_name: userDetails.name.split(' ').slice(1).join(' ') || '',
          phone_number: userDetails.phone
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Redirect to IntaSend payment page
        window.location.href = data.payment_url;
      } else {
        throw new Error('Payment request failed');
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

  if (!userDetails || !courseDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">Check Out</CardTitle>
            <p className="text-sm text-gray-600">
              Reference No. {referenceNo}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Course Details */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Course</h3>
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-900">{courseDetails.title}</p>
                <p className="text-blue-700 text-sm">Price: ${courseDetails.price}</p>
              </div>
            </div>

            <Separator />

            {/* User Details */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Your Details</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium text-gray-700">Name</p>
                  <p className="text-gray-900">{userDetails.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Email</p>
                  <p className="text-gray-900">{userDetails.email}</p>
                </div>
                {userDetails.phone && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Phone</p>
                    <p className="text-gray-900">{userDetails.phone}</p>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Payment Button */}
            <div className="space-y-4">
              <Button 
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
              >
                {loading ? "Processing..." : `Pay USD ${courseDetails.price}`}
              </Button>

              {/* Payment Methods */}
              <div className="flex justify-center space-x-2 opacity-75">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/200px-American_Express_logo_%282018%29.svg.png" alt="Amex" className="h-6" />
                <div className="text-xs text-gray-600 flex items-center">+ More</div>
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-500">
                  Powered by IntaSend - Secure Payment Processing
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}