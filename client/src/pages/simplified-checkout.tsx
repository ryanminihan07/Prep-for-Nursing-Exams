import React, { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Shield, CreditCard, Smartphone, Banknote } from "lucide-react";
import { PRICING } from "@/shared/utils/pricing";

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
  const getPricing = (product: string, type: string) => {
    const productKey = product.toLowerCase() as keyof typeof PRICING;
    const typeKey = type as '1-month' | '3-month';
    return PRICING[productKey]?.[typeKey] || { price: 0, currency: 'USD' };
  };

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
      const response = await fetch("/api/auth/me", {
        credentials: "include",
        headers: { "Content-Type": "application/json" }
      });

      if (response.ok) {
        const userData = await response.json();
        setUserDetails(userData);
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
      const response = await fetch("/api/payment/intasend-init", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          subscriptionType,
          amount: pricing.price
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.success && data.paymentData) {
          // Initialize IntaSend payment
          const intasend = new window.IntaSend({
            publicAPIKey: data.paymentData.public_key,
            live: true
          });

          intasend.on("COMPLETE", (results: any) => {
            console.log("Payment completed:", results);
            
            toast({
              title: "Payment Successful!",
              description: "Your subscription is now active. Redirecting to dashboard...",
            });

            setTimeout(() => {
              window.location.href = '/home';
            }, 2000);
          });

          intasend.on("FAILED", (results: any) => {
            console.log("Payment failed:", results);
            
            toast({
              title: "Payment Failed",
              description: "Your payment could not be processed. Please try again.",
              variant: "destructive",
            });
            
            setPaymentLoading(false);
          });

          intasend.on("IN-PROGRESS", (results: any) => {
            console.log("Payment in progress:", results);
          });

          // Launch payment modal
          intasend.collect(data.paymentData);
          
        } else {
          throw new Error(data.message || "Failed to initialize payment");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Payment initialization failed");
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