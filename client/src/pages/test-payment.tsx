import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function TestPayment() {
  const [, setLocation] = useLocation();

  const testEmbeddedPayment = () => {
    // Set up test data
    const testCourseData = {
      id: "3-month",
      title: "3-Month Nursing Exam Package",
      price: 79
    };

    const testUserData = {
      name: "John Doe",
      firstName: "John",
      lastName: "Doe",
      email: "test@example.com",
      phoneNumber: "+1234567890",
      phone: "+1234567890"
    };

    // Store in session storage
    sessionStorage.setItem('checkout-course', JSON.stringify(testCourseData));
    sessionStorage.setItem('user-registration', JSON.stringify(testUserData));

    // Navigate to embedded payment
    setLocation('/embedded-payment');
  };

  return (
    <div className="min-h-screen bg-brand-gray py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Test Embedded Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Click the button below to test the embedded payment system with sample data.</p>
            
            <Button 
              onClick={testEmbeddedPayment}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Test Embedded Payment
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}