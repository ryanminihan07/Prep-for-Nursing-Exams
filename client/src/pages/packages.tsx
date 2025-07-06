import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, X, Star, Clock, Users, BookOpen, Award, TrendingUp, Zap, Crown } from "lucide-react";

export default function Packages() {
  const packages = [
    {
      id: "1-month",
      title: "1 Month Access",
      duration: "30 Days",
      description: "Perfect for focused exam preparation",
      price: 39,
      originalPrice: 59,
      popular: false,
      features: [
        "Full access to all TEAS, HESI & NCLEX questions",
        "5,000+ practice questions with rationales",
        "Unlimited practice tests",
        "Performance analytics & progress tracking",
        "Mobile app access",
        "Email support"
      ],
      color: "bg-teal-600",
      buttonText: "Get 1 Month of Access"
    },
    {
      id: "3-month",
      title: "3 Months Access",
      duration: "90 Days",
      description: "Most popular choice for comprehensive preparation",
      price: 79,
      originalPrice: 129,
      popular: true,
      features: [
        "Everything in 1 Month plan",
        "Extended 90-day access",
        "Priority email support",
        "Study schedule planner",
        "Downloadable study guides",
        "Weekly progress reports",
        "Access to new question updates"
      ],
      color: "bg-blue-600",
      buttonText: "Get 3 Months of Access"
    },
    {
      id: "6-month",
      title: "6 Months Access",
      duration: "180 Days",
      description: "Best value for nursing program students",
      price: 129,
      originalPrice: 249,
      popular: false,
      features: [
        "Everything in 3 Month plan",
        "Extended 180-day access",
        "24/7 priority support",
        "1-on-1 study planning session",
        "Early access to new features",
        "Exclusive webinars & workshops",
        "Success guarantee",
        "Free access extensions for retakes"
      ],
      color: "bg-purple-600",
      buttonText: "Get 6 Months of Access"
    }
  ];

  const examFeatures = [
    { exam: "TEAS 7", questions: "2,300+", topics: "Math, Reading, Science, English" },
    { exam: "HESI A2", questions: "2,500+", topics: "All 9 subjects including A&P" },
    { exam: "NCLEX-RN", questions: "3,000+", topics: "NGN questions & Clinical Judgment" }
  ];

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
              One subscription gives you access to all TEAS, HESI, and NCLEX content. 
              No hidden fees, no separate courses.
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

      {/* Package Cards */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card key={pkg.id} className={`bg-slate-700 border-slate-600 relative ${pkg.popular ? 'ring-2 ring-yellow-400' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-yellow-400 text-slate-900 px-4 py-1">
                      <Zap className="h-3 w-3 mr-1" />
                      MOST POPULAR
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-2 pt-8">
                  <CardTitle className="text-2xl text-white">{pkg.title}</CardTitle>
                  <CardDescription className="text-gray-400 mt-2">
                    <Badge variant="outline" className="text-teal-400 border-teal-400">
                      {pkg.duration}
                    </Badge>
                  </CardDescription>
                  <p className="text-gray-300 mt-2">{pkg.description}</p>
                </CardHeader>
                
                <CardContent className="text-center">
                  <div className="mt-4 mb-6">
                    <span className="text-5xl font-bold text-white">${pkg.price}</span>
                    <span className="text-gray-500 line-through ml-2">${pkg.originalPrice}</span>
                    <p className="text-sm text-gray-400 mt-2">One-time payment</p>
                  </div>
                  
                  <div className="space-y-3 text-left">
                    {pkg.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Link href={`/register?package=${pkg.id}`} className="w-full">
                    <Button className={`w-full ${pkg.color} hover:opacity-90 text-white font-medium py-6`}>
                      {pkg.buttonText}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              All Plans Include Full Access To
            </h2>
            <p className="text-xl text-gray-400">
              Every subscription gives you complete access to all exam prep materials
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {examFeatures.map((exam, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center">
                    <Crown className="h-5 w-5 text-yellow-400 mr-2" />
                    {exam.exam}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-2xl font-bold text-teal-400">{exam.questions}</p>
                      <p className="text-sm text-gray-400">Practice Questions</p>
                    </div>
                    <div>
                      <p className="text-gray-300">{exam.topics}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Students Choose NEC
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Comprehensive Content</h3>
              <p className="text-gray-400">7,800+ questions covering all major nursing entrance exams</p>
            </div>
            
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Track Your Progress</h3>
              <p className="text-gray-400">Detailed analytics show your strengths and areas to improve</p>
            </div>
            
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Study Anytime</h3>
              <p className="text-gray-400">Access on all devices - computer, tablet, and mobile</p>
            </div>
            
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Proven Results</h3>
              <p className="text-gray-400">95% pass rate with average score improvement of 20 points</p>
            </div>
            
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Expert Support</h3>
              <p className="text-gray-400">Get help from nursing educators when you need it</p>
            </div>
            
            <div className="bg-slate-700 p-6 rounded-xl">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Updated Content</h3>
              <p className="text-gray-400">Questions updated regularly to match current exam formats</p>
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
                  Yes! Every subscription includes full access to TEAS, HESI A2, and NCLEX-RN content. There are no separate courses or additional fees.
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
                  All plans include email support. Our 3-month and 6-month plans offer priority support, and the 6-month plan includes a 1-on-1 study planning session.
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
            Join over 50,000 students who achieved their dreams with NEC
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