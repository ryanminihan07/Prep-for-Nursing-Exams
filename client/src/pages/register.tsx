import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { ThemeSelector } from "@/components/ThemeSelector";
import { useTheme } from "@/contexts/ThemeContext";

export default function Register() {
  const { currentTheme } = useTheme();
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
  const [courseData, setCourseData] = useState<{id: string, title: string, price: number} | null>(null);
  const { toast } = useToast();

  // Package information
  const packageInfo = {
    '1-month': { name: '1 Month Access', price: 39, duration: '30 days' },
    '3-month': { name: '3 Months Access', price: 79, duration: '90 days' },
    '6-month': { name: '6 Months Access', price: 129, duration: '180 days' }
  };

  useEffect(() => {
    // Get package data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const packageType = urlParams.get('package') || '3-month';
    const examType = urlParams.get('exam') || 'all';
    const refCode = urlParams.get('ref') || '';
    
    const selectedPackage = packageInfo[packageType as keyof typeof packageInfo] || packageInfo['3-month'];
    
    setCourseData({
      id: packageType,
      title: `${selectedPackage.name} - ${examType === 'nclex' ? 'NCLEX' : examType === 'teas-hesi' ? 'TEAS & HESI' : 'All Exams'}`,
      price: selectedPackage.price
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

      if (!courseData) {
        throw new Error("No course selected for checkout");
      }
      
      // Submit registration
      const registrationData = {
        firstName: formData.name.split(' ')[0] || formData.name,
        lastName: formData.name.split(' ')[1] || '',
        email: formData.email,
        phoneNumber: formData.countryCode + formData.phone,
        password: formData.password,
        joinMailingList: formData.joinMailingList,
        courseId: courseData?.id,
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

      // Store course data for checkout
      sessionStorage.setItem('checkout-course', JSON.stringify(courseData));
      sessionStorage.setItem('user-registration', JSON.stringify(registrationData));
      
      console.log('Stored registration data:', registrationData);
      console.log('Stored course data:', courseData);

      toast({
        title: "Account Created Successfully!",
        description: `Welcome ${data.user.firstName}! Redirecting to payment...`,
      });

      // Small delay then redirect to inline payment (stays on our website)
      setTimeout(() => {
        window.location.href = `/inline-payment`;
      }, 1500);
      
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
    <div className="form-container min-h-screen py-12" style={{ backgroundColor: currentTheme.colors.background }}>
      <div className="container mx-auto px-4 max-w-md">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <h1 className="text-3xl font-bold theme-text mr-4">Create Account</h1>
            <ThemeSelector />
          </div>
          <img 
            src="/register-welcome.svg" 
            alt="Welcome to Nursing Exam Prep" 
            className="mx-auto h-48 w-auto mb-4"
          />
        </div>
        <Card className="form-card shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold theme-text">Get Started Today</CardTitle>
            {courseData && (
              <div className="form-card p-3 rounded-lg mt-2" style={{ backgroundColor: currentTheme.colors.surface, border: `1px solid ${currentTheme.colors.border}` }}>
                <p className="theme-text font-medium">{courseData.title}</p>
                <p className="price-display text-sm">Price: ${courseData.price}</p>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="form-label">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your display name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="form-input mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email" className="form-label">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your valid email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="form-input mt-1"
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
                className="form-button w-full py-3"
                disabled={loading}
              >
                {loading ? "Creating Account..." : `Get ${courseData?.id === '1-month' ? '1 Month' : courseData?.id === '3-month' ? '3 Months' : '6 Months'} of Access`}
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