import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    captcha: "",
    joinMailingList: false
  });
  const [captchaAnswer] = useState(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    return { question: `${a} + ${b}`, answer: a + b };
  });
  const [loading, setLoading] = useState(false);
  const [courseData, setCourseData] = useState<{id: string, title: string, price: number} | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get course data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('courseId');
    const courseTitle = urlParams.get('courseTitle');
    const coursePrice = urlParams.get('coursePrice');
    
    if (courseId && courseTitle && coursePrice) {
      setCourseData({
        id: courseId,
        title: decodeURIComponent(courseTitle),
        price: parseFloat(coursePrice)
      });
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
      
      // Store user data for checkout
      sessionStorage.setItem('user-registration', JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        joinMailingList: formData.joinMailingList
      }));

      // Store course data for checkout
      sessionStorage.setItem('checkout-course', JSON.stringify(courseData));

      // Redirect to checkout summary page
      window.location.href = `/checkout-summary?course=${courseData.id}`;
      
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
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Create an Account</CardTitle>
            {courseData && (
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 mt-2">
                <p className="text-blue-900 font-medium">{courseData.title}</p>
                <p className="text-blue-700 text-sm">Price: ${courseData.price}</p>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your display name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your valid email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone</Label>
                <div className="flex mt-1">
                  <Select defaultValue="+1">
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+1">🇺🇸 +1</SelectItem>
                      <SelectItem value="+254">🇰🇪 +254</SelectItem>
                      <SelectItem value="+44">🇬🇧 +44</SelectItem>
                      <SelectItem value="+234">🇳🇬 +234</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Phone No"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="ml-2 flex-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="captcha">Solve: {captchaAnswer.question}</Label>
                <Input
                  id="captcha"
                  type="number"
                  placeholder="Enter answer"
                  value={formData.captcha}
                  onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="mailingList"
                  checked={formData.joinMailingList}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, joinMailingList: checked as boolean })
                  }
                />
                <Label htmlFor="mailingList" className="text-sm">
                  Join our mailing list
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <Link href="/" className="text-blue-600 hover:underline text-sm">
                ← Back to courses
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}