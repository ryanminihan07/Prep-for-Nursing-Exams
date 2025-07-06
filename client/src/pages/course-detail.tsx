import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Star, Clock, Users, ChevronRight, ChevronDown, Play, FileText, Infinity, Smartphone, Award, Headphones } from "lucide-react";
import type { Course } from "@shared/schema";

export default function CourseDetail() {
  const { id } = useParams();
  
  const { data: course, isLoading, error } = useQuery<Course>({
    queryKey: [`/api/courses/${id}`],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Course Not Found</h2>
          <p className="text-gray-600 mb-4">The course you're looking for doesn't exist.</p>
          <Link href="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (priceInCents: number) => {
    return `$${(priceInCents / 100).toFixed(0)}`;
  };

  const formatRating = (rating: number) => {
    return (rating / 10).toFixed(1);
  };

  return (
    <div className="bg-white">
      {/* Course Header */}
      <div className="medical-gradient text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <nav className="flex items-center text-blue-200 mb-4">
                <Link href="/courses">
                  <a className="hover:text-white">Courses</a>
                </Link>
                <ChevronRight className="mx-2 h-4 w-4" />
                <span>{course.category}</span>
              </nav>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-blue-100 mb-6">{course.description}</p>
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-1" />
                  <span className="font-semibold">{formatRating(course.rating)}</span>
                  <span className="text-blue-200 ml-2">({course.studentCount.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center text-blue-200">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{course.duration} hours of content</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button size="lg" variant="secondary" className="bg-white text-medical-blue hover:bg-gray-50">
                  Start Free Trial
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-medical-blue">
                  Preview Course
                </Button>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-black/20 rounded-xl aspect-video flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-white/80 mb-4 mx-auto" />
                  <p className="text-white/80">Course Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {/* Course Description */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-dark mb-4">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.features.slice(0, 6).map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-success-green rounded-full mr-3 mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Curriculum */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-dark mb-6">Course Curriculum</h2>
              <div className="space-y-4">
                {course.modules.map((module: any, index) => (
                  <Collapsible key={module.id}>
                    <CollapsibleTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Play className="h-5 w-5 text-medical-blue mr-3" />
                              <div>
                                <h3 className="font-semibold text-neutral-dark">Module {index + 1}: {module.title}</h3>
                                <p className="text-sm text-gray-600">{module.lessons} lessons • {module.duration} hours</p>
                              </div>
                            </div>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="p-4 border-t border-gray-200 bg-gray-50">
                        <p className="text-sm text-gray-600 mb-3">{module.description}</p>
                        <div className="space-y-2">
                          {Array.from({ length: 3 }, (_, i) => (
                            <div key={i} className="flex items-center justify-between p-2 hover:bg-white rounded">
                              <div className="flex items-center">
                                <Play className="h-4 w-4 text-medical-blue mr-3" />
                                <span className="text-sm">Lesson {i + 1}</span>
                              </div>
                              <span className="text-xs text-gray-500">15 min</span>
                            </div>
                          ))}
                          <div className="flex items-center justify-between p-2 hover:bg-white rounded">
                            <div className="flex items-center">
                              <FileText className="h-4 w-4 text-gray-400 mr-3" />
                              <span className="text-sm">Practice Quiz</span>
                            </div>
                            <span className="text-xs text-gray-500">20 questions</span>
                          </div>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-dark mb-6">Your Instructor</h2>
              <div className="flex items-start space-x-4">
                <img 
                  src={course.instructorImage}
                  alt={course.instructorName}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-dark mb-2">{course.instructorName}</h3>
                  <p className="text-medical-blue font-medium mb-2">{course.instructorTitle}</p>
                  <p className="text-gray-600 mb-4">{course.instructorBio}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>50,000+ students taught</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      <span>4.9 instructor rating</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-success-green mb-2">
                    {formatPrice(course.price)}
                    <span className="text-lg font-normal text-gray-600">/month</span>
                  </div>
                  <p className="text-sm text-gray-600">Full access to all course materials</p>
                </div>
                
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 mb-2" 
                  size="lg"
                  onClick={() => {
                    // Store course data for IntaSend payment
                    sessionStorage.setItem('mpesa-course', JSON.stringify({
                      id: course.id,
                      title: course.title,
                      price: course.price / 100 // Convert from cents to dollars
                    }));
                    window.location.href = '/payment-options';
                  }}
                >
                  Pay with M-Pesa - {formatPrice(course.price)}
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-medical-blue text-medical-blue hover:bg-medical-blue hover:text-white mb-2" 
                  size="lg"
                  onClick={() => {
                    // Store course data for card checkout
                    sessionStorage.setItem('checkout-course', JSON.stringify({
                      id: course.id,
                      title: course.title,
                      price: course.price / 100 // Convert from cents to dollars
                    }));
                    window.location.href = '/checkout';
                  }}
                >
                  Pay with Card - {formatPrice(course.price)}
                </Button>
                <Button variant="outline" className="w-full border-gray-300 text-gray-600 hover:bg-gray-50 hover:text-gray-700 mb-6">
                  Start Free Trial
                </Button>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <Infinity className="h-5 w-5 text-medical-blue mr-3" />
                    <span className="text-sm">Lifetime access</span>
                  </div>
                  <div className="flex items-center">
                    <Smartphone className="h-5 w-5 text-medical-blue mr-3" />
                    <span className="text-sm">Mobile and desktop</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-medical-blue mr-3" />
                    <span className="text-sm">Certificate of completion</span>
                  </div>
                  <div className="flex items-center">
                    <Headphones className="h-5 w-5 text-medical-blue mr-3" />
                    <span className="text-sm">24/7 support</span>
                  </div>
                </div>

                <Separator className="my-4" />
                
                <div>
                  <h4 className="font-semibold text-neutral-dark mb-2">Course Includes:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {course.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
