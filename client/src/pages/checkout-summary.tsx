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
          first_name: userDetails.firstName || userDetails.name.split(' ')[0] || userDetails.name,
          last_name: userDetails.lastName || userDetails.name.split(' ').slice(1).join(' ') || '',
          phone_number: userDetails.phoneNumber || userDetails.phone
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Redirect to IntaSend payment page
        window.location.href = data.payment_url;
      } else {
        const errorData = await response.json();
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

  if (!userDetails || !courseDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4 max-w-md">
        <Card className="shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-brand-navy">Check Out</CardTitle>
            <p className="text-sm text-gray-600">
              Reference No. {referenceNo}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Course Details */}
            <div>
              <h3 className="font-semibold text-brand-navy mb-2">Course</h3>
              <div className="bg-blue-50 p-3 rounded-lg border border-brand-blue/20">
                <p className="font-medium text-brand-navy">{courseDetails.title}</p>
                <p className="text-brand-blue text-sm">Price: ${courseDetails.price}</p>
              </div>
            </div>

            <Separator />

            {/* User Details */}
            <div>
              <h3 className="font-semibold text-brand-navy mb-3">Your Details</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium text-gray-600">Name</p>
                  <p className="text-brand-navy">{userDetails.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p className="text-brand-navy">{userDetails.email}</p>
                </div>
                {userDetails.phone && (
                  <div>
                    <p className="text-sm font-medium text-gray-600">Phone</p>
                    <p className="text-brand-navy">{userDetails.phone}</p>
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
                className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white font-semibold py-4 text-lg"
              >
                {loading ? "Processing..." : `PAY USD ${courseDetails.price}`}
              </Button>

              {/* Payment Methods Icons */}
              <div className="flex justify-center items-center space-x-3 py-2">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div className="w-8 h-6 bg-red-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">MC</span>
                  </div>
                  <div className="w-8 h-6 bg-green-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">MP</span>
                  </div>
                  <div className="w-8 h-6 bg-black rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">AP</span>
                  </div>
                  <div className="w-8 h-6 bg-gray-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">GP</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-500 flex items-center justify-center">
                  <span className="mr-1">⚡</span>
                  Powered By IntaSend
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}