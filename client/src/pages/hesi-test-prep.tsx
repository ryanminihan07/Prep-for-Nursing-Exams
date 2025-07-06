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
  Stethoscope
} from "lucide-react";

export default function HesiTestPrep() {
  const features = [
    {
      icon: Brain,
      title: "Comprehensive Coverage",
      description: "All 9 HESI A2 subjects with detailed content review"
    },
    {
      icon: Clock,
      title: "Timed Practice Tests",
      description: "Full-length exams matching the real HESI format"
    },
    {
      icon: BarChart3,
      title: "Score Tracking",
      description: "Monitor your progress across all subject areas"
    },
    {
      icon: Target,
      title: "Targeted Review",
      description: "Focus on your weak areas with customized study plans"
    },
    {
      icon: FileText,
      title: "Study Guides",
      description: "Comprehensive review materials for each subject"
    },
    {
      icon: Award,
      title: "High Success Rate",
      description: "90% of students improve their scores by 15+ points"
    }
  ];

  const subjects = [
    {
      icon: Calculator,
      title: "Mathematics",
      description: "Basic math, algebra, fractions, percentages, and conversions",
      questions: "400+",
      color: "bg-orange-600"
    },
    {
      icon: Book,
      title: "Reading Comprehension",
      description: "Main ideas, supporting details, and critical thinking",
      questions: "350+",
      color: "bg-blue-600"
    },
    {
      icon: Languages,
      title: "Grammar & Vocabulary",
      description: "Parts of speech, sentence structure, and medical terminology",
      questions: "300+",
      color: "bg-green-600"
    },
    {
      icon: Microscope,
      title: "Biology",
      description: "Cell structure, genetics, and human body systems",
      questions: "450+",
      color: "bg-purple-600"
    },
    {
      icon: FlaskConical,
      title: "Chemistry",
      description: "Atomic structure, chemical reactions, and solutions",
      questions: "350+",
      color: "bg-red-600"
    },
    {
      icon: Stethoscope,
      title: "Anatomy & Physiology",
      description: "Body systems, organs, and their functions",
      questions: "500+",
      color: "bg-teal-600"
    }
  ];

  const testimonials = [
    {
      name: "Rachel Thompson",
      program: "Pre-Nursing Student",
      score: "Overall: 87%",
      content: "NEC helped me improve from 72% to 87% in just 3 weeks. The practice tests were exactly like the real HESI!",
      verified: true
    },
    {
      name: "Kevin Martinez",
      program: "ADN Applicant",
      score: "Overall: 91%",
      content: "The anatomy and physiology section was incredibly thorough. I felt so confident on test day!",
      verified: true
    },
    {
      name: "Sarah Lee",
      program: "BSN Program",
      score: "Overall: 89%",
      content: "Math was my weakness, but NEC's step-by-step explanations made everything click. Highly recommend!",
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section - Naxlex Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <Badge className="inline-flex items-center gap-2 bg-purple-600/20 text-purple-400 border-purple-400 px-4 py-2 text-sm font-medium">
                <Target className="h-4 w-4" />
                HESI A2 EXAM PREPARATION
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="text-white">Ace Your </span>
                <span className="text-yellow-400">HESI A2</span>
                <br />
                <span className="text-white">with </span>
                <span className="text-yellow-400">Confidence</span>
              </h1>
              
              <p className="text-xl text-gray-300">
                Complete HESI A2 preparation covering all 9 subjects with proven strategies
              </p>

              {/* Subject Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {subjects.map((subject, index) => (
                  <Button 
                    key={index}
                    className={`${subject.color} hover:opacity-90 text-white font-medium py-3 px-2 text-sm rounded-lg transition-all transform hover:scale-105 shadow-lg flex flex-col items-center justify-center h-auto`}
                  >
                    <subject.icon className="h-5 w-5 mb-1" />
                    <span className="text-xs text-center">{subject.title}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Right Content - Success Stats */}
            <div className="lg:pl-12">
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose NEC for HESI A2?</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">90% Success Rate</h4>
                      <p className="text-gray-400 text-sm">Students score 85% or higher after our program</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">15+ Point Improvement</h4>
                      <p className="text-gray-400 text-sm">Average score increase for our students</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">25,000+ Students</h4>
                      <p className="text-gray-400 text-sm">Successfully prepared with NEC</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">2,500+ Questions</h4>
                      <p className="text-gray-400 text-sm">Comprehensive question bank for all subjects</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link href="/register?exam=teas-hesi">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-6 text-lg">
                      Start Your HESI A2 Prep Today
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to Pass HESI A2
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive tools and resources for HESI A2 success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-700 p-6 rounded-xl hover:bg-slate-600 transition-colors">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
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
              Master All HESI A2 Subjects
            </h2>
            <p className="text-xl text-gray-400">
              Complete coverage of every subject on the HESI A2 exam
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className={`w-16 h-16 ${subject.color} rounded-xl flex items-center justify-center mb-4`}>
                    <subject.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-white text-xl">{subject.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">{subject.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-purple-400 border-purple-400">
                      {subject.questions} Questions
                    </Badge>
                    <Link href="/register?exam=teas-hesi">
                      <Button variant="link" className="text-purple-400 hover:text-purple-300">
                        Practice Now →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Subjects */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-6">Plus Additional Subjects</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-slate-700 text-white px-4 py-2">
                <Heart className="h-4 w-4 mr-2" />
                Physics
              </Badge>
              <Badge className="bg-slate-700 text-white px-4 py-2">
                <Brain className="h-4 w-4 mr-2" />
                Critical Thinking
              </Badge>
              <Badge className="bg-slate-700 text-white px-4 py-2">
                <Dna className="h-4 w-4 mr-2" />
                Learning Style Assessment
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Score Requirements */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Common HESI A2 Score Requirements
            </h2>
            <p className="text-xl text-gray-400">
              Know what score you need for your nursing program
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-700 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white">Community Colleges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-400 mb-2">75-80%</div>
                <p className="text-gray-400">Minimum overall score required</p>
                <p className="text-sm text-gray-500 mt-2">Some programs accept 70% in individual subjects</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white">State Universities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-400 mb-2">80-85%</div>
                <p className="text-gray-400">Competitive score range</p>
                <p className="text-sm text-gray-500 mt-2">May require 75%+ in each subject</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white">Top Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-400 mb-2">85-90%+</div>
                <p className="text-gray-400">Highly competitive programs</p>
                <p className="text-sm text-gray-500 mt-2">Often require 80%+ in all subjects</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              HESI A2 Success Stories
            </h2>
            <p className="text-xl text-gray-400">
              See how NEC helped students achieve their goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-800 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <Badge className="ml-auto bg-purple-600 text-white">Verified</Badge>
                  )}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.program}</p>
                  </div>
                  <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                    {testimonial.score}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start Your HESI A2 Prep Today
            </h2>
            <p className="text-xl text-gray-400">
              Complete access to all 9 HESI subjects with practice tests
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-slate-700 border-slate-600 text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-white">1 Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">$39</span>
                </div>
                <Link href="/register?exam=teas-hesi&package=1-month">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Get 1 Month
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-yellow-400 text-center relative">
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

            <Card className="bg-slate-700 border-slate-600 text-center">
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
      <section className="py-20 bg-gradient-to-r from-purple-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Ace Your HESI A2 Exam?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 25,000+ students who improved their scores with NEC
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?exam=teas-hesi">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                Get Started Now
                <Calculator className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/packages">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600">
                View All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}