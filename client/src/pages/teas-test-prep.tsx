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
  Languages
} from "lucide-react";

export default function TeasTestPrep() {
  const features = [
    {
      icon: Brain,
      title: "Adaptive Learning",
      description: "Questions adapt to your knowledge level for optimal learning"
    },
    {
      icon: Clock,
      title: "Timed Practice",
      description: "Realistic exam timing to build test-day confidence"
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Detailed reports showing your strengths and weaknesses"
    },
    {
      icon: Target,
      title: "Focused Practice",
      description: "Practice specific subjects like Math, Science, Reading, and English"
    },
    {
      icon: FileText,
      title: "Detailed Explanations",
      description: "In-depth rationales for every question and answer choice"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Over 95% of our students pass the TEAS on their first attempt"
    }
  ];

  const subjects = [
    {
      icon: Calculator,
      title: "Mathematics",
      description: "Master arithmetic, algebra, measurements, and data interpretation",
      questions: "29",
      color: "bg-red-600"
    },
    {
      icon: Book,
      title: "Reading",
      description: "Improve comprehension, analysis, and integration of information",
      questions: "600+",
      color: "bg-green-600"
    },
    {
      icon: Microscope,
      title: "Science",
      description: "Cover anatomy, physiology, biology, chemistry, and scientific reasoning",
      questions: "800+",
      color: "bg-blue-600"
    },
    {
      icon: Languages,
      title: "English & Language",
      description: "Perfect your grammar, vocabulary, and language conventions",
      questions: "400+",
      color: "bg-orange-600"
    }
  ];

  const testimonials = [
    {
      name: "Emily Thompson",
      program: "BSN Program Applicant",
      score: "92%",
      content: "The practice questions were exactly like the real TEAS exam. I felt so prepared!",
      verified: true
    },
    {
      name: "Marcus Chen",
      program: "Pre-Nursing Student",
      score: "89%",
      content: "The detailed explanations really helped me understand concepts I was struggling with. Highly recommend!",
      verified: true
    },
    {
      name: "Jessica Rodriguez",
      program: "Nursing School Applicant",
      score: "94%",
      content: "I used NEC for 3 weeks and went from failing practice tests to scoring in the 90th percentile.",
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section - Naxlex Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900/20 to-slate-900 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <Badge className="inline-flex items-center gap-2 bg-teal-600/20 text-teal-400 border-teal-400 px-4 py-2 text-sm font-medium">
                <Target className="h-4 w-4" />
                TEAS 7 EXAM PREPARATION
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="text-white">ATI TEAS 7 is your </span>
                <span className="text-yellow-400">key</span>
                <span className="text-white"> to</span>
                <br />
                <span className="text-yellow-400">nursing school</span>
                <span className="text-white"> admission</span>
              </h1>
              
              <p className="text-xl text-gray-300">
                Most Trusted TEAS 7 Practice Test Website With a Guaranteed Pass Rate
              </p>

              {/* Subject Buttons */}
              <div className="grid grid-cols-2 gap-4">
                {subjects.map((subject, index) => (
                  <Link key={index} href={`#${subject.title.toLowerCase()}`}>
                    <Button 
                      className={`w-full ${subject.color} hover:opacity-90 text-white font-medium py-4 text-base rounded-lg transition-all transform hover:scale-105 shadow-lg`}
                    >
                      <subject.icon className="mr-2 h-5 w-5" />
                      {subject.title.toUpperCase()}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Content - Success Stats */}
            <div className="lg:pl-12">
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose NEC for TEAS?</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">95% Pass Rate</h4>
                      <p className="text-gray-400 text-sm">Based on 10,000+ students who completed our program</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Average Score: 89%</h4>
                      <p className="text-gray-400 text-sm">Students improve by 20+ points on average</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">15,000+ Students</h4>
                      <p className="text-gray-400 text-sm">Trust NEC for their TEAS preparation</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link href="/register?exam=teas-hesi">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-6 text-lg">
                      Start Your TEAS Prep Today
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to Pass the TEAS
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our comprehensive platform provides all the tools and resources for TEAS success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-700 p-6 rounded-xl hover:bg-slate-600 transition-colors">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Details */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Master All Four TEAS Subjects
            </h2>
            <p className="text-xl text-gray-400">
              Comprehensive coverage of every topic on the TEAS exam
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {subjects.map((subject, index) => (
              <div key={index} id={subject.title.toLowerCase()} className="bg-slate-800 rounded-xl p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 ${subject.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <subject.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{subject.title}</h3>
                    <p className="text-gray-400 mb-4">{subject.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-teal-400 border-teal-400">
                        {subject.questions} Practice Questions
                      </Badge>
                      {subject.title === "Mathematics" ? (
                        <Link href="/practice-topics">
                          <Button variant="link" className="text-teal-400 hover:text-teal-300">
                            Start Practicing →
                          </Button>
                        </Link>
                      ) : (
                        <Link href="/register?exam=teas-hesi">
                          <Button variant="link" className="text-teal-400 hover:text-teal-300">
                            Start Practicing →
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mathematics Practice Section */}
      <section id="mathematics" className="py-20 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              ATI TEAS 7 Mathematics Practice Tests
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Master TEAS mathematics with our comprehensive practice tests covering all key topics
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-colors">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Numbers & Operations</h3>
              <p className="text-gray-400 text-sm mb-4">Master basic arithmetic, fractions, decimals, and percentages</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-teal-400 border-teal-400">
                  5 Questions
                </Badge>
                <Link href="/practice/ati-teas-7-math-practice-1">
                  <Button variant="link" className="text-teal-400 hover:text-teal-300 p-0">
                    Practice Now →
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-colors">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Algebra & Functions</h3>
              <p className="text-gray-400 text-sm mb-4">Practice solving equations, inequalities, and functions</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-teal-400 border-teal-400">
                  5 Questions
                </Badge>
                <Link href="/practice/ati-teas-7-math-practice-2">
                  <Button variant="link" className="text-teal-400 hover:text-teal-300 p-0">
                    Practice Now →
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-colors">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Geometry & Measurement</h3>
              <p className="text-gray-400 text-sm mb-4">Work with shapes, areas, volumes, and unit conversions</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-teal-400 border-teal-400">
                  3 Questions
                </Badge>
                <Link href="/practice/ati-teas-7-math-practice-3">
                  <Button variant="link" className="text-teal-400 hover:text-teal-300 p-0">
                    Practice Now →
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/practice-topics">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
                View All Mathematics Practice Tests
                <Calculator className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Success Stories from TEAS Students
            </h2>
            <p className="text-xl text-gray-400">
              Join thousands who've achieved their nursing school dreams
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
                    <Badge className="ml-auto bg-teal-600 text-white">Verified</Badge>
                  )}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.program}</p>
                  </div>
                  <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                    Score: {testimonial.score}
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
              Get Full TEAS Access Today
            </h2>
            <p className="text-xl text-gray-400">
              Your subscription includes all TEAS subjects plus HESI and NCLEX content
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
                <Link href="/register?exam=teas-hesi&package=1-month">
                  <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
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
                <Link href="/register?exam=teas-hesi&package=3-month">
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
                <Link href="/register?exam=teas-hesi&package=6-month">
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
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Ace Your TEAS Exam?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 15,000+ students who've successfully prepared with NEC
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?exam=teas-hesi">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
                Get Started Now
                <BookOpen className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/packages">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-teal-600">
                View All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}