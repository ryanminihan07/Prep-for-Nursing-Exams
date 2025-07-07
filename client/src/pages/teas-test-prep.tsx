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
  Calculator,
  Book,
  Microscope,
  Languages,
  ChevronRight,
  CheckCircle2,
  Shield,
  Zap,
  Play,
  Sparkles,
  LineChart,
  ArrowRight,
  Heart,
  Stethoscope
} from "lucide-react";

export default function TeasTestPrep() {
  const subjects = [
    {
      title: "Mathematics",
      files: "10 practice tests",
      questions: "29 Questions",
      icon: Calculator,
      link: "/practice-topics"
    },
    {
      title: "Reading",
      files: "12 practice tests",
      questions: "600+ Questions",
      icon: Book,
      link: "/register?exam=teas-hesi"
    },
    {
      title: "Science",
      files: "15 practice tests",
      questions: "800+ Questions",
      icon: Microscope,
      link: "/register?exam=teas-hesi"
    },
    {
      title: "English & Language",
      files: "8 practice tests",
      questions: "400+ Questions",
      icon: Languages,
      link: "/register?exam=teas-hesi"
    }
  ];

  const features = [
    {
      title: "Q-Bank + Practice Tests",
      description: "Full-length TEAS 7 practice exams that mirror the real test experience",
      icon: Brain
    },
    {
      title: "Performance Tracking",
      description: "Monitor your progress with detailed analytics and insights",
      icon: BarChart3
    },
    {
      title: "Guaranteed Pass",
      description: "95% of our students pass the TEAS on their first attempt",
      icon: Shield
    }
  ];

  const faqs = [
    {
      question: "Is this course specifically for TEAS 7?",
      answer: "Yes! Our course is completely updated for the latest TEAS 7 exam format. We continuously update our questions based on student feedback to ensure they match the current exam."
    },
    {
      question: "How similar are your questions to the real TEAS exam?",
      answer: "Our questions are designed to be as close as possible to the actual TEAS exam. We work with recent test-takers and nursing educators to ensure our questions match the style, difficulty, and content of the real test."
    },
    {
      question: "Can I improve my score in just a few weeks?",
      answer: "Absolutely! Many of our students see significant score improvements in 2-4 weeks of focused study. Our targeted practice and detailed explanations help you quickly identify and improve weak areas."
    }
  ];

  const plans = [
    {
      name: "1 Month Access",
      price: "$39",
      duration: "30 days",
      popular: false
    },
    {
      name: "3 Months Access",
      price: "$79",
      duration: "90 days",
      popular: true
    },
    {
      name: "6 Months Access",
      price: "$129",
      duration: "180 days",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Pass Your TEAS 7 Test on the First Try
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join thousands of nursing students who've achieved their dream scores with our comprehensive TEAS prep course
            </p>
            
            <div className="flex flex-col items-center gap-4 mb-12">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="h-5 w-5 text-teal-500" />
                  <span>Full-length practice tests</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="h-5 w-5 text-teal-500" />
                  <span>2,000+ practice questions</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="h-5 w-5 text-teal-500" />
                  <span>95% pass rate</span>
                </div>
              </div>
            </div>

            <Link href="/register?exam=teas-hesi">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white text-lg px-8 py-6">
                Start Free 14-Day Trial
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Dashboard Screenshot */}
          <div className="mt-16 relative">
            <div className="bg-slate-800 rounded-xl shadow-2xl p-4 border border-slate-700">
              <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-16 w-16 text-teal-500 mx-auto mb-4" />
                  <p className="text-gray-400">TEAS 7 Performance Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Success is Guaranteed Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Your Success is Guaranteed
          </h2>
          <p className="text-xl text-teal-400 mb-8">
            (or get your money back)
          </p>
          <div className="space-y-6 text-gray-300">
            <p>
              We've helped over 50,000 nursing students pass their TEAS exam with confidence.
              Our proven system covers everything you need to know, nothing you don't.
            </p>
            <p>
              Stop wasting time with outdated study guides and generic practice tests.
              Get the targeted preparation you need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* TEAS 7 Features */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-lg text-teal-500 mb-2">TEAS 7 PREP</h3>
            <h2 className="text-3xl font-bold text-white mb-4">
              Everything You Need to Master the TEAS
            </h2>
            <p className="text-gray-400">
              Comprehensive preparation for all four TEAS subjects
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Choose Your Study Plan
            </h2>
            <p className="text-gray-400">
              One subscription includes TEAS, HESI, and NCLEX prep
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`bg-slate-700 ${plan.popular ? 'border-yellow-400 relative' : 'border-slate-600'}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-slate-900">
                    POPULAR
                  </Badge>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-lg text-white">{plan.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                  </div>
                  <Link href={`/register?exam=teas-hesi&package=${index === 0 ? '1-month' : index === 1 ? '3-month' : '6-month'}`}>
                    <Button className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-teal-600 hover:bg-teal-700'} text-white`}>
                      Get {plan.duration}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400">
              ✓ Full access to all subjects ✓ Unlimited practice tests ✓ 14-day money back guarantee
            </p>
          </div>
        </div>
      </section>

      {/* Subject Breakdown Section */}
      <section className="py-20 bg-slate-900" id="subjects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Master Every TEAS Subject
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {subjects.map((subject, index) => (
              <Link key={index} href={subject.link}>
                <Card className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <subject.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2">{subject.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span>{subject.files}</span>
                          <span>({subject.questions})</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Mathematics Practice Section */}
          <div id="mathematics" className="mt-16 bg-slate-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              ATI TEAS 7 Mathematics Practice Tests Available Now!
            </h3>
            <p className="text-gray-300 mb-6">
              We've just added comprehensive mathematics practice tests covering all TEAS math topics:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Numbers & Operations</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Algebra & Functions</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Geometry & Measurement</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Data Interpretation & Statistics</span>
              </div>
            </div>
            <Link href="/practice-topics">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                Start Mathematics Practice
                <Calculator className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-slate-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Dashboard Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Track Your Progress Every Step of the Way
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">See your strengths and weaknesses by subject area</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Track improvement over time with detailed analytics</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Get personalized study recommendations</span>
                </div>
              </div>
              <p className="mt-6 text-gray-400">
                Our advanced analytics help you focus your study time where it matters most,
                ensuring you're fully prepared for test day.
              </p>
              <div className="mt-8">
                <Link href="/register?exam=teas-hesi">
                  <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                    Start Your Free Trial
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-slate-800 rounded-xl p-8">
              <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-16 w-16 text-teal-500 mx-auto mb-4" />
                  <p className="text-gray-400">Performance Analytics Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Join Thousands of Successful TEAS Students
            </h2>
            <p className="text-gray-400">
              Real results from real nursing students
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "The practice questions were exactly like the real TEAS exam. I scored 92% and got into my dream nursing program!"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Emily Thompson</p>
                    <p className="text-sm text-gray-400">BSN Program</p>
                  </div>
                  <Badge className="bg-teal-600 text-white">Score: 92%</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "The detailed explanations helped me understand concepts I was struggling with. Improved my score by 15 points!"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Marcus Chen</p>
                    <p className="text-sm text-gray-400">Pre-Nursing</p>
                  </div>
                  <Badge className="bg-teal-600 text-white">Score: 89%</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "Worth every penny! The math section practice was especially helpful. Passed on my first try!"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Sarah Williams</p>
                    <p className="text-sm text-gray-400">ADN Program</p>
                  </div>
                  <Badge className="bg-teal-600 text-white">Score: 85%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Ace Your TEAS Exam?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Start your free 14-day trial today. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?exam=teas-hesi">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 text-lg px-8 py-6">
                Start Free Trial
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/practice-topics">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-teal-600 text-lg px-8 py-6">
                Try Free Math Questions
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-white/80 text-sm">
            Join 50,000+ nursing students who've passed with NEC
          </p>
        </div>
      </section>
    </div>
  );
}