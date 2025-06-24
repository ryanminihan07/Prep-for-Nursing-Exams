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
      {/* Hero Section - Naxlex Style */}
      <section className="mesh-background-div relative py-24 overflow-hidden">
        <div className="mesh-hero-gradient h-100">
          <div className="container-lg d-flex flex-row gap-4" style={{ marginTop: '95px' }}>
            <div className="col-lg-6 d-flex flex-column d-lg-flex align-items-start justify-content-center h-100 my-5">
              <h1 className="mesh-page-title animate__slideDownSlightly text-white">
                Master Your NCLEX with <span className="text-warning text-lowercase">5000+</span> Practice <span className="text-warning text-lowercase">Questions</span>
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white">Join 50,000+ nursing students with 95% NCLEX pass rates. Expert-created questions with detailed explanations.</p>
              
              <div className="">
                <ul className="list-inline">
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0s' }}>
                    <div className="card l-bg-cherry">
                      <Link href="/teas-test-prep">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">ATI TEAS 7</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.2s' }}>
                    <div className="card l-bg-green-dark">
                      <Link href="/nursing-school-exams">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">NURSING TEST BANKS</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.4s' }}>
                    <div className="card l-bg-blue">
                      <Link href="/ngn-nclex-rn">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">NGN NCLEX-RN</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.6s' }}>
                    <div className="card l-bg-orange">
                      <Link href="/hesi-test-prep">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">HESI A2</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="col-lg-6 d-flex align-items-center justify-content-center">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-6 text-center text-white">
                {stats.map((stat, index) => (
                  <div key={index} className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                    <div className="text-2xl md:text-3xl font-bold text-white">{stat.number}</div>
                    <div className="text-sm font-medium text-white opacity-90">{stat.label}</div>
                    <div className="text-xs text-white opacity-70">{stat.sublabel}</div>
                  </div>
                ))}
              </div>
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

      {/* Pricing Packages Section - Naxlex Style */}
      <section id="pricing" className="pricing-content py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Package Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Trusted with 24 hours support
            </p>
          </div>

          {/* Pricing Cards Grid - Naxlex Style */}
          <div className="row align-items-center text-center justify-content-center">
            
            {/* TEAS Package */}
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-3">
              <div className="pricing_design">
                <div className="single-pricing pricing-box">
                  <div className="price-head">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">ATI TEAS 7</h2>
                    <h2 className="price">
                      <span className="text-green-600 text-4xl font-bold">$69</span> 
                      <small className="text-gray-500">/ 30 Days</small>
                    </h2>
                  </div>
                  <div className="pricing-price mb-4">
                    <Link href="/payment">
                      <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white">
                        Purchase for $39
                      </Button>
                    </Link>
                  </div>
                  <ul className="text-start px-2 d-flex flex-column space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Well detailed study guides</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>1,500+ practice questions</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>All 4 subject areas</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Progress tracking</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* NCLEX Package */}
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-3">
              <div className="pricing_design">
                <div className="single-pricing pricing-box">
                  <div className="price-head">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">NGN NCLEX-RN</h2>
                    <h2 className="price">
                      <span className="text-blue-600 text-4xl font-bold">$89</span> 
                      <small className="text-gray-500">/ 30 Days</small>
                    </h2>
                  </div>
                  <div className="pricing-price mb-4">
                    <Link href="/payment">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 text-white">
                        Purchase for $49
                      </Button>
                    </Link>
                  </div>
                  <ul className="text-start px-2 d-flex flex-column space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>NGN practice questions</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Clinical judgment scenarios</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Detailed rationales</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Performance analytics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* HESI Package */}
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-3">
              <div className="pricing_design">
                <div className="single-pricing pricing-box">
                  <div className="price-head">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">HESI A2</h2>
                    <h2 className="price">
                      <span className="text-purple-600 text-4xl font-bold">$59</span> 
                      <small className="text-gray-500">/ 30 Days</small>
                    </h2>
                  </div>
                  <div className="pricing-price mb-4">
                    <Link href="/payment">
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white">
                        Purchase for $59
                      </Button>
                    </Link>
                  </div>
                  <ul className="text-start px-2 d-flex flex-column space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Math & Science prep</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Reading & Grammar</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Vocabulary & spelling</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Comprehensive review</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Nursing Test Banks Package */}
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-3">
              <div className="pricing_design">
                <div className="single-pricing pricing-box">
                  <div className="price-head">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Test Banks</h2>
                    <h2 className="price">
                      <span className="text-green-700 text-4xl font-bold">$49</span> 
                      <small className="text-gray-500">/ 30 Days</small>
                    </h2>
                  </div>
                  <div className="pricing-price mb-4">
                    <Link href="/payment">
                      <Button className="w-full bg-gradient-to-r from-green-600 to-blue-500 hover:from-green-700 hover:to-blue-600 text-white">
                        Purchase for $49
                      </Button>
                    </Link>
                  </div>
                  <ul className="text-start px-2 d-flex flex-column space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>RN & LPN test banks</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Nursing school exams</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Subject-specific tests</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mr-3" />
                      <span>Updated content</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Test Banks Section - Like Naxlex */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nursing Test Banks
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive test question banks for nursing students
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">RN</h5>
                  <p className="card-text text-gray-600 text-sm">Registered Nurse Test Bank</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">LPN</h5>
                  <p className="card-text text-gray-600 text-sm">Licensed Practical Nurse</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Fundamentals</h5>
                  <p className="card-text text-gray-600 text-sm">Nursing Fundamentals</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Med-Surg</h5>
                  <p className="card-text text-gray-600 text-sm">Medical Surgical</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Pediatrics</h5>
                  <p className="card-text text-gray-600 text-sm">Pediatric Nursing</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Maternity</h5>
                  <p className="card-text text-gray-600 text-sm">Maternity Nursing</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Psychiatric</h5>
                  <p className="card-text text-gray-600 text-sm">Mental Health Nursing</p>
                </div>
              </Link>
            </div>
            
            <div className="card mb-3 custom-hover shadow-none border border-gray-300">
              <Link href="/nursing-school-exams">
                <div className="card-body p-4 text-center">
                  <h5 className="text-lg font-semibold mb-0">Community</h5>
                  <p className="card-text text-gray-600 text-sm">Community Health</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how KeyStudy helped students pass their nursing exams on the first try
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-white border-0 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <Badge className="ml-2 bg-green-100 text-green-700 text-xs">
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-sm text-gray-500">{testimonial.location}</div>
                  <Badge className="mt-2 bg-blue-100 text-blue-700 text-xs">
                    {testimonial.exam}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
