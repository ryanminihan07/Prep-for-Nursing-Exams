import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Star, Users, BookOpen, Trophy, ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">+</span>
              </div>
              <span className="text-xl font-bold text-gray-900">PrepForNursingExams</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Sign In to Continue
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            🏥 #1 Nursing Exam Preparation Platform
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Master Your <span className="text-blue-600">NCLEX</span>, <span className="text-green-600">TEAS</span> & <span className="text-purple-600">HESI</span> Exams
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of nursing students who have successfully passed their exams with our comprehensive study materials and practice tests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4"
              onClick={() => window.location.href = '/api/login'}
            >
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-blue mb-2">50,000+</div>
              <div className="text-gray-600">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-teal mb-2">95%</div>
              <div className="text-gray-600">Pass Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-coral mb-2">10,000+</div>
              <div className="text-gray-600">Practice Questions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to succeed in your nursing exams, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards */}
            <Card className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-brand-blue mb-2" />
                <CardTitle className="text-brand-navy">Comprehensive Study Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Access detailed study guides, video lectures, and interactive content for NCLEX, TEAS, and HESI exams.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Trophy className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle>Practice Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Take realistic practice exams with detailed explanations and performance analytics to track your progress.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle>Expert Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Learn from experienced nursing professionals and get personalized guidance throughout your journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Pass Your Nursing Exams?</h2>
          <p className="text-xl mb-8 opacity-90">
            Sign in to access premium study materials and start your path to success.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-4"
            onClick={() => window.location.href = '/api/login'}
          >
            Sign In Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">+</span>
              </div>
              <span className="text-lg font-bold">PrepForNursingExams</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering nursing students to achieve their dreams.
            </p>
            <p className="text-sm text-gray-500">
              © 2025 PrepForNursingExams. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}