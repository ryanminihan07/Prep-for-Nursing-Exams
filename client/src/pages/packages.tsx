import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, X, Star, Clock, Users, BookOpen, Award, TrendingUp, Zap, Crown } from "lucide-react";

import { PRODUCT_PRICING, PRODUCT_NAMES, PRODUCT_DESCRIPTIONS } from "@shared/pricing";

export default function Packages() {
  const products = [
    {
      id: "HESI",
      name: PRODUCT_NAMES.HESI,
      description: PRODUCT_DESCRIPTIONS.HESI,
      color: "bg-blue-600",
      features: [
        "2,500+ HESI A2 practice questions",
        "All 9 subjects including A&P",
        "Detailed explanations",
        "Performance analytics",
        "Mobile access",
        "Email support"
      ],
      packages: [
        {
          id: "1-month",
          title: "1 Month Access",
          duration: "30 Days",
          price: PRODUCT_PRICING.HESI["1-month"].price / 100,
          popular: false
        },
        {
          id: "3-month", 
          title: "3 Months Access",
          duration: "90 Days",
          price: PRODUCT_PRICING.HESI["3-month"].price / 100,
          popular: true
        }
      ]
    },
    {
      id: "TEAS",
      name: PRODUCT_NAMES.TEAS,
      description: PRODUCT_DESCRIPTIONS.TEAS,
      color: "bg-green-600",
      features: [
        "2,300+ TEAS 7 practice questions",
        "Math, Reading, Science, English",
        "Realistic exam simulations",
        "Performance tracking",
        "Mobile access",
        "Email support"
      ],
      packages: [
        {
          id: "1-month",
          title: "1 Month Access", 
          duration: "30 Days",
          price: PRODUCT_PRICING.TEAS["1-month"].price / 100,
          popular: false
        },
        {
          id: "3-month",
          title: "3 Months Access",
          duration: "90 Days", 
          price: PRODUCT_PRICING.TEAS["3-month"].price / 100,
          popular: true
        }
      ]
    },
    {
      id: "NCLEX",
      name: PRODUCT_NAMES.NCLEX,
      description: PRODUCT_DESCRIPTIONS.NCLEX,
      color: "bg-purple-600",
      features: [
        "3,000+ NCLEX-RN practice questions",
        "NGN questions & Clinical Judgment",
        "Comprehensive rationales",
        "Progress analytics",
        "Mobile access",
        "Email support"
      ],
      packages: [
        {
          id: "1-month",
          title: "1 Month Access",
          duration: "30 Days",
          price: PRODUCT_PRICING.NCLEX["1-month"].price / 100,
          popular: false
        },
        {
          id: "3-month",
          title: "3 Months Access",
          duration: "90 Days",
          price: PRODUCT_PRICING.NCLEX["3-month"].price / 100,
          popular: true
        }
      ]
    }
  ];

  const handlePurchase = async (productId: string, packageId: string) => {
    try {
      // Check if user is already authenticated
      const response = await fetch('/api/auth/me', {
        credentials: 'include'
      });
      
      const params = new URLSearchParams({
        product: productId,
        type: packageId // Change 'package' to 'type' to match MultiStepCheckout expectations
      });
      
      if (response.ok) {
        // User is authenticated, skip registration and go directly to checkout
        window.location.href = `/multi-step-checkout?${params.toString()}`;
      } else {
        // User not authenticated, redirect to login with checkout redirect
        window.location.href = `/login?${params.toString()}`;
      }
    } catch (error) {
      // If auth check fails, default to login page
      const params = new URLSearchParams({
        product: productId,
        type: packageId
      });
      window.location.href = `/login?${params.toString()}`;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900/20 to-slate-900 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <Badge className="inline-flex items-center gap-2 bg-teal-600/20 text-teal-400 border-teal-400 px-4 py-2">
              <Star className="h-4 w-4" />
              SIMPLE PRICING, POWERFUL RESULTS
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-white">Choose Your </span>
              <span className="text-yellow-400">Success Plan</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose your specific exam preparation. Each product provides focused, targeted practice materials.
              No hidden fees, purchase only what you need.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <div className="text-3xl font-bold text-yellow-400">95%</div>
                <p className="text-gray-400 mt-2">Pass Rate</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <div className="text-3xl font-bold text-teal-400">50,000+</div>
                <p className="text-gray-400 mt-2">Students Enrolled</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <div className="text-3xl font-bold text-purple-400">4.9/5</div>
                <p className="text-gray-400 mt-2">Student Rating</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Package Cards - Organized by Product */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {products.map((product, productIndex) => (
            <div key={product.id} className="mb-16 last:mb-0">
              {/* Product Header */}
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">{product.name}</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">{product.description}</p>
                <div className="mt-4">
                  <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm">
                    {product.features[0]} Available
                  </Badge>
                </div>
              </div>

              {/* Two Package Options */}
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* 1-Month Package */}
                <Card className="border-2 border-gray-200 hover:border-green-500 transition-all duration-200 shadow-lg">
                  <CardHeader className="text-center pb-4">
                    <div className="mb-3">
                      <Badge variant="outline" className="border-blue-400 text-blue-600 px-3 py-1">
                        1 MONTH ACCESS
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      Monthly Plan
                    </CardTitle>
                    <div className="text-5xl font-bold text-green-600 mb-2">
                      ${product.packages[0].price.toFixed(2)}
                    </div>
                    <p className="text-sm text-gray-500">
                      ${product.packages[0].price.toFixed(2)}/month • 30 days access
                    </p>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <ul className="space-y-3 text-sm text-gray-700 mb-8">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      onClick={() => handlePurchase(product.id, '1-month')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 text-lg rounded-lg transition-colors"
                    >
                      Start 1-Month Plan - ${product.packages[0].price.toFixed(2)}
                    </Button>
                  </CardContent>
                </Card>

                {/* 3-Month Package */}
                <Card className="border-2 border-green-500 hover:border-green-600 transition-all duration-200 shadow-lg relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                      <Zap className="h-3 w-3 mr-1" />
                      BEST VALUE - SAVE ${((product.packages[0].price * 3) - product.packages[1].price).toFixed(2)}
                    </Badge>
                  </div>
                  <CardHeader className="text-center pb-4 pt-8">
                    <div className="mb-3">
                      <Badge variant="outline" className="border-green-400 text-green-600 px-3 py-1">
                        3 MONTHS ACCESS
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      Quarterly Plan
                    </CardTitle>
                    <div className="text-5xl font-bold text-green-600 mb-2">
                      ${product.packages[1].price.toFixed(2)}
                    </div>
                    <p className="text-sm text-gray-500">
                      ${(product.packages[1].price / 3).toFixed(2)}/month • 90 days access
                    </p>
                    <div className="text-xs text-green-600 font-medium mt-2">
                      Save ${((product.packages[0].price * 3) - product.packages[1].price).toFixed(2)} vs monthly billing
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <ul className="space-y-3 text-sm text-gray-700 mb-8">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="font-medium text-green-700">Extended study time for better results</span>
                      </li>
                    </ul>
                    <Button 
                      onClick={() => handlePurchase(product.id, '3-month')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 text-lg rounded-lg transition-colors"
                    >
                      Start 3-Month Plan - ${product.packages[1].price.toFixed(2)}
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Separator between products */}
              {productIndex < products.length - 1 && (
                <div className="mt-16 border-t border-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Key Information */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Important: Product-Specific Access
            </h2>
            <p className="text-xl text-gray-600">
              Each product is completely separate. Purchase only the exam(s) you need to prepare for.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 flex items-center">
                    <Crown className="h-5 w-5 text-green-600 mr-2" />
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-2xl font-bold text-green-600">{product.features[0].split(' ')[0]}</p>
                      <p className="text-sm text-gray-500">Practice Questions</p>
                    </div>
                    <div>
                      <p className="text-gray-700">{product.description}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="text-sm text-green-700 font-medium">
                        ✓ Dedicated {product.name} content only
                      </p>
                      <p className="text-sm text-green-600">
                        ✓ No access to other exam materials
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Students Choose Prep for Nursing Exams
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Comprehensive Content</h3>
              <p className="text-gray-600">7,800+ questions covering all major nursing entrance exams</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Your Progress</h3>
              <p className="text-gray-600">Detailed analytics show your strengths and areas to improve</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Study Anytime</h3>
              <p className="text-gray-600">Access on all devices - computer, tablet, and mobile</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Proven Results</h3>
              <p className="text-gray-600">95% pass rate with average score improvement of 20 points</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">Get help from nursing educators when you need it</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Updated Content</h3>
              <p className="text-gray-600">Questions updated regularly to match current exam formats</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Do I get access to all exams with one subscription?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  No. Each product (HESI, TEAS, NCLEX) is sold separately. You only get access to the specific exam you purchase. This allows you to focus on your target exam without paying for unnecessary content.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Can I extend my subscription?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  Absolutely! You can renew your subscription at any time. We also offer discounted rates for renewals and free extensions if you need to retake an exam.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Is there a free trial?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  We offer a 3-day free trial with limited access to help you explore our platform. Full access unlocks all questions, tests, and features.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">What if I need help during my studies?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  All plans include email support. Our 3-month plans offer priority support and enhanced features.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-r from-teal-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Pass Your Nursing Exams?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join over 50,000 students who achieved their dreams with Prep for Nursing Exams
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
                <BookOpen className="mr-2 h-5 w-5" />
                Start Your Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-teal-600">
              View Sample Questions
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}