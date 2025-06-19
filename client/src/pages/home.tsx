import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CourseCard from "@/components/course-card";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Star, 
  Trophy, 
  Target,
  Clock,
  BarChart3,
  Shield,
  CheckCircle,
  ArrowRight,
  Play,
  Zap,
  BookOpen,
  FileText,
  Crown
} from "lucide-react";
import type { Course } from "@shared/schema";

export default function Home() {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const featuredCourses = courses.slice(0, 3);

  const examPrep = [
    {
      icon: Target,
      title: "TEAS",
      description: "Pass the TEAS exam the first time with our comprehensive practice questions",
      students: "50,000+",
      badge: "Most Trusted",
      color: "from-green-500 to-blue-600",
      href: "/teas-test-prep"
    },
    {
      icon: BookOpen,
      title: "NCLEX", 
      description: "Next Generation NCLEX preparation with clinical judgment questions",
      students: "75,000+",
      badge: "NGN Ready",
      color: "from-blue-500 to-red-600",
      href: "/ngn-nclex-rn"
    },
    {
      icon: BarChart3,
      title: "HESI A2",
      description: "Complete HESI Admissions Assessment preparation across all subjects",
      students: "25,000+",
      badge: null,
      color: "from-purple-500 to-blue-600",
      href: "/hesi-test-prep"
    },
    {
      icon: FileText,
      title: "Nursing School Exams",
      description: "Excel in all your nursing school exams with our comprehensive question banks",
      students: "100,000+",
      badge: null,
      color: "from-blue-500 to-green-600",
      href: "/nursing-school-exams"
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "Adaptive Learning Engine",
      description: "AI-powered system that identifies your weak areas and creates personalized study plans"
    },
    {
      icon: Clock,
      title: "Realistic Exam Simulation",
      description: "Practice with actual NCLEX timing and question formats to build test-day confidence"
    },
    {
      icon: Shield,
      title: "Expert-Validated Content",
      description: "All questions reviewed by licensed nurses and nursing educators for accuracy"
    },
    {
      icon: BarChart3,
      title: "Detailed Performance Analytics",
      description: "Track your progress with comprehensive reports and identify improvement areas"
    }
  ];

  const stats = [
    { number: "95.8%", label: "First-Time Pass Rate", sublabel: "Above national average" },
    { number: "50,000+", label: "Students Prepared", sublabel: "Since 2020" },
    { number: "15,000+", label: "Practice Questions", sublabel: "Updated monthly" },
    { number: "4.9/5", label: "Student Rating", sublabel: "Based on 5,000+ reviews" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "TEAS Test Taker",
      location: "California",
      content: "KeyStudy helped me achieve a 92% on my TEAS exam! The practice questions were incredibly similar to the actual test.",
      rating: 5,
      verified: true,
      exam: "TEAS"
    },
    {
      name: "Michael Rodriguez",
      role: "NCLEX-RN Graduate", 
      location: "Texas",
      content: "I passed NCLEX-RN on my first attempt with 75 questions! The NGN practice questions were exactly what I needed.",
      rating: 5,
      verified: true,
      exam: "NCLEX-RN"
    },
    {
      name: "Jennifer Walsh",
      role: "HESI A2 Test Taker",
      location: "Florida", 
      content: "Improved my HESI A2 score from 72% to 89%! The math and science sections were perfectly aligned with the real exam.",
      rating: 5,
      verified: true,
      exam: "HESI A2"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <Trophy className="h-4 w-4 mr-2" />
              TEAS 7, HESI A2, NCLEX, NURSING TEST BANKS
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Pass Your Nursing Exams
              <span className="block text-4xl md:text-5xl mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                The First Time
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              We are committed to providing students with only the best questions and explanations. 
              Over a million nurses have trusted us for their nursing entrance exam preparation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all">
                <Play className="h-5 w-5 mr-2" />
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 font-semibold px-8 py-4 rounded-xl">
                Watch Demo
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="p-4">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm font-medium text-gray-700">{stat.label}</div>
                  <div className="text-xs text-gray-500">{stat.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Exam Prep Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Most Trusted Nursing Exam Preparation
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive preparation for TEAS, HESI A2, NCLEX, and nursing school exams with guaranteed results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {examPrep.map((prep, index) => (
              <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${prep.color}`}></div>
                {prep.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                      {prep.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${prep.color} rounded-xl flex items-center justify-center mb-4`}>
                    <prep.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold">{prep.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {prep.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{prep.students} students</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span>4.9</span>
                    </div>
                  </div>
                  <Link href={prep.href}>
                    <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why 95.8% of Our Students Pass
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced technology meets expert content to create the most effective NCLEX preparation experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-shadow">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Popular Nursing Courses
            </h2>
            <p className="text-xl text-gray-600">
              Start your journey with our most popular nursing education programs.
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="w-full h-48 bg-gray-200 animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 animate-pulse rounded mb-2" />
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/courses">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl">
                View All Courses
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Success Package
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive exam preparation packages designed to guarantee your success on the first attempt.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* TEAS Package */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent hover:border-green-500 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">TEAS Mastery</h3>
                <p className="text-gray-600">Complete TEAS 7 preparation</p>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">$49</div>
                <div className="text-gray-500">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>1,500+ TEAS practice questions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>All 4 subject areas covered</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>Detailed explanations</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>Progress tracking</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>6 months access</span>
                </li>
              </ul>

              <Link href="/teas-test-prep">
                <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white">
                  Start TEAS Prep
                </Button>
              </Link>
            </div>

            {/* NCLEX Package - Most Popular */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-500 relative transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              </div>
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">NCLEX Mastery</h3>
                <p className="text-gray-600">Next Generation NCLEX preparation</p>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">$79</div>
                <div className="text-gray-500">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>3,500+ NCLEX practice questions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>NGN clinical judgment questions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>CAT simulation technology</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>Comprehensive rationales</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>Performance analytics</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <span>12 months access</span>
                </li>
              </ul>

              <Link href="/ngn-nclex-rn">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 text-white">
                  Start NCLEX Prep
                </Button>
              </Link>
            </div>

            {/* HESI Package */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent hover:border-purple-500 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">HESI A2 Mastery</h3>
                <p className="text-gray-600">Complete admissions assessment prep</p>
              </div>
              
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">$59</div>
                <div className="text-gray-500">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3" />
                  <span>2,000+ HESI A2 questions</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3" />
                  <span>All 8 subject areas</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3" />
                  <span>Math & science focus</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3" />
                  <span>Study guides included</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3" />
                  <span>9 months access</span>
                </li>
              </ul>

              <Link href="/hesi-test-prep">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white">
                  Start HESI Prep
                </Button>
              </Link>
            </div>
          </div>

          {/* Ultimate Package */}
          <div className="max-w-4xl mx-auto mt-12">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-semibold mb-4">
                    <Crown className="h-4 w-4 mr-2" />
                    Ultimate Package - Best Value
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Complete Nursing Exam Bundle</h3>
                  <p className="text-blue-100">Everything you need for all nursing exams</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="text-center md:text-left mb-6">
                      <div className="text-5xl font-bold mb-2">$149</div>
                      <div className="text-blue-100">Save $38 - One-time payment</div>
                      <div className="text-sm text-blue-200 line-through">Regular price: $187</div>
                    </div>
                    
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span>All TEAS, NCLEX, HESI A2 content</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span>Nursing school exam question banks</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span>7,000+ total practice questions</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span>Lifetime access</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                        <span>Priority support</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="text-center">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                      Get Complete Bundle
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                    <p className="text-sm text-blue-200 mt-3">30-day money-back guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories from Real Students
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands who have achieved their nursing dreams with KeyStudy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    {testimonial.verified && (
                      <div className="flex items-center text-green-600 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{testimonial.content}"</p>
                </CardHeader>
                <CardContent className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                    <div className="text-xs text-gray-400">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your NCLEX Success Starts Today
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join the thousands of nursing students who have achieved their dreams. Start your journey with a 7-day free trial.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/courses">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all">
                <Play className="h-5 w-5 mr-2" />
                Start Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-xl">
              View Pricing
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
