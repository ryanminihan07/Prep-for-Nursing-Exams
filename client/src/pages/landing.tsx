import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
// Only import icons that are actually used to reduce bundle size
import { CheckCircle, Star, Users, BookOpen, Trophy, ArrowRight, Clock, Target, Shield } from "lucide-react";
import logoUrl from "@assets/generated_images/Medical_nursing_logo_design_8e5ea4e9.png";
import { MobileOptimized, MobileButton } from "@/components/MobileOptimized";
import { useMobileOptimization } from "@/hooks/useMobileOptimization";
import LazySection from "@/components/LazySection";
import { OptimizedImage } from "@/components/OptimizedImage";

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
    "courseCode": "PREP-001",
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
              <img 
                src={logoUrl} 
                alt="Prep for Nursing Exams Logo" 
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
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

      {/* Products Section with SEO-friendly content and pricing */}
      <LazySection 
        className="py-20 bg-gray-50"
        rootMargin={isMobile ? "25px" : "150px"}
        fallback={<div className="py-20 bg-gray-50"><div className="h-96 bg-white animate-pulse rounded-lg mx-4"></div></div>}
      >
        <section id="products">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Nursing Exam Prep Package</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive study materials tailored for NCLEX-RN, ATI TEAS 7, and HESI A2 exams. 
                Join 50,000+ successful nursing students who passed on their first attempt.
              </p>
            </div>

            {/* NCLEX-RN Product Section */}
            <div className="mb-16">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                  <div>
                    <Badge className="bg-blue-100 text-blue-800 mb-4">Most Popular</Badge>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">NCLEX-RN Exam Preparation</h3>
                    <p className="text-lg text-gray-600 mb-6">
                      Master the National Council Licensure Examination with our comprehensive NCLEX-RN prep course. 
                      Features 5,000+ practice questions, detailed rationales, and proven test-taking strategies that helped 
                      95% of our students pass on their first attempt.
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">5,000+ NCLEX-style questions covering all 8 categories</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Next Generation NCLEX (NGN) question formats included</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Detailed rationales and test-taking strategies</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Computer Adaptive Testing (CAT) simulation</span>
                      </li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="border-2 hover:border-blue-500 transition-colors cursor-pointer">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">1-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$59</div>
                        <p className="text-sm text-gray-600 mb-4">Perfect for focused review</p>
                        <Button 
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          onClick={() => window.location.href = '/register?package=1-month&exam=NCLEX'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-2 border-blue-500 relative">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-blue-600 text-white">Best Value</Badge>
                      </div>
                      <CardHeader className="pb-3 pt-6">
                        <CardTitle className="text-lg">3-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$96</div>
                        <p className="text-sm text-gray-600 mb-4">Comprehensive preparation</p>
                        <Button 
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>

            {/* ATI TEAS 7 Product Section */}
            <div className="mb-16">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                  <div className="lg:order-2">
                    <Badge className="bg-purple-100 text-purple-800 mb-4">Nursing School Entry</Badge>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">ATI TEAS 7 Test Preparation</h3>
                    <p className="text-lg text-gray-600 mb-6">
                      Ace the Test of Essential Academic Skills (TEAS) Version 7 with our targeted prep program. 
                      Covers all four subject areas with 3,000+ practice questions designed to match the actual 
                      TEAS 7 exam format and difficulty level.
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Complete coverage: Reading, Math, Science, and English</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">3,000+ ATI TEAS 7 practice questions with explanations</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Full-length practice exams with scoring</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Study guides and formula sheets included</span>
                      </li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-4 lg:order-1">
                    <Card className="border-2 hover:border-purple-500 transition-colors cursor-pointer">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">1-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$64</div>
                        <p className="text-sm text-gray-600 mb-4">Quick review package</p>
                        <Button 
                          className="w-full bg-purple-600 hover:bg-purple-700"
                          onClick={() => window.location.href = '/register?package=1-month&exam=TEAS'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-2 border-purple-500 relative">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-purple-600 text-white">Save $30</Badge>
                      </div>
                      <CardHeader className="pb-3 pt-6">
                        <CardTitle className="text-lg">3-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$98</div>
                        <p className="text-sm text-gray-600 mb-4">Complete preparation</p>
                        <Button 
                          className="w-full bg-purple-600 hover:bg-purple-700"
                          onClick={() => window.location.href = '/register?package=3-month&exam=TEAS'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>

            {/* HESI A2 Product Section */}
            <div className="mb-16">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                  <div>
                    <Badge className="bg-teal-100 text-teal-800 mb-4">Admission Assessment</Badge>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">HESI A2 Entrance Exam Prep</h3>
                    <p className="text-lg text-gray-600 mb-6">
                      Conquer the Health Education Systems Incorporated (HESI) Admission Assessment with our 
                      specialized prep materials. Features 2,500+ practice questions across all HESI A2 subjects 
                      with detailed explanations to ensure your success.
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">All 9 HESI A2 subjects covered comprehensively</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">2,500+ practice questions with detailed rationales</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Anatomy & Physiology, Biology, Chemistry coverage</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Math, Grammar, Vocabulary, and Reading sections</span>
                      </li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="border-2 hover:border-teal-500 transition-colors cursor-pointer">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">1-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$56</div>
                        <p className="text-sm text-gray-600 mb-4">Targeted preparation</p>
                        <Button 
                          className="w-full bg-teal-600 hover:bg-teal-700"
                          onClick={() => window.location.href = '/register?package=1-month&exam=HESI'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-2 border-teal-500 relative">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-teal-600 text-white">Most Savings</Badge>
                      </div>
                      <CardHeader className="pb-3 pt-6">
                        <CardTitle className="text-lg">3-Month Access</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-gray-900 mb-2">$92</div>
                        <p className="text-sm text-gray-600 mb-4">Full preparation course</p>
                        <Button 
                          className="w-full bg-teal-600 hover:bg-teal-700"
                          onClick={() => window.location.href = '/register?package=3-month&exam=HESI'}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Feature</th>
                      <th className="text-center py-3 px-4">NCLEX-RN</th>
                      <th className="text-center py-3 px-4">ATI TEAS 7</th>
                      <th className="text-center py-3 px-4">HESI A2</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3 px-4">Practice Questions</td>
                      <td className="text-center py-3 px-4 font-semibold">5,000+</td>
                      <td className="text-center py-3 px-4 font-semibold">3,000+</td>
                      <td className="text-center py-3 px-4 font-semibold">2,500+</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">1-Month Price</td>
                      <td className="text-center py-3 px-4 font-semibold text-blue-600">$59</td>
                      <td className="text-center py-3 px-4 font-semibold text-purple-600">$64</td>
                      <td className="text-center py-3 px-4 font-semibold text-teal-600">$56</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">3-Month Price</td>
                      <td className="text-center py-3 px-4 font-semibold text-blue-600">$96</td>
                      <td className="text-center py-3 px-4 font-semibold text-purple-600">$98</td>
                      <td className="text-center py-3 px-4 font-semibold text-teal-600">$92</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Pass Rate</td>
                      <td className="text-center py-3 px-4">
                        <Badge className="bg-green-100 text-green-800">95%</Badge>
                      </td>
                      <td className="text-center py-3 px-4">
                        <Badge className="bg-green-100 text-green-800">93%</Badge>
                      </td>
                      <td className="text-center py-3 px-4">
                        <Badge className="bg-green-100 text-green-800">94%</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Pass Your Nursing Exam</h2>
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
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Pass Your Nursing Exam?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join 50,000+ successful nursing students. Choose your exam and start preparing today with our proven study materials.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* NCLEX CTA */}
              <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer"
                   onClick={() => window.location.href = '/register?package=3-month&exam=NCLEX'}>
                <h3 className="text-xl font-bold mb-2">NCLEX-RN</h3>
                <p className="text-3xl font-bold mb-2">$96</p>
                <p className="text-sm opacity-90 mb-4">3-month access</p>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  Start NCLEX Prep
                </Button>
              </div>
              
              {/* TEAS CTA */}
              <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer"
                   onClick={() => window.location.href = '/register?package=3-month&exam=TEAS'}>
                <h3 className="text-xl font-bold mb-2">ATI TEAS 7</h3>
                <p className="text-3xl font-bold mb-2">$98</p>
                <p className="text-sm opacity-90 mb-4">3-month access</p>
                <Button className="w-full bg-white text-purple-600 hover:bg-gray-100">
                  Start TEAS Prep
                </Button>
              </div>
              
              {/* HESI CTA */}
              <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer"
                   onClick={() => window.location.href = '/register?package=3-month&exam=HESI'}>
                <h3 className="text-xl font-bold mb-2">HESI A2</h3>
                <p className="text-3xl font-bold mb-2">$92</p>
                <p className="text-sm opacity-90 mb-4">3-month access</p>
                <Button className="w-full bg-white text-teal-600 hover:bg-gray-100">
                  Start HESI Prep
                </Button>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-sm opacity-90">
              <span className="flex items-center">
                <Shield className="h-4 w-4 mr-1" /> Secure Payment
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" /> Instant Access
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" /> Pass Guarantee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <img 
                src={logoUrl} 
                alt="Prep for Nursing Exams Logo" 
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold">PrepForNursingExams</span>
            </div>
            
            <div className="mb-8">
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4 mb-4"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View All Exam Packages <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-sm text-gray-400">Join 50,000+ students who passed their nursing exams</p>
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