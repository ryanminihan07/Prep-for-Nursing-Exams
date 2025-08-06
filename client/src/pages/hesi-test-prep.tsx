import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Calculator, 
  Book, 
  Microscope, 
  Languages,
  Heart,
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
  Dna,
  FlaskConical,
  Stethoscope,
  Shield,
  ChevronRight,
  Play,
  CheckCircle2
} from "lucide-react";

export default function HesiTestPrep() {
  const subjects = [
    {
      title: "Anatomy and Physiology",
      files: "2 files",
      questions: "44 Questions",
      icon: Heart,
    },
    {
      title: "Biology",
      files: "4 files",
      questions: "112 Questions",
      icon: Dna,
    },
    {
      title: "Mathematics",
      files: "5 files",
      questions: "257 Questions",
      icon: Calculator,
    },
    {
      title: "Grammar",
      files: "2 files",
      questions: "105 Questions",
      icon: Languages,
    },
    {
      title: "Reading Comprehension",
      files: "4 files",
      questions: "163 Questions",
      icon: Book,
    },
    {
      title: "Vocabulary",
      files: "4 files",
      questions: "207 Questions",
      icon: FileText,
    },
  ];

  const faqs = [
    {
      question: "Why should I buy your course over others?",
      answer: "We've assisted countless individuals in gearing up for the most significant exams they'll ever face. Our credibility stems from our commitment to your readiness. We surpass expectations by offering an abundance of practice questions, revealing exclusive strategies employed by top achievers, and delving extensively into every subject covered by the HESI test."
    },
    {
      question: "Are your practice questions like the HESI A2 exam?",
      answer: "Absolutely! We've dedicated significant effort to ensure that our practice questions accurately mirror the HESI A2 test. We consistently review student input to confirm that our questions align with the format of the HESI exam."
    },
    {
      question: "Is your course good for cramming?",
      answer: "Absolutely! Many of our students have achieved excellent results with less than a month of study. If you find yourself in that situation, don't fret! This course can still help you boost your score."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Worried you won't pass your HESI A2 test?
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              What if you could pass your test in less time for less money AND take the guesswork out of deciding what to study?
            </p>
            
            <div className="flex flex-col items-center gap-4 mb-12">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-brand-teal" />
                  <span>Full length practice tests</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-brand-teal" />
                  <span>Detailed answer explanations</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-brand-teal" />
                  <span>All 7 HESI A2 subjects</span>
                </div>
              </div>
            </div>

            {/* Pricing Information */}
            <div className="flex justify-center gap-8 mb-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">$56</p>
                <p className="text-sm text-gray-600">1 Month Access</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">$92</p>
                <p className="text-sm text-gray-600">3 Months Access</p>
                <Badge className="mt-1 bg-green-100 text-green-800">Most Popular</Badge>
              </div>
            </div>

            <Link href="/register?exam=teas-hesi">
              <Button size="lg" className="bg-brand-coral hover:bg-brand-coral-alt text-white text-lg px-8 py-6">
                Start Studying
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
                  <p className="text-gray-400">Performance Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* You Have Nothing to Lose Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            You Have Nothing to Lose
          </h2>
          <p className="text-xl text-teal-400 mb-8">
            (except a guaranteed passing score)
          </p>
          <div className="space-y-6 text-gray-300">
            <p>
              Our team of experts have crafted a course that has figured out everything you need to
              know for the test so you don't have to.
            </p>
            <p>
              Build your test-taking confidence with targeted quizzes that help you get a feel for the
              types of questions you'll see on test day.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">
              Choose Your Plan
            </h2>
            <p className="text-gray-600 text-lg">
              HESI A2 Test Preparation Plans - Choose What Works Best For You
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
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
                  <span className="text-4xl font-bold text-brand-navy">$56</span>
                  <span className="text-gray-500 line-through ml-2">$79</span>
                </div>
                <p className="text-gray-600 mb-6">Perfect for focused exam preparation</p>
                <Link href="/register?exam=hesi&package=1-month" className="block">
                  <Button className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white">
                    Get 1 Month HESI Access
                  </Button>
                </Link>
                <div className="mt-6 space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Full access to HESI A2 content</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">All 7 HESI A2 subject areas covered</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">900+ practice questions with explanations</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Performance tracking and analytics</span>
                  </div>
                </div>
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
                  <span className="text-4xl font-bold text-brand-navy">$92</span>
                  <span className="text-gray-500 line-through ml-2">$149</span>
                </div>
                <p className="text-gray-600 mb-6">Most popular choice for comprehensive prep</p>
                <Link href="/register?exam=hesi&package=3-month" className="block">
                  <Button className="w-full bg-brand-blue hover:bg-blue-700 text-white">
                    Get 3 Months HESI Access
                  </Button>
                </Link>
                <div className="mt-6 space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Everything in 1-month plan</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Advanced study guides and materials</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Multiple practice tests and assessments</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Priority support and feedback</span>
                  </div>
                </div>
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
                  <span className="text-4xl font-bold text-brand-navy">$159</span>
                  <span className="text-gray-500 line-through ml-2">$249</span>
                </div>
                <p className="text-gray-600 mb-6">Best value for nursing program students</p>
                <Link href="/register?exam=hesi&package=6-month" className="block">
                  <Button className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white">
                    Get 6 Months HESI Access
                  </Button>
                </Link>
                <div className="mt-6 space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Everything in 3-month plan</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Extended access for full program support</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-teal mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">Unlimited practice attempts</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Prep for Every Subject Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Prep for every Subject
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <Link key={index} href="/register?exam=teas-hesi">
                <Card className="bg-slate-700 border-slate-600 hover:bg-slate-600 transition-colors cursor-pointer">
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

          {/* After Taking This Course Section */}
          <div className="mt-16 bg-slate-700 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              After taking this course, you'll:
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Be familiar with the types of questions on the exam.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Navigate the science section effortlessly.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Utilize insider tips and strategies to elevate your HESI A2 score.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Gain admission to your ideal nursing school.</span>
              </div>
            </div>
            <div className="mt-8">
              <Link href="/register?exam=teas-hesi">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                  Start Studying Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-slate-800 rounded-lg p-6">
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

      {/* Performance Tracking Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Track Your Performance
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Concentrate solely on the key topics you need to review.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Track your progress by reviewing your practice question statistics.</span>
                </div>
              </div>
              <p className="mt-6 text-gray-400">
                The report provides detailed performance data and analytics that enable you to take action to
                improve performance in the areas where it's needed most.
              </p>
              <div className="mt-8">
                <Link href="/register?exam=teas-hesi">
                  <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                    Take Practice Test
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-slate-700 rounded-xl p-8">
              <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-16 w-16 text-teal-500 mx-auto mb-4" />
                  <p className="text-gray-400">Performance Analytics Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3,350+ Practice Questions Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              3,350+ Practice Questions
            </h2>
            <p className="text-xl text-gray-400">
              Master the precise approach to address each question.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <p className="text-gray-300">
                Get hands-on experience with 9 comprehensive HESI A2 practice exams designed to replicate the exact questions you'll encounter on the real test.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <p className="text-gray-300">
                Gain mastery over the various question types found in the updated HESI A2 exam to ensure you're fully prepared for anything that comes your way on test day.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <p className="text-gray-300">
                Utilize detailed explanations of answers to gain insights from your errors.
              </p>
            </div>
          </div>

          {/* Testimonial */}
          <Card className="bg-slate-800 border-slate-700 max-w-3xl mx-auto">
            <CardContent className="p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">
                "The course was crucial in helping me study and achieve high scores on the HESI A2 exam. I
                used it between my first and second attempts, and my scores improved significantly! The
                practice tests were spot-on, and I even scored 100 in the Biology section. My overall score
                was 92. I highly recommend this to anyone preparing for the HESI exam."
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Sarah Johnson</p>
                  <p className="text-sm text-gray-400">Nursing Student</p>
                </div>
                <Badge className="bg-teal-600 text-white">Verified Purchase</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Don't Stress Anymore About Failing The HESI
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Complete our HESI practice tests, and pass on your first try, guaranteed.
          </p>
          <Link href="/register?exam=teas-hesi">
            <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 text-lg px-8 py-6">
              Become a member
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}