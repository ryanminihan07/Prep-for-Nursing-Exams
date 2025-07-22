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
  Crown,
  Monitor,
  Phone
} from "lucide-react";
import type { Course } from "@shared/schema";
// Using public directory paths for images
const nursingHeroSvg = "/nursing-hero.svg";
const dashboardMockupSvg = "/dashboard-mockup.svg";
const examTypesSvg = "/exam-types.svg";
const studyFeaturesSvg = "/study-features.svg";
const performanceChartSvg = "/performance-chart.svg";

export default function Home() {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const featuredCourses = courses.slice(0, 3);

  const stats = [
    { number: "95.8%", label: "First-Time Pass Rate", sublabel: "Above national average" },
    { number: "50,000+", label: "Students Prepared", sublabel: "Since 2020" },
    { number: "15,000+", label: "Practice Questions", sublabel: "Updated monthly" },
    { number: "4.9/5", label: "Student Rating", sublabel: "Based on 5,000+ reviews" }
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

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "TEAS Test Taker",
      location: "California",
      content: "Scored 91% on my TEAS exam! The practice questions were spot on with what I saw on test day.",
      rating: 5,
      verified: true,
      exam: "TEAS"
    },
    {
      name: "Michael Chen",
      role: "NCLEX-RN Success Story",
      location: "New York",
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
    <div className="min-h-screen theme-background">
      {/* Hero Section - Professional Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-teal-50 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">NEC is your </span>
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">key</span>
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> to</span>
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">mastering</span>
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> nursing school content</span>
              </h1>
              
              <p className="text-xl theme-text-secondary font-medium">
                Start with NEC to improve your scores
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">95.8%</div>
                  <div className="text-sm theme-text-secondary">Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600">50K+</div>
                  <div className="text-sm theme-text-secondary">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">4.9★</div>
                  <div className="text-sm theme-text-secondary">Rating</div>
                </div>
              </div>

              {/* Free Trial Button */}
              <div className="flex items-center gap-4 pt-4">
                <Link href="/free-trial">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                    <Play className="mr-2 h-5 w-5" />
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Right Hero Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 via-teal-400 to-orange-400 rounded-2xl opacity-30 blur-2xl animate-pulse"></div>
              <img 
                src="/images/nursing-hero.svg" 
                alt="Excellence in Nursing Education" 
                className="relative w-full h-auto rounded-2xl shadow-2xl border-4 border-white z-10 max-w-lg mx-auto transform hover:scale-105 transition-transform duration-300"
              />
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full shadow-lg p-3 animate-bounce">
                <Trophy className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-full shadow-lg p-3 animate-bounce delay-300">
                <Star className="h-8 w-8 text-orange-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Photos */}
      <section className="py-20 theme-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold theme-text mb-4">
              Comprehensive Study Experience
            </h2>
            <p className="text-xl theme-text-secondary max-w-3xl mx-auto">
              Everything you need to succeed on your nursing exams in one platform
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="/images/study-dashboard.svg" 
                alt="Interactive Study Dashboard" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold theme-text">
                Track Your Progress Visually
              </h3>
              <p className="theme-text-secondary text-lg">
                See your improvement across all exam subjects with detailed analytics, 
                personalized recommendations, and real-time progress tracking.
              </p>
              <div className="space-y-4">
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text">Real-time performance analytics</span>
                </div>
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text">Personalized study recommendations</span>
                </div>
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text">Progress visualization across all topics</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 lg:order-2">
              <h3 className="text-2xl font-bold theme-text">
                Exam-Focused Study Materials
              </h3>
              <p className="theme-text-secondary text-lg">
                Access thousands of practice questions, detailed explanations, 
                and study guides specifically designed for NCLEX, TEAS, and HESI exams.
              </p>
              <div className="space-y-4">
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text font-semibold">1,693+ comprehensive practice questions</span>
                </div>
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text">Detailed answer explanations</span>
                </div>
                <div className="flex items-center theme-card-hover p-3 rounded-lg transition-all">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="theme-text">Realistic exam simulations</span>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <img 
                src="/images/exam-prep.svg" 
                alt="Comprehensive Exam Preparation" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories with Photo */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold theme-text mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl theme-text-secondary">
              Join thousands of nursing students who achieved their goals with our platform
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/success-student.svg" 
                alt="Successful Nursing Graduate" 
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="space-y-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="theme-card p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                        {testimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className="theme-badge">{testimonial.exam}</Badge>
                        {testimonial.verified && (
                          <Badge className="bg-green-100 text-green-800">✓ Verified</Badge>
                        )}
                      </div>
                      <p className="theme-text-secondary mb-3 italic">"{testimonial.content}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold theme-text">{testimonial.name}</p>
                          <p className="text-sm theme-text-secondary">{testimonial.role} • {testimonial.location}</p>
                        </div>
                        <div className="flex items-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 theme-card-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold theme-text mb-4">
              Proven Results
            </h2>
            <p className="text-xl theme-text-secondary">
              Join thousands of successful nursing students
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="theme-card rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 duration-300">
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">{stat.number}</p>
                  <p className="text-lg font-semibold theme-text mb-1">{stat.label}</p>
                  <p className="text-sm theme-text-secondary">{stat.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 theme-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold theme-text mb-4">
              Featured Courses
            </h2>
            <p className="text-xl theme-text-secondary">
              Expert-crafted content for nursing exam success
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded"></div>
                </div>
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
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white shadow-lg">
                View All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">
              Why Choose NEC?
            </h2>
            <p className="text-xl text-gray-600">
              Advanced features designed for nursing exam success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-brand-coral rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-brand-navy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Pass Your Nursing Exam?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of successful students who achieved their nursing goals with our platform
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/free-trial">
              <Button size="lg" className="bg-brand-coral hover:bg-brand-coral/90 text-white">
                <Play className="mr-2 h-5 w-5" />
                Start Free Trial
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-navy">
                View Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}