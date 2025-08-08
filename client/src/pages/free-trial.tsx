import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, BookOpen, Trophy, Clock } from "lucide-react";
import { safeFetch } from "@/lib/safeFetch";

export default function FreeTrial() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    examInterest: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await safeFetch("/api/free-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!result.success) {
        throw new Error(result.error || "Failed to start free trial");
      }

      const data = result.data;
      
      // Store email for later use
      sessionStorage.setItem("freeTrialEmail", formData.email);
      
      toast({
        title: "Welcome to Your Free Trial!",
        description: "You now have access to 10 practice questions.",
      });

      // Navigate to free practice questions
      navigate("/practice-free-trial");
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message || "Failed to start free trial",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-navy mb-4">
            Try Before You Buy - Free Trial
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience our premium practice questions with no commitment. Get instant access to 10 handpicked questions from our comprehensive question bank.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Benefits Card */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-navy">What You'll Get</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-brand-teal mt-1" />
                <div>
                  <h3 className="font-semibold text-brand-navy">10 Premium Practice Questions</h3>
                  <p className="text-gray-600">Carefully selected questions that represent our quality standards</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Trophy className="w-5 h-5 text-brand-teal mt-1" />
                <div>
                  <h3 className="font-semibold text-brand-navy">Instant Scoring & Feedback</h3>
                  <p className="text-gray-600">Get immediate results with detailed explanations for each answer</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-teal mt-1" />
                <div>
                  <h3 className="font-semibold text-brand-navy">No Time Limit</h3>
                  <p className="text-gray-600">Practice at your own pace with our untimed review mode</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-brand-blue/20">
                <p className="text-sm text-brand-navy">
                  <strong>No credit card required.</strong> Your free trial gives you a taste of our comprehensive exam preparation platform.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Registration Form */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-navy">Start Your Free Trial</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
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
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="examInterest">Which exam are you preparing for?</Label>
                  <Select
                    value={formData.examInterest}
                    onValueChange={(value) => setFormData({ ...formData, examInterest: value })}
                    required
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select an exam" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NCLEX">NCLEX-RN</SelectItem>
                      <SelectItem value="TEAS">ATI TEAS</SelectItem>
                      <SelectItem value="HESI">HESI A2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white"
                  disabled={loading}
                >
                  {loading ? "Starting..." : (
                    <>
                      Start Free Trial
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By starting your free trial, you agree to receive educational emails about our platform. You can unsubscribe anytime.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Trusted by over 50,000 nursing students</p>
          <div className="flex justify-center gap-8">
            <div>
              <div className="text-2xl font-bold text-brand-blue">95%</div>
              <div className="text-sm text-gray-600">Pass Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-brand-teal">10,000+</div>
              <div className="text-sm text-gray-600">Questions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-brand-coral">4.8/5</div>
              <div className="text-sm text-gray-600">Student Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}