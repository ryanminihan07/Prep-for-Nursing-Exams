import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  Play,
  Zap,
  BookOpen,
  FileText,
  Crown,
  Monitor,
  Phone
} from "lucide-react";
import { PRODUCT_PRICING, PRODUCT_NAMES } from "@shared/pricing";
import { trackEvent } from "@/lib/analytics";

export default function Home() {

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
      <section className="relative overflow-hidden bg-white px-4 sm:px-6 lg:px-8 py-16 sm:py-24 xl:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 lg:space-y-8 z-10">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
                Prep for Nursing Exams is your <span className="text-green-600">key</span> to
                <br />
                <span className="text-green-600">mastering</span> nursing school content
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 font-medium max-w-xl">
                Professional analytics dashboard to track your TEAS, NCLEX & HESI progress
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">95.8%</div>
                  <div className="text-xs sm:text-sm lg:text-base text-gray-600">Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">50K+</div>
                  <div className="text-xs sm:text-sm lg:text-base text-gray-600">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">4.9★</div>
                  <div className="text-xs sm:text-sm lg:text-base text-gray-600">Rating</div>
                </div>
              </div>

              {/* Free Trial Button */}
              <div className="flex items-center gap-4 pt-6">
                <Link href="/free-trial">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all text-lg px-8 py-4">
                    <Play className="mr-2 h-5 w-5" />
                    Try 10 Questions Free
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Right Content - Visual Element */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 xl:p-12">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-900">Study Progress</h3>
                      <Badge className="bg-green-600 text-white">On Track</Badge>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">NCLEX Questions</span>
                        <span className="font-semibold text-green-600">1,250/1,500</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '83%'}}></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">HESI Practice</span>
                        <span className="font-semibold text-green-600">325/400</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '81%'}}></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">TEAS Readiness</span>
                        <span className="font-semibold text-green-600">118/150</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '79%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Photos */}
      <section className="py-16 lg:py-20 xl:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4">
              Comprehensive Study Experience
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-black max-w-3xl mx-auto">
              Everything you need to succeed on your nursing exams in one platform
            </p>
          </div>
          

          <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <div className="space-y-6 lg:order-2">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                Exam-Focused Study Materials
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-black">
                Access thousands of practice questions, detailed explanations, 
                and study guides specifically designed for NCLEX, TEAS, and HESI exams.
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black font-semibold text-sm sm:text-base lg:text-lg">1,693+ comprehensive practice questions</span>
                </div>
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black text-sm sm:text-base lg:text-lg">Detailed answer explanations</span>
                </div>
                <div className="flex items-center p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-black text-sm sm:text-base lg:text-lg">Realistic exam simulations</span>
                </div>
              </div>
            </div>
            
            {/* Left Content - Visual Element */}
            <div className="lg:order-1">
              <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
                <div className="space-y-6">
                  <div className="text-center">
                    <BookOpen className="h-16 w-16 lg:h-20 lg:w-20 text-green-600 mx-auto mb-4" />
                    <h4 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">Study Dashboard</h4>
                    <p className="text-sm lg:text-base text-gray-600">Track your progress across all exams</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-green-600">1,693</div>
                      <div className="text-xs lg:text-sm text-gray-600">Questions</div>
                    </div>
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-green-600">95%</div>
                      <div className="text-xs lg:text-sm text-gray-600">Accuracy</div>
                    </div>
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-green-600">42</div>
                      <div className="text-xs lg:text-sm text-gray-600">Hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories with Photo */}
      <section className="py-16 lg:py-20 xl:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Student Success Stories
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600">
              Join thousands of nursing students who achieved their goals with our platform
            </p>
          </div>
          
          {/* Three column layout on desktop, single column on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 lg:p-8 hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white">
                <div className="space-y-4">
                  {/* Header with avatar and badges */}
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 bg-green-600 rounded-full flex items-center justify-center text-white font-bold shadow-md text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-1">
                        <Badge className="bg-green-600 text-white text-xs">{testimonial.exam}</Badge>
                        {testimonial.verified && (
                          <Badge className="bg-green-100 text-green-800 text-xs">✓ Verified</Badge>
                        )}
                      </div>
                      <p className="font-semibold text-gray-900 text-sm lg:text-base">{testimonial.name}</p>
                      <p className="text-xs lg:text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>

                  {/* Rating stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 lg:h-5 lg:w-5 text-green-600 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial content */}
                  <blockquote className="text-gray-700 text-sm lg:text-base leading-relaxed italic">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Role */}
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs lg:text-sm text-gray-500 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to action below testimonials */}
          <div className="text-center mt-12 lg:mt-16">
            <Link href="/free-trial">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all text-lg px-8 py-4">
                <Trophy className="mr-2 h-5 w-5" />
                Try 10 Questions Free
              </Button>
            </Link>
            <p className="text-sm text-gray-500 mt-3">Join 50,000+ students who achieved their nursing goals</p>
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
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 text-lg rounded-md"
                      onClick={() => trackEvent('pricing_plan_click', 'hesi', '30-day-access', PRODUCT_PRICING.HESI['1-month'].price / 100)}
                    >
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



      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">
              Why Choose Prep for Nursing Exams?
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
                Try 10 Questions Free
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