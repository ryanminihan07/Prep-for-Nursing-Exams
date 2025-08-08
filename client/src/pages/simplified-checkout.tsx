import React, { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Shield, CreditCard, Smartphone, Banknote } from "lucide-react";
import { PRICING, getPricing, type PricingInfo } from "@shared/utils/pricing";
import { safeFetch, safePaymentFetch } from "@/lib/safeFetch";

interface UserDetails {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

interface SimplifiedCheckoutProps {
  product: string;
  subscriptionType: string;
}

export default function SimplifiedCheckout() {
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [showLogin, setShowLogin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Get product and type from URL
  const urlParams = new URLSearchParams(window.location.search);
  const product = urlParams.get('product') || '';
  const subscriptionType = urlParams.get('type') || '';

  // Get pricing info
  const pricing = getPricing(product, subscriptionType);

  // Check authentication on load
  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    try {
      // First check stored user data from recent registration
      const storedUserData = sessionStorage.getItem('user-data');
      if (storedUserData) {
        try {
          const userData = JSON.parse(storedUserData);
          console.log('Using stored user data:', userData);
          setUserDetails(userData);
          setIsLoading(false);
          
          // Clean up stored data
          sessionStorage.removeItem('user-data');
          sessionStorage.removeItem('user-email');
          sessionStorage.removeItem('checkout-product');
          return;
        } catch (e) {
          console.error('Failed to parse stored user data:', e);
          sessionStorage.removeItem('user-data');
        }
      }

      // Check server session
      const result = await safeFetch("/api/auth/me", {
        credentials: "include",
        headers: { "Content-Type": "application/json" }
      });

      if (result.success) {
        setUserDetails(result.data);
        setIsLoading(false);
      } else {
        // Not authenticated - show login form
        setIsLoading(false);
        setShowLogin(true);
      }
    } catch (error) {
      console.error("Authentication check failed:", error);
      setIsLoading(false);
      setShowLogin(true);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData)
      });

      if (response.ok) {
        const data = await response.json();
        setUserDetails(data.user);
        setShowLogin(false);
        
        toast({
          title: "Login Successful",
          description: "Welcome back! You can now complete your payment.",
        });
      } else {
        const data = await response.json();
        setError(data.message || "Login failed");
        
        toast({
          title: "Login Failed",
          description: data.message || "Please check your credentials and try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Network error. Please try again.");
      
      toast({
        title: "Connection Error",
        description: "Unable to connect. Please check your internet and try again.",
        variant: "destructive",
      });
    } finally {
      setPaymentLoading(false);
    }
  };

  const initializePayment = async () => {
    if (!userDetails) return;

    setPaymentLoading(true);
    setError(null);

    try {
      // Use safePaymentFetch for proper authentication handling
      const result = await safePaymentFetch("/api/payment/intasend-init", {
        method: "POST",
        body: {
          product,
          subscriptionType
        }
      });

      // Handle authentication errors gracefully
      if (!result.success && (result.needsLogin || result.isAuthError)) {
        toast({
          title: "Authentication Required",
          description: "Please log in to complete payment",
          variant: "destructive",
        });
        setShowLogin(true);
        return;
      }

      if (!result.success) {
        throw new Error(result.error || 'Payment initialization failed');
      }

      const data = result.data;
      
      if (data && data.success && data.checkoutUrl) {
        // Open IntaSend checkout in popup window - simpler and more reliable
        const paymentWindow = window.open(
          data.checkoutUrl,
          'intasend-payment',
          'width=600,height=700,scrollbars=yes,resizable=yes'
        );

        if (!paymentWindow) {
          throw new Error('Please allow popups to complete payment');
        }

        toast({
          title: "Payment Window Opened",
          description: "Please complete your payment in the popup window.",
        });

        // Listen for payment completion
        const checkPaymentStatus = setInterval(async () => {
          try {
            const statusResult = await safePaymentFetch(`/api/payment/verify/${data.checkoutId}`);
            
            if (statusResult.success && statusResult.data?.status === 'COMPLETED') {
              clearInterval(checkPaymentStatus);
              paymentWindow.close();
              
              toast({
                title: "Payment Successful!",
                description: "Your subscription is now active. Redirecting to dashboard...",
              });

              setTimeout(() => {
                window.location.href = '/home';
              }, 2000);
            }
          } catch (error) {
            console.error('Payment status check error:', error);
          }
        }, 3000);

        // Clean up interval if window is closed manually
        const checkClosed = setInterval(() => {
          if (paymentWindow.closed) {
            clearInterval(checkPaymentStatus);
            clearInterval(checkClosed);
            setPaymentLoading(false);
          }
        }, 1000);
        
      } else {
        throw new Error(data?.message || "Failed to initialize payment");
      }
    } catch (error: any) {
      console.error("Payment initialization error:", error);
      setError(error.message || "Failed to start payment process");
      setPaymentLoading(false);
      
      toast({
        title: "Payment Error",
        description: error.message || "Unable to start payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign In to Continue</CardTitle>
            <CardDescription>
              Please log in to complete your {product} {subscriptionType} subscription
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  required
                />
              </div>
              
              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}
              
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={paymentLoading}
              >
                {paymentLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Signing In...
                  </>
                ) : (
                  'Sign In & Continue to Payment'
                )}
              </Button>
            </form>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Button
                  variant="link"
                  className="p-0 h-auto"
                  onClick={() => {
                    window.location.href = `/register?product=${product}&package=${subscriptionType}`;
                  }}
                >
                  Register here
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Authentication required</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-6 w-6 text-green-600 mr-2" />
              Complete Your {product} Subscription
            </CardTitle>
            <CardDescription>
              Secure payment powered by IntaSend
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* User Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Account Details</h3>
              <p className="text-sm text-gray-600">
                {userDetails.firstName} {userDetails.lastName}
              </p>
              <p className="text-sm text-gray-600">{userDetails.email}</p>
            </div>

            {/* Subscription Details */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Subscription Details</h3>
              <div className="flex justify-between items-center">
                <span>{product} - {subscriptionType}</span>
                <span className="font-bold text-lg">
                  ${pricing.price} {pricing.currency}
                </span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <h3 className="font-semibold">Available Payment Methods</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center p-3 border rounded-lg">
                  <CreditCard className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-sm">Credit/Debit Cards</span>
                </div>
                <div className="flex items-center p-3 border rounded-lg">
                  <Smartphone className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm">Apple/Google Pay</span>
                </div>
                <div className="flex items-center p-3 border rounded-lg">
                  <Banknote className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="text-sm">Bank Transfer</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Payment Button */}
            <Button
              onClick={initializePayment}
              className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
              disabled={paymentLoading}
            >
              {paymentLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <Shield className="h-5 w-5 mr-2" />
                  Pay ${pricing.price} Now - Secure Checkout
                </>
              )}
            </Button>

            <div className="text-center text-sm text-gray-500">
              <p>🔒 Your payment is secured by 256-bit SSL encryption</p>
              <p>All payment methods accept international cards</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}