import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
// Only import icons that are actually used to reduce bundle size
import { CheckCircle, Star, Users, BookOpen, Trophy, ArrowRight, Clock, Target, Shield } from "lucide-react";
import { MobileOptimized, MobileButton } from "@/components/MobileOptimized";
import { useMobileOptimization } from "@/hooks/useMobileOptimization";
import LazySection from "@/components/LazySection";
import { OptimizedImage } from "@/components/OptimizedImage";
// Using public directory paths for SVG images
const nurseHeroSvg = "/images/nurse-hero.svg";
const studyDashboardSvg = "/images/study-dashboard.svg";

// SEO Component for structured data
const StructuredData = () => {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "NCLEX, TEAS & HESI Nursing Exam Preparation",
    "description": "Comprehensive nursing exam preparation course covering NCLEX-RN, ATI TEAS 7, and HESI A2 exams with 5000+ practice questions",
    "provider": {
      "@type": "EducationalOrganization",
      "name": "Prep for Nursing Exams",
      "url": "https://prepfornursingexams.com"
    },
    "courseCode": "NEC-001",
    "courseModeList": ["Online"],
    "educationalCredentialAwarded": "Certificate of Completion",
    "teaches": [
      "NCLEX-RN exam preparation",
      "ATI TEAS 7 test strategies", 
      "HESI A2 practice questions",
      "Nursing fundamentals",
      "Critical thinking in nursing"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "2847"
    },
    "offers": {
      "@type": "Offer",
      "price": "39",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <script 
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
    />
  );
};

