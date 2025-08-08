import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { PRODUCT_PRICING, PRODUCT_NAMES, type ProductType, type SubscriptionType } from "@shared/pricing";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+1",
    password: "",
    confirmPassword: "",
    captcha: "",
    joinMailingList: false,
    referralCode: ""
  });
  const [captchaAnswer] = useState(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    return { question: `${a} + ${b}`, answer: a + b };
  });
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState<{
    product: ProductType;
    subscriptionType: SubscriptionType;
    productName: string;
    price: number;
    duration: number;
  } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get product-specific data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const product = urlParams.get('product') as ProductType || 'TEAS';
    const packageType = urlParams.get('package') as SubscriptionType || '3-month';
    const refCode = urlParams.get('ref') || '';
    
    // Validate product and package
    if (!PRODUCT_PRICING[product] || !PRODUCT_PRICING[product][packageType]) {
      console.error('Invalid product or package type');
      return;
    }
    
    const pricing = PRODUCT_PRICING[product][packageType];
    
    setProductData({
      product,
      subscriptionType: packageType,
      productName: PRODUCT_NAMES[product],
      price: pricing.price, // Keep price in cents for internal use
      duration: pricing.duration
    });

    // Pre-fill referral code if provided in URL
    if (refCode) {
      setFormData(prev => ({ ...prev, referralCode: refCode }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate password match
      if (formData.password !== formData.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      // Validate captcha
      if (parseInt(formData.captcha) !== captchaAnswer.answer) {
        throw new Error("Incorrect captcha answer");
      }

      if (!productData) {
        throw new Error("No product selected for checkout");
      }
      
      // Submit registration with product-specific data
      const registrationData = {
        firstName: formData.name.split(' ')[0] || formData.name,
        lastName: formData.name.split(' ')[1] || '',
        email: formData.email,
        phoneNumber: formData.countryCode + formData.phone,
        password: formData.password,
        joinMailingList: formData.joinMailingList,
        product: productData.product,
        subscriptionType: productData.subscriptionType,
        captcha: formData.captcha,
        referralCode: formData.referralCode || undefined
      };

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registrationData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Registration failed");
      }

      const data = await response.json();

      // Store product data for checkout
      sessionStorage.setItem('checkout-product', JSON.stringify(productData));
      sessionStorage.setItem('user-registration', JSON.stringify(registrationData));
      
      console.log('Stored registration data:', registrationData);
      console.log('Stored product data:', productData);

      toast({
        title: "Account Created Successfully!",
        description: `Welcome ${data.user.firstName}! Redirecting to payment...`,
      });

      // Immediately initiate payment with IntaSend
      try {
        const paymentResponse = await fetch("/api/payment/product-subscription", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            product: productData.product,
            subscriptionType: productData.subscriptionType,
            amount: productData.price // Price is already in cents from PRODUCT_PRICING
          }),
        });

        if (paymentResponse.ok) {
          const paymentData = await paymentResponse.json();
          
          if (paymentData.success && paymentData.payment_url) {
            // Redirect to IntaSend payment page
            window.location.href = paymentData.payment_url;
          } else {
            throw new Error("Failed to create payment request");
          }
        } else {
          throw new Error("Payment initiation failed");
        }
      } catch (paymentError) {
        console.error("Payment error:", paymentError);
        toast({
          title: "Payment Setup Error",
          description: "Account created successfully, but payment setup failed. Please try again.",
          variant: "destructive",
        });
        
        // Fallback: redirect to home with option to try payment again
        setTimeout(() => {
          window.location.href = `/home`;
        }, 2000);
      }
      
    } catch (error: any) {
      toast({
        title: "Registration Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-white">
      <div className="container mx-auto px-4 max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Create Account</h1>
          <img 
            src="/register-welcome.svg" 
            alt="Welcome to Nursing Exam Prep" 
            className="mx-auto h-48 w-auto mb-4"
          />
        </div>
        <Card className="shadow-lg border border-gray-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Get Started Today</CardTitle>
            {productData && (
              <div className="bg-green-50 border border-green-200 p-3 rounded-lg mt-2">
                <p className="text-gray-900 font-medium">{productData.productName} - {productData.subscriptionType === '1-month' ? '1 Month' : '3 Months'}</p>
                <p className="text-green-600 font-bold text-sm">Price: ${(productData.price / 100).toFixed(0)}</p>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-gray-700 font-medium">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your display name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="mt-1 border border-gray-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-700 font-medium">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your valid email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-1 border border-gray-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="form-label">Phone</Label>
                <div className="flex mt-1">
                  <Select value={formData.countryCode} onValueChange={(value) => setFormData({ ...formData, countryCode: value })}>
                    <SelectTrigger className="form-select-trigger w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="form-select-content max-h-[200px]">
                      <SelectItem value="+1" className="form-select-item">🇺🇸 +1</SelectItem>
                      <SelectItem value="+1-ca" className="form-select-item">🇨🇦 +1</SelectItem>
                      <SelectItem value="+44" className="form-select-item">🇬🇧 +44</SelectItem>
                      <SelectItem value="+254" className="form-select-item">🇰🇪 +254</SelectItem>
                      <SelectItem value="+234" className="form-select-item">🇳🇬 +234</SelectItem>
                      <SelectItem value="+27" className="form-select-item">🇿🇦 +27</SelectItem>
                      <SelectItem value="+49" className="form-select-item">🇩🇪 +49</SelectItem>
                      <SelectItem value="+33" className="form-select-item">🇫🇷 +33</SelectItem>
                      <SelectItem value="+39" className="form-select-item">🇮🇹 +39</SelectItem>
                      <SelectItem value="+34" className="form-select-item">🇪🇸 +34</SelectItem>
                      <SelectItem value="+91" className="form-select-item">🇮🇳 +91</SelectItem>
                      <SelectItem value="+86" className="form-select-item">🇨🇳 +86</SelectItem>
                      <SelectItem value="+81" className="form-select-item">🇯🇵 +81</SelectItem>
                      <SelectItem value="+61" className="form-select-item">🇦🇺 +61</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="form-input ml-2 flex-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="form-label">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="form-input mt-1"
                />
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="form-label">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  className="form-input mt-1"
                />
              </div>

              <div>
                <Label htmlFor="referralCode" className="form-label">Referral Code (Optional)</Label>
                <Input
                  id="referralCode"
                  type="text"
                  placeholder="Enter referral code for 15% off"
                  value={formData.referralCode}
                  onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
                  className="form-input mt-1"
                />
                {formData.referralCode && (
                  <p className="text-sm text-green-600 mt-1">You'll get 15% off your first purchase!</p>
                )}
              </div>

              <div>
                <Label htmlFor="captcha" className="form-label">Solve: {captchaAnswer.question}</Label>
                <Input
                  id="captcha"
                  type="number"
                  placeholder="Enter answer"
                  value={formData.captcha}
                  onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
                  required
                  className="form-input mt-1"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="mailingList"
                  checked={formData.joinMailingList}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, joinMailingList: checked as boolean })
                  }
                  className="form-checkbox"
                />
                <Label htmlFor="mailingList" className="form-label text-sm">
                  Join our mailing list
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-medium"
                disabled={loading}
              >
                {loading ? "Creating Account..." : `Get ${productData?.productName} Access`}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <p className="theme-text-secondary text-sm">
                Already have an account?{" "}
                <Link href="/login" className="form-link font-medium">
                  Login now
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}