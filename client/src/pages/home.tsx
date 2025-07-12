import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CourseCard from "@/components/course-card";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Star, 
  Trophy, 
  Target,
  Clock,
  BarChart3,
  Shield,
  CheckCircle,
  ArrowRight,
  Play,
  Zap,
  BookOpen,
  FileText,
  Crown,
  Monitor,
  Phone
} from "lucide-react";
import type { Course } from "@shared/schema";
// Using public directory paths for images
const nursingHeroSvg = "/nursing-hero.svg";
const dashboardMockupSvg = "/dashboard-mockup.svg";
const examTypesSvg = "/exam-types.svg";
const studyFeaturesSvg = "/study-features.svg";
const performanceChartSvg = "/performance-chart.svg";

export default function Home() {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const featuredCourses = courses.slice(0, 3);

  const stats = [
    { number: "95.8%", label: "First-Time Pass Rate", sublabel: "Above national average" },
    { number: "50,000+", label: "Students Prepared", sublabel: "Since 2020" },
    { number: "15,000+", label: "Practice Questions", sublabel: "Updated monthly" },
    { number: "4.9/5", label: "Student Rating", sublabel: "Based on 5,000+ reviews" }
  ];

  const features = [
    {
      icon: Zap,
      title: "Adaptive Learning Engine",
      description: "AI-powered system that identifies your weak areas and creates personalized study plans"
    },
    {
      icon: Clock,
      title: "Realistic Exam Simulation",
      description: "Practice with actual NCLEX timing and question formats to build test-day confidence"
    },
    {
      icon: Shield,
      title: "Expert-Validated Content",
      description: "All questions reviewed by licensed nurses and nursing educators for accuracy"
    },
    {
      icon: BarChart3,
      title: "Detailed Performance Analytics",
      description: "Track your progress with comprehensive reports and identify improvement areas"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "TEAS Test Taker",
      location: "California",
      content: "Scored 91% on my TEAS exam! The practice questions were spot on with what I saw on test day.",
      rating: 5,
      verified: true,
      exam: "TEAS"
    },
    {
      name: "Michael Chen",
      role: "NCLEX-RN Success Story",
      location: "New York",
      content: "I passed NCLEX-RN on my first attempt with 75 questions! The NGN practice questions were exactly what I needed.",
      rating: 5,
      verified: true,
      exam: "NCLEX-RN"
    },
    {
      name: "Jennifer Walsh",
      role: "HESI A2 Test Taker",
      location: "Florida", 
      content: "Improved my HESI A2 score from 72% to 89%! The math and science sections were perfectly aligned with the real exam.",
      rating: 5,
      verified: true,
      exam: "HESI A2"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Professional Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-gray via-white to-brand-gray px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="text-brand-navy">NEC is your </span>
                <span className="text-brand-coral">key</span>
                <span className="text-brand-navy"> to</span>
                <br />
                <span className="text-brand-coral">mastering</span>
                <span className="text-brand-navy"> nursing school content</span>
              </h1>
              
              <p className="text-xl text-gray-600">
                Start with NEC to improve your scores
              </p>

              {/* Free Trial Button */}
              <div className="flex items-center gap-4 pt-4">
                <Link href="/free-trial">
                  <Button 
                    size="lg"
                    className="bg-brand-teal hover:bg-brand-teal-alt text-white font-semibold px-8 py-6 text-lg rounded-lg shadow-lg transform hover:scale-105 transition-all"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Try 10 Questions Free - No Credit Card
                  </Button>
                </Link>
                <span className="text-sm text-gray-600">
                  95% Pass Rate • 50,000+ Students
                </span>
              </div>

              {/* Exam Buttons Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <Link href="/teas-test-prep">
                  <Button 
                    className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white font-medium py-5 text-base rounded-lg transition-all transform hover:scale-105 shadow-lg"
                  >
                    ATI TEAS 7
                  </Button>
                </Link>
                <Link href="/ngn-nclex-rn">
                  <Button 
                    className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white font-medium py-5 text-base rounded-lg transition-all transform hover:scale-105 shadow-lg"
                  >
                    NCLEX
                  </Button>
                </Link>
                <Link href="/hesi-test-prep">
                  <Button 
                    className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white font-medium py-5 text-base rounded-lg transition-all transform hover:scale-105 shadow-lg"
                  >
                    HESI A2
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="relative lg:pl-12">
              <div className="relative z-10">
                {/* Laptop Frame */}
                <div className="bg-brand-navy rounded-t-2xl px-6 py-2 mx-auto w-full max-w-md">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-brand-red rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-brand-green rounded-full"></div>
                  </div>
                </div>
                <div className="bg-white rounded-b-2xl shadow-2xl p-6 mx-auto w-full max-w-md">
                  <div className="space-y-4">
                    {/* Mock Dashboard */}
                    <div className="flex items-center justify-between p-4 card-gradient-blue rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-brand-teal rounded-lg flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-brand-navy">Current Score</p>
                          <p className="text-2xl font-bold text-brand-teal">85%</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-teal-600">Progress</p>
                        <div className="w-20 h-2 bg-teal-200 rounded-full mt-1">
                          <div className="w-4/5 h-full bg-teal-600 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Mock Chart */}
                    <div className="card-gradient-teal rounded-lg p-4">
                      <p className="text-sm font-medium text-brand-navy mb-3">Performance Analytics</p>
                      <div className="flex items-end space-x-2 justify-between">
                        <div className="w-8 h-20 bg-teal-500 rounded"></div>
                        <div className="w-8 h-24 bg-teal-600 rounded"></div>
                        <div className="w-8 h-16 bg-teal-500 rounded"></div>
                        <div className="w-8 h-28 bg-teal-600 rounded"></div>
                        <div className="w-8 h-22 bg-teal-500 rounded"></div>
                        <div className="w-8 h-26 bg-teal-600 rounded"></div>
                      </div>
                    </div>

                    {/* Mock Stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-xs text-blue-700">Questions Solved</p>
                        <p className="text-xl font-bold text-blue-600">1,234</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg">
                        <p className="text-xs text-green-700">Study Hours</p>
                        <p className="text-xl font-bold text-green-600">124h</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Phone Preview */}
              <div className="absolute -bottom-6 -right-4 w-32 transform rotate-12 hidden lg:block">
                <div className="bg-brand-navy rounded-3xl p-2">
                  <div className="bg-white rounded-2xl p-3">
                    <div className="space-y-2">
                      <div className="w-full h-6 bg-purple-200 rounded"></div>
                      <div className="w-3/4 h-4 bg-purple-200 rounded"></div>
                      <div className="w-full h-16 bg-brand-teal rounded-lg"></div>
                      <div className="grid grid-cols-2 gap-1">
                        <div className="h-12 bg-blue-100 rounded"></div>
                        <div className="h-12 bg-teal-100 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-brand-teal rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 left-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-brand-blue rounded-full blur-3xl"></div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 section-gradient-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-brand-coral">{stat.number}</div>
                <div className="text-sm font-medium text-brand-navy mt-1">{stat.label}</div>
                <div className="text-xs text-brand-navy opacity-60">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Why Choose NEC for Your Exam Prep?
            </h2>
            <p className="text-xl text-brand-navy opacity-80 max-w-3xl mx-auto">
              Our comprehensive platform provides everything you need to succeed in your nursing exams
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-gradient-purple p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-brand-teal rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-brand-navy mb-2">{feature.title}</h3>
                <p className="text-brand-navy opacity-75 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Featured Courses */}
      {featuredCourses.length > 0 && (
        <section className="py-20 section-gradient-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-brand-navy opacity-70">
                Start your journey with our most popular courses
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/courses">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                  View All Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Success Stories from Our Students
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands who've achieved their nursing goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <Badge className="ml-auto bg-brand-green text-white">Verified</Badge>
                  )}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-brand-navy">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                  <Badge variant="outline" className="text-brand-teal border-brand-teal">
                    {testimonial.exam}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Pricing Section */}
      <section className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Simple Pricing, Complete Access
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your timeline. Every plan includes full access to all exams.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 1 Month Plan */}
            <Card className="bg-white border-gray-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-brand-navy">1 Month Access</CardTitle>
                <Badge variant="outline" className="text-brand-teal border-brand-teal mt-2">
                  30 Days
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-brand-navy">$39</span>
                  <span className="text-gray-500 line-through ml-2">$59</span>
                </div>
                <p className="text-gray-600 mb-6">Perfect for focused exam preparation</p>
                <Link href="/register?package=1-month" className="block">
                  <Button className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white">
                    Get 1 Month of Access
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* 3 Month Plan - Most Popular */}
            <Card className="bg-white border-brand-coral relative ring-2 ring-brand-coral shadow-lg">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-brand-coral text-white px-4 py-1">
                  MOST POPULAR
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-2xl text-brand-navy">3 Months Access</CardTitle>
                <Badge variant="outline" className="text-brand-teal border-brand-teal mt-2">
                  90 Days
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-brand-navy">$79</span>
                  <span className="text-gray-500 line-through ml-2">$129</span>
                </div>
                <p className="text-gray-600 mb-6">Most popular choice for comprehensive prep</p>
                <Link href="/register?package=3-month" className="block">
                  <Button className="w-full bg-brand-blue hover:bg-blue-700 text-white">
                    Get 3 Months of Access
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* 6 Month Plan */}
            <Card className="bg-white border-gray-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-brand-navy">6 Months Access</CardTitle>
                <Badge variant="outline" className="text-brand-teal border-brand-teal mt-2">
                  180 Days
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-brand-navy">$129</span>
                  <span className="text-gray-500 line-through ml-2">$249</span>
                </div>
                <p className="text-gray-600 mb-6">Best value for nursing program students</p>
                <Link href="/register?package=6-month" className="block">
                  <Button className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white">
                    Get 6 Months of Access
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/packages">
              <Button variant="link" className="text-teal-400 hover:text-teal-300">
                View detailed features and FAQs →
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-blue to-brand-teal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Start Your Success Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 50,000+ nursing students who've already improved their scores
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-brand-blue hover:bg-gray-100">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/packages">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-brand-blue">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}