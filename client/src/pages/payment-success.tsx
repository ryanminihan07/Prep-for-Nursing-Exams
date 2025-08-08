import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PaymentSuccess() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Show success message
    toast({
      title: "Payment Successful!",
      description: "Your subscription has been activated. Welcome to your exam preparation journey!",
    });
  }, [toast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-green-800">
            Payment Successful!
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <p className="text-gray-600">
              Congratulations! Your subscription is now active and you have full access to all study materials.
            </p>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-800 mb-2">What's Next?</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Access unlimited practice questions</li>
                <li>• Track your progress and performance</li>
                <li>• Get detailed explanations for every answer</li>
                <li>• Use study analytics to improve</li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={() => navigate('/home')}
              className="w-full bg-green-600 hover:bg-green-700"
              size="lg"
            >
              Start Studying Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => navigate('/packages')}
              className="w-full"
            >
              View All Packages
            </Button>
          </div>

          <p className="text-xs text-gray-500">
            You'll receive an email confirmation shortly with your subscription details.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}