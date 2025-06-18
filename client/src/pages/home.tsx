import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CourseCard from "@/components/course-card";
import { Brain, TrendingUp, Users, Smartphone } from "lucide-react";
import type { Course } from "@shared/schema";

export default function Home() {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const featuredCourses = courses.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="medical-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Master Nursing Excellence with KeyStudy
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Comprehensive NCLEX preparation and continuing education for nursing professionals. Study smarter, not harder.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="bg-white text-medical-blue hover:bg-gray-50">
                  Start Free Trial
                </Button>
                <Link href="/courses">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-medical-blue">
                    View Courses
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Nursing students studying with medical equipment" 
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Why Choose KeyStudy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed specifically for nursing professionals, our platform offers comprehensive preparation and continuing education.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-medical-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="text-medical-blue h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">Adaptive Learning</h3>
              <p className="text-gray-600">Personalized study paths that adapt to your learning style and pace.</p>
            </div>
            <div className="text-center">
              <div className="bg-medical-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-medical-blue h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Detailed analytics and progress reports to monitor your improvement.</p>
            </div>
            <div className="text-center">
              <div className="bg-medical-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-medical-blue h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">Expert Content</h3>
              <p className="text-gray-600">Content created by licensed nursing professionals and educators.</p>
            </div>
            <div className="text-center">
              <div className="bg-medical-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="text-medical-blue h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">Mobile Learning</h3>
              <p className="text-gray-600">Study anywhere, anytime with our mobile-optimized platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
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
              <Button size="lg" className="bg-medical-blue hover:bg-deep-blue">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 medical-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-blue-200">Nursing Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-200">NCLEX Pass Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-blue-200">Expert Instructors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">Learning Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