export default function Landing() {
  const { isMobile, isTablet, screenSize } = useMobileOptimization();
  
  return (
    <MobileOptimized className="min-h-screen bg-white">
      <StructuredData />
      {/* Mobile-Optimized Header */}
      <header className="border-b bg-white mobile-sticky top-0 z-50 shadow-sm safe-area-top">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-lg">+</span>
              </div>
              <span className={`font-bold text-gray-900 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                {isMobile ? 'PrepNursing' : 'Prep for Nursing Exams'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <MobileButton 
                variant="outline"
                onClick={() => window.location.href = '/api/login'}
                className="border-green-600 text-green-600 hover:bg-green-50 px-3 py-2 text-sm"
                aria-label="Sign in to your account"
              >
                Sign In
              </MobileButton>
              <MobileButton 
                variant="primary"
                onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 text-sm"
                aria-label="Start free trial for NCLEX preparation"
              >
                {isMobile ? 'Trial' : 'Start Free Trial'}
              </MobileButton>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile-Optimized Hero Section */}
      <section className="py-12 sm:py-16 lg:py-24 safe-area-left safe-area-right">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 sm:mb-6 bg-green-100 text-green-800 border-green-200 text-xs sm:text-sm px-3 py-1">
              {isMobile ? '✅ 95.8% Pass Rate • 50K+ Students' : '✅ 95.8% Pass Rate • 50,000+ Students • 15,000+ Questions'}
            </Badge>
            <h1 className={`font-bold text-gray-900 mb-4 sm:mb-6 leading-tight ${
              isMobile ? 'text-3xl' : 'text-4xl md:text-6xl'
            }`}>
              Pass Your <span className="text-green-600">NCLEX</span> Exam<br />
              On The First Try
            </h1>
            <p className={`text-gray-700 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed ${
              isMobile ? 'text-lg px-2' : 'text-xl md:text-2xl'
            }`}>
              Get instant access to 15,000+ practice questions, detailed explanations, and proven study strategies that have helped nursing students achieve a 95.8% first-time pass rate.
            </p>
            
            {/* Mobile-Optimized Trust Indicators */}
            <div className={`flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-8 sm:mb-10 text-xs sm:text-sm text-gray-700 ${
              isMobile ? 'px-4' : ''
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0" />
                <span className="whitespace-nowrap">✓ Money-Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0" />
                <span className="whitespace-nowrap">✓ Instant Access</span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Target className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0" />
                <span className="whitespace-nowrap">✓ Updated 2025 Content</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6 sm:mb-8 px-4 sm:px-0">
              <MobileButton 
                variant="primary"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
                onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}
                aria-label="Start your free 7-day trial for NCLEX exam preparation"
              >
                Start Free 7-Day Trial <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </MobileButton>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-4 border-gray-300 hover:bg-gray-50"
                onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="View success stories from other students"
              >
                See Success Stories
              </Button>
            </div>
            
            <p className="text-sm text-gray-700">
              💳 No Credit Card Required • Cancel Anytime • Join 50,000+ Students
            </p>
            
            {/* Hero Image */}
            {!isMobile && (
              <div className="mt-12 relative">
                <img
                  src={nurseHeroSvg}
                  alt="Professional nurse illustration with medical equipment, study materials, and achievement indicators"
                  className="relative rounded-xl shadow-2xl w-full h-auto max-w-3xl mx-auto"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Social Proof Testimonials - Lazy loaded for performance */}
      <LazySection 
        className="py-16 bg-gray-50"
        rootMargin={isMobile ? "50px" : "200px"}
        fallback={<div className="py-16 bg-gray-50"><div className="h-64 bg-gray-100 animate-pulse rounded-lg mx-4"></div></div>}
      >
        <section id="testimonials">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Join 50,000+ Nursing Students Who Passed</h2>
              <p className="text-lg text-gray-700">Real success stories from students just like you</p>
            </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "I failed NCLEX twice before finding this platform. The practice questions were exactly like the real exam. Passed on my third try with 75 questions!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-semibold">SM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sarah M.</p>
                    <p className="text-sm text-gray-600">RN, Texas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "The detailed explanations helped me understand WHY each answer was correct. I went from scoring 60% to 85% on practice tests. Passed NCLEX in 85 questions!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-semibold">MR</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Maria R.</p>
                    <p className="text-sm text-gray-600">RN, California</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Worth every penny! The study plans kept me organized and the practice tests built my confidence. Passed NCLEX on first try after 4 weeks of studying."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-semibold">JL</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Jessica L.</p>
                    <p className="text-sm text-gray-600">RN, Florida</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">95.8%</div>
              <div className="text-gray-600 font-medium">First-Time Pass Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">50,000+</div>
              <div className="text-gray-600 font-medium">Students Helped</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">15,000+</div>
              <div className="text-gray-600 font-medium">Practice Questions</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">4.9★</div>
              <div className="text-gray-600 font-medium">Student Rating</div>
            </div>
          </div>
          </div>
        </section>
      </LazySection>

      {/* Benefits Section - Lazy loaded for performance */}
      <LazySection 
        className="py-20 bg-white"
        rootMargin={isMobile ? "25px" : "150px"}
        fallback={<div className="py-20 bg-white"><div className="h-96 bg-gray-50 animate-pulse rounded-lg mx-4"></div></div>}
      >
        <section id="features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Pass NCLEX</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The only platform that guarantees your success with proven study methods
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit Cards */}
            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardHeader>
                <Target className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-xl text-gray-900">15,000+ Exam-Like Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Practice with questions that mirror the real NCLEX exam format, difficulty, and content areas.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />All NCLEX categories covered</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Updated for 2025 test plan</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Detailed explanations included</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardHeader>
                <Trophy className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-xl text-gray-900">AI-Powered Study Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get personalized study schedules that adapt to your learning pace and weak areas.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Personalized to your schedule</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Focus on weak areas</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Track daily progress</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardHeader>
                <Users className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-xl text-gray-900">Expert-Written Content</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Learn from nurse educators and NCLEX experts who know exactly what it takes to pass.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Created by RN educators</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Clinically accurate content</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-600 mr-2" />Regular content updates</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>
      </LazySection>

      {/* Urgency CTA Section */}
      <section className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Don't Risk Failing Your NCLEX Again</h2>
            <p className="text-xl mb-8 opacity-90">
              Join the 50,000+ nursing students who chose the proven path to success. Start your 7-day free trial today and get instant access to everything you need to pass.
            </p>
            
            <div className="bg-white/10 rounded-lg p-6 mb-8 inline-block">
              <p className="text-lg font-semibold mb-2">⏰ Limited Time: 7-Day Free Trial</p>
              <p className="text-sm opacity-90">No credit card required • Cancel anytime • Full access to all features</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-4 shadow-lg font-semibold"
                onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}
              >
                Start Free Trial Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white/10 text-lg px-8 py-4"
                onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Read Success Stories
              </Button>
            </div>
            
            <p className="text-sm opacity-75">
              🔒 Secure Checkout • 📱 Instant Access • 💯 Money-Back Guarantee
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">+</span>
              </div>
              <span className="text-lg font-bold">PrepForNursingExams</span>
            </div>
            
            <div className="mb-8">
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4 mb-4"
                onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}
              >
                Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-sm text-gray-400">Join 50,000+ students who passed their NCLEX</p>
            </div>
            
            <div className="border-t border-gray-700 pt-6">
              <p className="text-gray-400 mb-2">
                📧 support@prepfornursingexams.com
              </p>
              <p className="text-sm text-gray-500">
                © 2025 PrepForNursingExams. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </MobileOptimized>
  );
}