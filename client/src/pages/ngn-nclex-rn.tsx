import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  Target, 
  CheckCircle, 
  Star,
  Users,
  TrendingUp,
  Award,
  Brain,
  FileText,
  BarChart3,
  Shield,
  ChevronRight,
  Play,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  LineChart,
  Zap
} from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";

export default function NgnNclexRn() {
  const features = [
    {
      title: "Q-Bank + CAT",
      description: "They mirror the precise experience you'll face on the NCLEX-RN.",
      icon: BookOpen
    },
    {
      title: "Readiness Assessments",
      description: "They allow you to methodically monitor your improvement.",
      icon: BarChart3
    },
    {
      title: "Guaranteed Pass",
      description: "Guaranteed to get 50% of our questions on your NCLEX-RN exam.",
      icon: Shield
    }
  ];

  const highlights = [
    {
      title: "Similar Questions",
      description: "Most similar questions to actual NCLEX-RN exam.",
      icon: Target
    },
    {
      title: "Q-banks",
      description: "Over 2500 questions, +1k ngn questions.",
      icon: FileText
    },
    {
      title: "Similar Exam Interface",
      description: "Exam interface and content designed to mimic real exam.",
      icon: Brain
    }
  ];

  const plans = [
    {
      name: "1 Month Access",
      description: "Perfect for focused NCLEX-RN exam preparation",
      price: `$${PRODUCT_PRICING.NCLEX['1-month'].price / 100}`,
      originalPrice: "$89",
      duration: "30 days",
      recommended: false
    },
    {
      name: "3 Months Access",
      description: "Most popular choice for comprehensive prep",
      price: `$${PRODUCT_PRICING.NCLEX['3-month'].price / 100}`,
      originalPrice: "$149",
      duration: "90 days",
      recommended: true
    },
    {
      name: "6 Months Access",
      description: "Best value for nursing program students",
      price: "$149",
      originalPrice: "$249",
      duration: "180 days",
      recommended: false
    }
  ];

  const planFeatures = [
    "Most similar questions to actual NCLEX-RN exam.",
    "Cheat sheet for every question.",
    "Peer performance comparison.",
    "+2500 questions, +1k ngn questions.",
    "Multiple Assessments Tests.",
    "Multiple NCLEX-RN CAT Mock Tests.",
    "Exam interface that mimics real exam.",
    "Accurate Pass Prediction."
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Qbank just like NCLEX-RN®
            </h1>
            <h2 className="text-2xl text-gray-600 mb-8">
              The most similar questions to actual NCLEX exam.
            </h2>
            
            <div className="flex flex-col gap-2 mb-8 max-w-2xl mx-auto">
              <div className="flex items-center gap-2 text-gray-600">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>New questions added weekly. Start practicing now and ace your exam!</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>Free 14-day unlimited access on all resources.</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>Guaranteed pass on the NCLEX Exam.</span>
              </div>
            </div>

            <Link href="/register?exam=nclex">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6">
                Get a Free trial for 14 days! Try now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>


        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Or Get a plan that grows with you.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`bg-white ${plan.recommended ? 'border-green-600 relative shadow-lg' : 'border-gray-200'}`}>
                {plan.recommended && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white">
                    MOST POPULAR
                  </Badge>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl text-gray-900">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.originalPrice && (
                      <span className="text-gray-500 line-through ml-2">{plan.originalPrice}</span>
                    )}
                    <div className="text-gray-600 mt-2">{plan.duration}</div>
                  </div>
                  
                  <Link href={`/register?exam=nclex&package=${plan.duration.includes('30') ? '1-month' : plan.duration.includes('90') ? '3-month' : '6-month'}`}>
                    <Button className={`w-full ${plan.recommended ? 'bg-brand-blue hover:bg-blue-700' : 'bg-brand-coral hover:bg-brand-coral-alt'} text-white text-lg py-6 mb-6`}>
                      Get {plan.duration.includes('30') ? '1 Month' : plan.duration.includes('90') ? '3 Months' : '6 Months'} of Access
                    </Button>
                  </Link>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="space-y-3">
                      {planFeatures.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-4 w-4 text-brand-teal mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/register?exam=nclex">
              <Button variant="link" className="text-teal-400 hover:text-teal-300">
                Or Sign Up Here to Try Our Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Empower Your NCLEX-RN Prep Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-6 w-6 text-green-600" />
            <span className="text-green-600 font-semibold">Empower Your NCLEX-RN Prep Journey Today</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            The #1 NCLEX Prep Platform
          </h2>
          <p className="text-xl text-black mb-8">
            Master NCLEX-RN and achieve exam success with optimized preparation at every step of your journey with NEC.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-black">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Most similar questions to the actual NCLEX-RN exam</span>
            </div>
            <div className="flex items-center gap-2 text-black">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Comparison of peer performance</span>
            </div>
            <div className="flex items-center gap-2 text-black">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Precise pass predictions</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link href="/register?exam=nclex">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Sign Up Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-black border-black hover:bg-black hover:text-white">
              Or Explore Our Plans
            </Button>
          </div>
        </div>
      </section>

      {/* NCLEX-RN Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-lg text-green-600 mb-2">NCLEX-RN</h3>
            <h2 className="text-3xl font-bold text-black mb-4">
              Discover NEC NCLEX's exclusive features designed to enhance your learning journey!
            </h2>
            <p className="text-black">
              Refer friends to get more 15 days of free access!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="rounded-xl p-6 text-center" style={{ backgroundColor: '#F7EAEA' }}>
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">{feature.title}</h3>
                <p className="text-black">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Highlights Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg text-green-600 mb-2">Dashboard-rich Highlights</h3>
              <h2 className="text-3xl font-bold text-black mb-6">
                Study progress & key insights at a glance
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Ease of access</h4>
                  <p className="text-black">
                    Assess your exam preparedness tests easily from the dashboard.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">CATs insights</h4>
                  <p className="text-black">
                    The dashboard provides comprehensive CATs insights.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Detailed Performance</h4>
                  <p className="text-black">
                    Stay on track with detailed performance tracking.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=nclex">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Studying Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">Study Progress</h4>
                    <Badge className="bg-green-600 text-white">On Track</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-3 rounded">
                      <div className="text-2xl font-bold text-green-600">842</div>
                      <div className="text-sm text-gray-600">Questions Answered</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded">
                      <div className="text-2xl font-bold text-blue-600">78%</div>
                      <div className="text-sm text-gray-600">Pass Probability</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Pharmacology</span>
                      <span className="text-green-600">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Med-Surg</span>
                      <span className="text-yellow-600">68%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{width: '68%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Questions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Question 15 of 25</span>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-600" />
                      <span className="text-sm text-gray-600">02:34</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                    <p className="text-black font-medium text-sm">
                      A nurse is caring for a client with acute myocardial infarction. Which intervention should be prioritized?
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                      <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs">A</span>
                      </div>
                      <span className="text-sm text-black">Administer oxygen therapy</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded bg-green-100 border border-green-300">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">B</span>
                      </div>
                      <span className="text-sm text-black">Monitor cardiac rhythm</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                      <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs">C</span>
                      </div>
                      <span className="text-sm text-black">Check vital signs</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-green-600 mb-2">Our Questions simulate real NCLEX-RN®</h3>
              <h2 className="text-3xl font-bold text-black mb-6">
                Practice with the most relevant and effective questions
              </h2>
              
              <div className="space-y-6">
                {highlights.map((highlight, index) => (
                  <div key={index}>
                    <h4 className="text-xl font-semibold text-black mb-2">{highlight.title}</h4>
                    <p className="text-black">{highlight.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/register?exam=nclex">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Studying Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cheat Sheets Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg text-green-600 mb-2">we go beyond traditional test prep</h3>
              <h2 className="text-3xl font-bold text-black mb-6">
                We provide comprehensive cheat sheets for every question
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Understand the Rationale</h4>
                  <p className="text-black">
                    Each answer is broken down, so you know why it's correct or incorrect.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Master Key Concepts</h4>
                  <p className="text-black">
                    Summarize essential nursing principles relevant to the question.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Learn Faster</h4>
                  <p className="text-black">
                    Clear, focused explanations make it easier to retain critical information.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=nclex">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Studying Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-3">
                  <div className="bg-green-100 p-4 rounded">
                    <h5 className="text-black font-semibold mb-2">Cheat Sheet Example</h5>
                    <p className="text-black text-sm">Quick reference guide for pharmacology calculations...</p>
                  </div>
                  <div className="bg-green-100 p-4 rounded">
                    <h5 className="text-black font-semibold mb-2">Key Concepts</h5>
                    <p className="text-black text-sm">Essential nursing principles and formulas...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Tracking Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">Performance Summary</h4>
                    <Badge className="bg-green-600 text-white">Strong</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">78%</div>
                      <div className="text-xs text-gray-600">Pass Likelihood</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">1,842</div>
                      <div className="text-xs text-gray-600">Total Questions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">67th</div>
                      <div className="text-xs text-gray-600">Percentile</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Strongest: Pharmacology</span>
                        <span className="text-green-600">92%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-green-600 h-1.5 rounded-full" style={{width: '92%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Focus Area: Pediatrics</span>
                        <span className="text-red-600">58%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-red-500 h-1.5 rounded-full" style={{width: '58%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-green-600 mb-2">Performance Tracking and Test Analysis</h3>
              <h2 className="text-3xl font-bold text-black mb-6">
                Estimate your likelihood of passing the NCLEX-RN® before you take the exam
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Precise Pass Predictions</h4>
                  <p className="text-black">
                    Obtain precise pass predictions using our data analysis.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Performance Comparison</h4>
                  <p className="text-black">
                    See peer performance comparison.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-black mb-2">Monitor Your Strengths</h4>
                  <p className="text-black">
                    Monitor your strengths and pinpoint areas of weakness.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=nclex">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Studying Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Explanations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-lg text-green-600 mb-2">Master NCLEX with Confidence</h3>
            <h2 className="text-3xl font-bold text-black mb-4">
              Detailed Video Explanations for Every NCLEX Question
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-gray-200" style={{ backgroundColor: '#F7EAEA' }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">Step-by-Step Guidance</h3>
                <p className="text-black">
                  Each question comes with a clear, concise video explanation from experienced tutors, ensuring you understand every concept thoroughly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gray-200" style={{ backgroundColor: '#F7EAEA' }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">Visual Learning Advantage</h3>
                <p className="text-black">
                  Our video explanations enhance retention by breaking down complex topics into easy-to-understand visuals and step-by-step solutions.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/register?exam=nclex">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Start Studying Now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}