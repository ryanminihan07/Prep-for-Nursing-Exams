// IntaSend payment integration - no client-side SDK needed
import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

// IntaSend payment integration handles checkout flows server-side

const SubscribeForm = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Redirect to multi-step checkout for IntaSend payment
    window.location.href = '/register?product=HESI&type=1-month';
    setIsLoading(false);
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Subscribe to Nursing Exam Prep</CardTitle>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">$56.00</div>
          <div className="text-sm text-gray-600">per month</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-sm">Unlimited access to all exam content</span>
          </div>
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-sm">HESI, TEAS, and NCLEX question banks</span>
          </div>
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-sm">Detailed explanations and analytics</span>
          </div>
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-sm">Progress tracking and study plans</span>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : (
              'Start Subscription'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default function Subscribe() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Star className="w-8 h-8 text-yellow-500 mr-2" />
            <h1 className="text-3xl font-bold text-gray-900">Premium Subscription</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get unlimited access to all nursing exam preparation content including HESI, TEAS, and NCLEX practice questions
          </p>
        </div>
        
        <SubscribeForm />
      </div>
    </div>
  );
}