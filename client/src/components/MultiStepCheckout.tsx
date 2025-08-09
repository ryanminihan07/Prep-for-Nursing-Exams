import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Shield, Lock } from "lucide-react";
import { IntaSendPaymentModal } from "@/components/IntaSendPaymentModal";
import { useToast } from "@/hooks/use-toast";
import { getPricing } from "@shared/utils/pricing";
import { queryClient } from "@/lib/queryClient";

interface CheckoutData {
  // Account data
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  countryCode: string;
  password: string;
  confirmPassword: string;
  captcha: string;
  joinMailingList: boolean;
  
  // Package data
  product: string;
  subscriptionType: string;
  pricing: any;
}

export default function MultiStepCheckout() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [captchaAnswer, setCaptchaAnswer] = useState({ question: "", answer: 0 });
  
  // Get product and subscription type from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const product = urlParams.get('product') || 'HESI';
  const subscriptionType = urlParams.get('type') || '1-month';
  
  const [formData, setFormData] = useState<CheckoutData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    countryCode: "+254",
    password: "",
    confirmPassword: "",
    captcha: "",
    joinMailingList: false,
    product: product,
    subscriptionType: subscriptionType,
    pricing: getPricing(product, subscriptionType)
  });

  // Check if user is already logged in and skip step 1
  useEffect(() => {
    const checkExistingAuth = async () => {
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include'
        });
        
        if (response.ok) {
          const userData = await response.json();
          console.log('👤 User already authenticated, skipping to step 2:', userData);
          
          // Store user data and move to step 2
          sessionStorage.setItem('user-data', JSON.stringify(userData));
          sessionStorage.setItem('authenticated', 'true');
          setCurrentStep(2);
        }
      } catch (error) {
        console.log('No existing authentication, starting with step 1');
      }
    };

    checkExistingAuth();
  }, []);

  // Generate captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Initialize IntaSend for direct payment
  useEffect(() => {
    const initializeIntaSend = async () => {
      try {
        // Wait for IntaSend script to load
        let attempts = 0;
        while (!window.IntaSend && attempts < 50) {
          await new Promise(resolve => setTimeout(resolve, 100));
          attempts++;
        }
        
        if (!window.IntaSend) {
          console.error("IntaSend SDK failed to load");
          return;
        }

        // Get public key
        const response = await fetch("/api/payment/intasend-public-key", {
          credentials: "include",
        });
        
        if (!response.ok) {
          throw new Error("Failed to get public key");
        }
        
        const { publicKey } = await response.json();

        // Initialize IntaSend with payment success handler
        new window.IntaSend({
          publicAPIKey: publicKey,
          live: !publicKey.includes('test'),
        })
        .on("COMPLETE", async (results: any) => {
          console.log("Payment completed:", results);
          
          // Call backend to process payment success
          try {
            const successResponse = await fetch("/api/payment/intasend-success", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ results })
            });
            
            if (successResponse.ok) {
              toast({
                title: "Payment Successful!",
                description: "Your subscription has been activated.",
              });
              
              // Redirect to dashboard after successful payment
              setTimeout(() => {
                navigate('/dashboard');
              }, 2000);
            } else {
              const errorData = await successResponse.json();
              throw new Error(errorData.error || "Failed to activate subscription");
            }
          } catch (err: any) {
            console.error("Payment processing error:", err);
            toast({
              title: "Payment Processing Error",
              description: err.message || "Please contact support",
              variant: "destructive",
            });
          }
        })
        .on("FAILED", (results: any) => {
          console.log("Payment failed:", results);
          toast({
            title: "Payment Failed",
            description: "Please try again or contact support.",
            variant: "destructive",
          });
        })
        .on("IN-PROGRESS", (results: any) => {
          console.log("Payment in progress:", results);
          toast({
            title: "Processing Payment",
            description: "Please complete the payment process.",
          });
        });
        
        console.log("✅ IntaSend initialized for direct payment");
        
      } catch (error) {
        console.error("IntaSend initialization error:", error);
        toast({
          title: "Payment System Error",
          description: "Please refresh the page and try again.",
          variant: "destructive",
        });
      }
    };
    
    // Only initialize if we're on step 2 (payment step)
    if (currentStep === 2) {
      initializeIntaSend();
    }
  }, [currentStep]);

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    setCaptchaAnswer({
      question: `${num1} + ${num2}`,
      answer: num1 + num2
    });
  };

  const handleInputChange = (field: keyof CheckoutData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep1 = () => {
    const { firstName, lastName, email, phoneNumber, password, confirmPassword, captcha } = formData;
    
    if (!firstName || !lastName || !email || !phoneNumber || !password || !confirmPassword) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return false;
    }

    if (password !== confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive"
      });
      return false;
    }

    if (parseInt(captcha) !== captchaAnswer.answer) {
      toast({
        title: "Incorrect Captcha",
        description: "Please solve the math problem correctly",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleCreateAccount = async () => {
    if (!validateStep1()) return;

    try {
      const registrationData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.countryCode + formData.phoneNumber,
        password: formData.password,
        joinMailingList: formData.joinMailingList,
        product: formData.product,
        subscriptionType: formData.subscriptionType,
        captcha: formData.captcha
      };

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(registrationData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Registration failed");
      }

      const data = await response.json();
      
      // Verify user authentication immediately after registration
      const authResponse = await fetch("/api/auth/me", {
        credentials: "include"
      });
      
      let authenticatedUser = data.user;
      if (authResponse.ok) {
        authenticatedUser = await authResponse.json();
        console.log('✅ User authenticated after registration:', authenticatedUser);
      }
      
      // Store comprehensive user data for next step
      sessionStorage.setItem('user-data', JSON.stringify(authenticatedUser));
      sessionStorage.setItem('user-registration', JSON.stringify(registrationData));
      sessionStorage.setItem('checkout-product', JSON.stringify({
        product: formData.product,
        subscriptionType: formData.subscriptionType,
        pricing: formData.pricing
      }));
      
      // Store authentication state
      sessionStorage.setItem('authenticated', 'true');
      sessionStorage.setItem('registration-complete', 'true');

      toast({
        title: "Account Created Successfully!",
        description: `Welcome ${authenticatedUser.firstName}! You're now logged in. Proceeding to package confirmation...`,
      });

      console.log('📊 User data stored:', {
        user: authenticatedUser,
        product: formData.product,
        subscriptionType: formData.subscriptionType,
        pricing: formData.pricing
      });

      setCurrentStep(2);
      
    } catch (error: any) {
      toast({
        title: "Registration Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handlePaymentSuccess = async () => {
    setShowPaymentModal(false);
    
    // Force refresh user data to ensure subscription status is updated
    try {
      await queryClient.invalidateQueries({ queryKey: ['/api/auth/me'] });
      await queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      await queryClient.invalidateQueries({ queryKey: ['/api/payment/verify'] });
      console.log('✅ User data refreshed after payment success');
    } catch (error) {
      console.log('Cache refresh warning:', error);
    }
    
    // Clear session storage data after successful payment
    sessionStorage.removeItem('user-registration');
    sessionStorage.removeItem('checkout-product');
    sessionStorage.removeItem('registration-complete');
    
    // Add success indicator for immediate content access
    sessionStorage.setItem('payment-success', 'true');
    
    toast({
      title: "Payment Successful!",
      description: "Your subscription is active. You now have full access to your content!",
    });

    // Log successful completion
    console.log('✅ Payment completed for user:', sessionStorage.getItem('user-data'));
    
    setTimeout(() => {
      toast({
        title: "Welcome to Your Dashboard!",
        description: "Access your study materials and track your progress.",
      });
      navigate('/dashboard');
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Create an Account</h2>
        <p className="text-gray-600">Join thousands of nursing students preparing for success</p>
      </div>

      <div className="space-y-4">
        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              placeholder="Your first name"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              placeholder="Your last name"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Your valid email address"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">Phone</Label>
          <div className="flex mt-1">
            <Select value={formData.countryCode} onValueChange={(value) => handleInputChange('countryCode', value)}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="+1">🇺🇸 +1</SelectItem>
                <SelectItem value="+254">🇰🇪 +254</SelectItem>
                <SelectItem value="+44">🇬🇧 +44</SelectItem>
                <SelectItem value="+91">🇮🇳 +91</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Phone No"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
              className="ml-2 flex-1"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative mt-1">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <div className="relative mt-1">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="confirm password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Captcha */}
        <div>
          <Label htmlFor="captcha">Solve: {captchaAnswer.question}</Label>
          <Input
            id="captcha"
            type="number"
            placeholder="Enter answer"
            value={formData.captcha}
            onChange={(e) => handleInputChange('captcha', e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Mailing List */}
        <div className="flex items-center space-x-2 p-4 bg-gray-50 rounded-lg">
          <Checkbox
            id="mailingList"
            checked={formData.joinMailingList}
            onCheckedChange={(checked) => handleInputChange('joinMailingList', checked as boolean)}
          />
          <div className="text-sm">
            <label htmlFor="mailingList" className="font-medium cursor-pointer">
              Join our mailing list
            </label>
            <p className="text-gray-600">
              I would like to receive occasional news, information and special offers via email. You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      <Button 
        onClick={handleCreateAccount}
        className="w-full bg-green-600 hover:bg-green-700 text-white"
      >
        Create Account & Continue
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
      
      {/* Login option for existing users */}
      <div className="text-center mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => navigate(`/login?product=${formData.product}&type=${formData.subscriptionType}`)}
            className="text-green-600 hover:text-green-700 font-medium underline"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirm Your Package</h2>
        <p className="text-gray-600">Review your selected package before payment</p>
      </div>

      {/* Package Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 text-sm">
          This is a <strong>one-time payment</strong> and not a subscription.
        </p>
      </div>

      {/* Selected Package */}
      <Card className="border-2 border-green-200">
        <CardHeader className="bg-gray-50">
          <CardTitle className="text-center">
            Selected Package: {formData.product} Premium (${formData.pricing.price.toFixed(2)})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-green-600">
              <Shield className="h-5 w-5" />
              <span className="text-sm">Our payments are secure and are encrypted from end to end.</span>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Choose either of the following payment option to make payment.
              </p>
              
              <button 
                className="intaSendPayButton bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg rounded font-semibold"
                data-amount={formData.pricing.price}
                data-currency="USD"
                data-api-ref={`${formData.product}_${formData.subscriptionType}_${Date.now()}`}
                data-comment={`${formData.product} ${formData.subscriptionType} subscription`}
                data-method="CARD-PAYMENT"
                data-email=""
                data-phone=""
                data-country="US"
              >
                Click Here to Make Payment
              </button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Do you wish to update your package?{' '}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/packages')}
                  className="text-green-600 border-green-600 hover:bg-green-50"
                >
                  Update Package
                </Button>
              </p>
            </div>
            
            {/* Terms Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-sm">
                By proceeding to make payment, you agree to our{' '}
                <a href="/terms-of-service" className="text-blue-600 underline">refund policy</a>.{' '}
                that by purchasing, you are agreeing to no refunds!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button 
          variant="outline"
          onClick={() => setCurrentStep(1)}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Account
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= 1 ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
              1
            </div>
            <div className={`h-1 w-16 ${currentStep >= 2 ? 'bg-green-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= 2 ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
              2
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Create Account</span>
            <span>Confirm & Pay</span>
          </div>
        </div>

        {/* Step Content */}
        <Card className="shadow-lg">
          <CardContent className="p-8">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Lock className="h-4 w-4" />
            <span>Your information is secure and encrypted</span>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <IntaSendPaymentModal
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
          product={formData.product}
          subscriptionType={formData.subscriptionType}
          price={formData.pricing.price}
        />
      )}
    </div>
  );
}