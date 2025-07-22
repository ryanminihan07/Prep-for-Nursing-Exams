import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { Eye, EyeOff, GraduationCap, ArrowRight } from "lucide-react";

export default function Login() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { login, isLoading } = useAuth();
  const { currentTheme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password",
        variant: "destructive"
      });
      return;
    }

    const success = await login(formData);
    if (success) {
      toast({
        title: "Welcome back!",
        description: "You've been logged in successfully",
      });
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: currentTheme.colors.background }}>
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          {/* Login Illustration */}
          <div className="mb-8 text-center">
            <img 
              src="/login-illustration.svg" 
              alt="Secure Login" 
              className="mx-auto h-64 w-auto mb-8"
            />
          </div>
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-brand-blue p-3 rounded-lg mr-3">
                  <GraduationCap className="text-white text-2xl" />
                </div>
                <span className="text-2xl font-bold theme-text">NEC</span>
              </div>
            </Link>
            <h1 className="text-3xl font-bold theme-text mb-2">Welcome Back</h1>
            <p className="theme-text-secondary">Sign in to continue your nursing exam preparation</p>
          </div>

          {/* Login Form */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl theme-text text-center">Sign In</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="theme-text">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="password" className="theme-text">Password</Label>
                  <div className="relative mt-1">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter your password"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-500" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-500" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <Link href="/forgot-password">
                      <span className="cursor-pointer" style={{ color: currentTheme.colors.primary }} onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }} onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}>
                        Forgot your password?
                      </span>
                    </Link>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full" style={{ backgroundColor: currentTheme.colors.primary, color: currentTheme.colors.background }} onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }} onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                  disabled={isLoading}
                >
                  {isLoading ? "Signing In..." : (
                    <>
                      Sign In
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              <Separator className="my-6" />

              <div className="text-center">
                <p className="text-sm theme-text-secondary">
                  Don't have an account?{" "}
                  <Link href="/register">
                    <span className="font-medium cursor-pointer" style={{ color: currentTheme.colors.primary }} onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }} onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}>
                      Create Account
                    </span>
                  </Link>
                </p>
              </div>

              <div className="mt-4 text-center">
                <Link href="/free-trial">
                  <Button variant="outline" className="w-full border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white">
                    Try 10 Questions Free
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              By signing in, you agree to our{" "}
              <Link href="/terms">
                <span className="text-brand-blue hover:text-brand-blue-alt cursor-pointer">Terms of Service</span>
              </Link>{" "}
              and{" "}
              <Link href="/privacy">
                <span className="text-brand-blue hover:text-brand-blue-alt cursor-pointer">Privacy Policy</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}