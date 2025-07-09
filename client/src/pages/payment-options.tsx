import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { CreditCard, Smartphone, Apple, DollarSign, ArrowRight } from "lucide-react";

export default function PaymentOptions() {
  const [, setLocation] = useLocation();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [courseDetails, setCourseDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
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

  const handleStripePayment = () => {
    if (!courseDetails) return;
    
    // Redirect to Stripe checkout with course details
    const packageType = courseDetails.id;
    setLocation(`/stripe-checkout?package=${packageType}`);
  };

  if (!userDetails || !courseDetails) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-coral border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-4">Choose Your Payment Method</h1>
          <p className="text-gray-600">Select how you'd like to complete your purchase</p>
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
        <div className="grid md:grid-cols-2 gap-6">
          {/* IntaSend - Primary Option */}
          <Card className="border-2 border-brand-teal relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-brand-teal text-white">RECOMMENDED</Badge>
            </div>
            <CardHeader className="pt-8">
              <CardTitle className="flex items-center text-brand-navy">
                <CreditCard className="h-6 w-6 mr-3 text-brand-teal" />
                IntaSend Payment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">Secure payment processing with multiple options</p>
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
                  {loading ? "Processing..." : `Pay $${courseDetails.price} with IntaSend`}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stripe - Alternative Option */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-brand-navy">
                <DollarSign className="h-6 w-6 mr-3 text-brand-coral" />
                Stripe Payment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">Alternative secure payment option</p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-700">
                    <CreditCard className="h-4 w-4 mr-2 text-brand-coral" />
                    Credit & Debit Cards
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <Apple className="h-4 w-4 mr-2 text-brand-coral" />
                    Apple Pay & Google Pay
                  </div>
                </div>
                <Button 
                  onClick={handleStripePayment}
                  variant="outline"
                  className="w-full border-brand-coral text-brand-coral hover:bg-brand-coral hover:text-white"
                >
                  Pay $${courseDetails.price} with Stripe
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