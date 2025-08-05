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
import { PRODUCT_PRICING, PRODUCT_NAMES } from "@shared/pricing";
import type { Course } from "@shared/schema";
// Using public directory paths for images
const nursingHeroSvg = "/nursing-hero.svg";
const dashboardMockupSvg = "/nursing-dashboard-mockup.svg";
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
    <div className="min-h-screen theme-background">
      {/* Hero Section - Clean Style */}
      <section className="relative overflow-hidden bg-white px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                NEC is your <span className="text-green-600">key</span> to
                <br />
                <span className="text-green-600">mastering</span> nursing school content
              </h1>
              
              <p className="text-xl text-gray-600 font-medium">
                Professional analytics dashboard to track your TEAS, NCLEX & HESI progress
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">95.8%</div>
                  <div className="text-sm text-gray-600">Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">50K+</div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">4.9★</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>

              {/* Free Trial Button */}
              <div className="flex items-center gap-4 pt-4">
                <Link href="/free-trial">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                    <Play className="mr-2 h-5 w-5" />
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Right Hero Image - Dashboard Mockup */}
            <div className="relative">
              <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-xl border-2 border-gray-100 overflow-hidden">
                {/* Dashboard Header */}
                <div className="bg-green-600 px-6 py-4">
                  <h3 className="text-white font-semibold text-lg">Student Dashboard</h3>
                  <p className="text-green-100 text-sm">Progress Analytics</p>
                </div>
                
                {/* Dashboard Content */}
                <div className="p-6 space-y-6">
                  {/* Progress Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">87%</div>
                      <div className="text-xs text-gray-600">TEAS</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">72%</div>
                      <div className="text-xs text-gray-600">NCLEX</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">94%</div>
                      <div className="text-xs text-gray-600">HESI</div>
                    </div>
                  </div>
                  
                  {/* Study Streak */}
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-800">Study Streak</div>
                      <div className="text-sm text-gray-600">Keep it up!</div>
                    </div>
                    <div className="text-3xl font-bold text-green-600">12</div>
                  </div>
                  
                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-gray-800">Recent Activity</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <div className="text-sm text-gray-700">TEAS Math Practice</div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <div className="text-sm text-gray-700">NCLEX Reading</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Simple floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full shadow-lg p-3">
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-full shadow-lg p-3">
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Photos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">
              Comprehensive Study Experience
            </h2>
            <p className="text-xl text-black max-w-3xl mx-auto">
              Everything you need to succeed on your nursing exams in one platform
            </p>
          </div>
          

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 lg:order-2">
              <h3 className="text-2xl font-bold text-black">
                Exam-Focused Study Materials
              </h3>
              <p className="text-black text-lg">
                Access thousands of practice questions, detailed explanations, 
                and study guides specifically designed for NCLEX, TEAS, and HESI exams.
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black font-semibold">1,693+ comprehensive practice questions</span>
                </div>
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black">Detailed answer explanations</span>
                </div>
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black">Realistic exam simulations</span>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <img 
                src="/images/exam-prep.svg" 
                alt="Comprehensive Exam Preparation" 
                className="w-full h-auto rounded-lg shadow-lg"
                width="600"
                height="338"
                style={{ aspectRatio: '16/9', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories with Photo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of nursing students who achieved their goals with our platform
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/success-student.svg" 
                alt="Successful Nursing Graduate" 
                className="w-full h-auto rounded-lg"
                width="600"
                height="338"
                style={{ aspectRatio: '16/9', objectFit: 'contain' }}
              />
            </div>
            <div className="space-y-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow" style={{ backgroundColor: '#F7EAEA' }}>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                        {testimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className="bg-green-600 text-white">{testimonial.exam}</Badge>
                        {testimonial.verified && (
                          <Badge className="bg-green-100 text-green-800">✓ Verified</Badge>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3 italic">"{testimonial.content}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{testimonial.name}</p>
                          <p className="text-sm text-gray-600">{testimonial.role} • {testimonial.location}</p>
                        </div>
                        <div className="flex items-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-green-600 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Package Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Package Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Trusted with 24/7 student support
            </p>
          </div>
          
          {/* Pricing Grid Layout */}
          <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Left Sidebar - Pricing Overview */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-lg h-full">
                <div className="space-y-6">
                  <div className="border-l-4 border-green-600 pl-4">
                    <div className="text-2xl font-bold text-gray-900">From ${PRODUCT_PRICING.HESI['1-month'].price / 100}/m</div>
                    <div className="text-sm text-gray-500 uppercase">HESI A2</div>
                  </div>
                  <div className="border-l-4 border-gray-300 pl-4">
                    <div className="text-2xl font-bold text-gray-900">From ${PRODUCT_PRICING.TEAS['1-month'].price / 100}/m</div>
                    <div className="text-sm text-gray-500 uppercase">ATI TEAS 7</div>
                  </div>
                  <div className="border-l-4 border-gray-300 pl-4">
                    <div className="text-2xl font-bold text-gray-900">From ${PRODUCT_PRICING.NCLEX['1-month'].price / 100}/m</div>
                    <div className="text-sm text-gray-500 uppercase">NCLEX RN</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Pricing Cards */}
            <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
              {/* 30 Days Access */}
              <Card className="bg-white border-2 border-gray-200 hover:border-green-500 transition-all duration-200 shadow-lg">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    HESI A2
                  </CardTitle>
                  <div className="text-lg font-semibold text-gray-600 mb-4">
                    30 Days Access
                  </div>
                  
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Well detailed study guides</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Performance tracking</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Questions and detailed explanations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Video explanations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Detailed performance analysis</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">1250 questions with 99% accuracy prediction</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <Link href="/packages">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 text-lg rounded-md">
                      Buy Now | ${PRODUCT_PRICING.HESI['1-month'].price / 100}.00
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* 90 Days Access */}
              <Card className="bg-white border-2 border-green-500 hover:border-green-600 transition-all duration-200 shadow-lg">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    HESI A2
                  </CardTitle>
                  <div className="text-lg font-semibold text-gray-600 mb-4">
                    90 Days Access
                  </div>
                  
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Well detailed study guides</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Well-detailed explanations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Video explanations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">1250 questions with 99% accuracy prediction of real exam</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">2 self-assessment practice 170 questions 309 minutes each</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Live videos(maths & science)</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <Link href="/packages">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 text-lg rounded-md">
                      Buy Now | ${PRODUCT_PRICING.HESI['3-month'].price / 100}.00
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Products Notice */}
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-4">
              <strong>Multiple Products Available:</strong> We also offer ATI TEAS 7 and NCLEX-RN preparation packages with similar features and competitive pricing.
            </p>
            <Link href="/packages">
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                View All Products & Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of successful nursing students
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 duration-300" style={{ backgroundColor: '#F7EAEA' }}>
                  <p className="text-3xl font-bold text-green-600 mb-2">{stat.number}</p>
                  <p className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</p>
                  <p className="text-sm text-gray-600">{stat.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Courses
            </h2>
            <p className="text-xl text-gray-600">
              Expert-crafted content for nursing exam success
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/courses">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white shadow-lg">
                View All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">
              Why Choose NEC?
            </h2>
            <p className="text-xl text-black">
              Advanced features designed for nursing exam success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-black">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-4">
            Ready to Pass Your Nursing Exam?
          </h2>
          <p className="text-xl text-black mb-8">
            Join thousands of successful students who achieved their nursing goals with our platform
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/free-trial">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                <Play className="mr-2 h-5 w-5" />
                Start Free Trial
              </Button>
            </Link>
            <Link href="/register?package=3-month&exam=all">
              <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                Get Full Access
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}