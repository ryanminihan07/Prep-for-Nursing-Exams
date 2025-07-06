import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Clock, 
  Target, 
  CheckCircle, 
  Star,
  Users,
  TrendingUp,
  Award,
  FileText,
  BarChart3,
  Stethoscope,
  Heart,
  Activity,
  Pill,
  ShieldCheck,
  AlertCircle
} from "lucide-react";

export default function NgnNclexRn() {
  const features = [
    {
      icon: Brain,
      title: "Next Generation Questions",
      description: "Master the new NGN question formats including matrix, cloze, and drag-and-drop"
    },
    {
      icon: Activity,
      title: "Clinical Judgment Model",
      description: "Practice with NCSBN's Clinical Judgment Measurement Model"
    },
    {
      icon: BarChart3,
      title: "CAT Simulation",
      description: "Experience realistic Computer Adaptive Testing just like the real NCLEX"
    },
    {
      icon: Target,
      title: "Targeted Remediation",
      description: "Personalized study plans based on your performance"
    },
    {
      icon: FileText,
      title: "Comprehensive Rationales",
      description: "Detailed explanations for every question with nursing interventions"
    },
    {
      icon: Award,
      title: "Pass Guarantee",
      description: "98% of our students pass NCLEX on their first attempt"
    }
  ];

  const contentAreas = [
    {
      icon: Heart,
      title: "Safe & Effective Care",
      description: "Management of care, safety and infection control",
      percentage: "26-38%",
      color: "bg-red-600"
    },
    {
      icon: Stethoscope,
      title: "Health Promotion",
      description: "Prevention and early detection of disease",
      percentage: "6-12%",
      color: "bg-green-600"
    },
    {
      icon: Pill,
      title: "Pharmacological Therapies",
      description: "Medication administration and management",
      percentage: "12-18%",
      color: "bg-blue-600"
    },
    {
      icon: ShieldCheck,
      title: "Physiological Integrity",
      description: "Basic care, comfort, and physiological adaptation",
      percentage: "38-62%",
      color: "bg-purple-600"
    }
  ];

  const testimonials = [
    {
      name: "Ashley Martinez",
      program: "BSN Graduate",
      attempts: "Passed in 75 questions",
      content: "The NGN practice questions were identical to what I saw on the actual NCLEX. I felt completely prepared!",
      verified: true
    },
    {
      name: "David Kim",
      program: "ADN Graduate",
      attempts: "Passed in 85 questions",
      content: "NEC's adaptive testing really helped me get comfortable with the CAT format. Worth every penny!",
      verified: true
    },
    {
      name: "Samantha Jones",
      program: "Accelerated BSN",
      attempts: "Passed in 75 questions",
      content: "The clinical judgment scenarios were spot-on. I went from failing practice tests to passing NCLEX confidently.",
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section - Naxlex Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <Badge className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 border-blue-400 px-4 py-2 text-sm font-medium">
                <Target className="h-4 w-4" />
                NGN NCLEX-RN PREPARATION
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="text-white">Master the </span>
                <span className="text-yellow-400">Next Generation</span>
                <br />
                <span className="text-yellow-400">NCLEX-RN</span>
                <span className="text-white"> Exam</span>
              </h1>
              
              <p className="text-xl text-gray-300">
                Comprehensive NCLEX preparation with NGN questions and Clinical Judgment Model
              </p>

              {/* Content Area Buttons */}
              <div className="grid grid-cols-2 gap-4">
                {contentAreas.map((area, index) => (
                  <Button 
                    key={index}
                    className={`${area.color} hover:opacity-90 text-white font-medium py-4 px-3 text-sm rounded-lg transition-all transform hover:scale-105 shadow-lg flex flex-col items-center justify-center h-auto`}
                  >
                    <area.icon className="h-6 w-6 mb-2" />
                    <span className="text-center">{area.title}</span>
                    <span className="text-xs opacity-90 mt-1">{area.percentage}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Right Content - Success Stats */}
            <div className="lg:pl-12">
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose NEC for NCLEX?</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">98% Pass Rate</h4>
                      <p className="text-gray-400 text-sm">Highest in the industry for first-time test takers</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">5,000+ NGN Questions</h4>
                      <p className="text-gray-400 text-sm">Largest database of Next Generation questions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">50,000+ RNs Prepared</h4>
                      <p className="text-gray-400 text-sm">Join thousands of successful nurses</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Clinical Judgment Ready</h4>
                      <p className="text-gray-400 text-sm">Full NCSBN Clinical Judgment Model integration</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link href="/register?exam=nclex">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-6 text-lg">
                      Start Your NCLEX Prep Today
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to Pass NCLEX-RN
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Complete preparation with Next Generation questions and adaptive testing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-700 p-6 rounded-xl hover:bg-slate-600 transition-colors">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NGN Question Types */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Master All NGN Question Types
            </h2>
            <p className="text-xl text-gray-400">
              Practice with every Next Generation NCLEX question format
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Matrix/Grid Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Select multiple answers in a table format to show relationships between concepts</p>
                <Badge className="bg-blue-600 text-white">500+ Questions</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Cloze (Drop-Down)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Complete sentences by selecting the correct option from drop-down menus</p>
                <Badge className="bg-blue-600 text-white">400+ Questions</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Drag-and-Drop</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Arrange items in the correct order or move them to appropriate categories</p>
                <Badge className="bg-blue-600 text-white">300+ Questions</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Highlight Text</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Identify relevant information by highlighting text in case studies</p>
                <Badge className="bg-blue-600 text-white">250+ Questions</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Extended Multiple Response</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Select all that apply with partial credit scoring</p>
                <Badge className="bg-blue-600 text-white">600+ Questions</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Bow-tie Items</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Analyze cause-and-effect relationships in clinical scenarios</p>
                <Badge className="bg-blue-600 text-white">200+ Questions</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Success Stories from NCLEX Test Takers
            </h2>
            <p className="text-xl text-gray-400">
              Join thousands of nurses who passed with NEC
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-700 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <Badge className="ml-auto bg-blue-600 text-white">Verified</Badge>
                  )}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.program}</p>
                  </div>
                  <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                    {testimonial.attempts}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start Your NCLEX Prep Today
            </h2>
            <p className="text-xl text-gray-400">
              Full access to 5,000+ NGN questions with complete rationales
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-white">1 Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">$39</span>
                </div>
                <Link href="/register?exam=nclex&package=1-month">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Get 1 Month
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-yellow-400 text-center relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-slate-900">
                POPULAR
              </Badge>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-white">3 Months</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">$79</span>
                </div>
                <Link href="/register?exam=nclex&package=3-month">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Get 3 Months
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-white">6 Months</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">$129</span>
                </div>
                <Link href="/register?exam=nclex&package=6-month">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Get 6 Months
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Pass Your NCLEX-RN?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 50,000+ nurses who successfully passed with our program
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?exam=nclex">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Start Free Trial
                <Brain className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/packages">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                View All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}