import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, CheckCircle } from "lucide-react";
import { IntaSendPaymentModal } from "@/components/IntaSendPaymentModal";
import { useToast } from "@/hooks/use-toast";
import { getPricing } from "@shared/utils/pricing";

export default function CheckoutPage() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  
  // Get product and subscription type from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const product = urlParams.get('product') || 'HESI';
  const subscriptionType = urlParams.get('type') || '1-month';
  
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const pricing = getPricing(product, subscriptionType);

  // Check authentication status with session storage fallback for new users
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include'
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        } else {
          // Check if this is a newly registered user from session storage
          const registeredUser = sessionStorage.getItem('user-data');
          const registrationData = sessionStorage.getItem('user-registration');
          
          if (registeredUser && registrationData) {
            // User just registered, give session time to establish
            console.log('New user detected, waiting for session...');
            setTimeout(() => {
              window.location.reload();
            }, 1000);
            return;
          }
          
          // Only redirect to login if not a newly registered user
          navigate(`/login?redirect=${encodeURIComponent(location)}`);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        
        // Check for newly registered user before redirecting to login
        const registeredUser = sessionStorage.getItem('user-data');
        if (registeredUser) {
          console.log('Session issue for new user, retrying...');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
          return;
        }
        
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate, location]);

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    
    toast({
      title: "Welcome!",
      description: "Your subscription is active. Redirecting to dashboard...",
    });

    // Redirect to dashboard after successful payment
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/packages')}
            className="text-green-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Packages
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Order Summary
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Product Details */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">{product} Exam Preparation</h3>
                  <p className="text-gray-600">Complete study program with practice questions</p>
                  <Badge variant="outline">{subscriptionType} access</Badge>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">${(pricing.price / 100).toFixed(2)}</div>
                  <div className="text-sm text-gray-500">{subscriptionType}</div>
                </div>
              </div>

              {/* Customer Info */}
              {user && (
                <div className="space-y-2">
                  <h4 className="font-medium">Customer Information</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="space-y-2">
                <h4 className="font-medium">What's Included:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ Unlimited practice questions</li>
                  <li>✓ Detailed explanations</li>
                  <li>✓ Performance tracking</li>
                  <li>✓ Study progress analytics</li>
                  <li>✓ Mobile and desktop access</li>
                </ul>
              </div>

              {/* Payment Summary */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="font-bold text-green-600">${(pricing.price / 100).toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Billed once for {subscriptionType} access
                </p>
              </div>

              {/* Checkout Button */}
              <Button 
                onClick={() => setShowPaymentModal(true)}
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Complete Payment
              </Button>

              {/* Security Notice */}
              <p className="text-xs text-gray-500 text-center">
                🔒 Your payment is secured by IntaSend with 256-bit SSL encryption
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <IntaSendPaymentModal
            product={product}
            subscriptionType={subscriptionType}
            price={pricing.price}
            onClose={() => setShowPaymentModal(false)}
            onSuccess={handlePaymentSuccess}
          />
        )}
      </div>
    </div>
  );
}