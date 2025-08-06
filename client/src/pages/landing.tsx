import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Trophy, Users, Star, ArrowRight } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: BookOpen,
      title: "Comprehensive Study Materials",
      description: "Access thousands of practice questions covering all exam topics"
    },
    {
      icon: Trophy,
      title: "Track Your Progress",
      description: "Monitor your performance and identify areas for improvement"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Learn from experienced nursing educators and professionals"
    }
  ];

  const examTypes = [
    {
      name: "NCLEX-RN",
      description: "Prepare for the National Council Licensure Examination",
      questionCount: "1,000+",
      color: "bg-blue-500"
    },
    {
      name: "HESI A2",
      description: "Master the Health Education Systems, Inc. Admission Assessment",
      questionCount: "800+",
      color: "bg-purple-500"
    },
    {
      name: "ATI TEAS 7",
      description: "Excel in the Test of Essential Academic Skills",
      questionCount: "900+",
      color: "bg-green-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Nursing Student",
      content: "This platform helped me pass my NCLEX on the first try! The practice questions were spot-on.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Recent Graduate",
      content: "The detailed explanations and study guides made all the difference in my preparation.",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "RN",
      content: "I recommend this to all my students. It's comprehensive and easy to use.",
      rating: 5
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-green-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Pass Your Nursing Exams with Confidence
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Comprehensive preparation for NCLEX-RN, HESI A2, and ATI TEAS 7 exams. 
              Join thousands of successful nursing students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600">
              Our platform provides all the tools and resources for exam success
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-green-600 mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Types Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Prepare for Any Nursing Exam
            </h2>
            <p className="text-lg text-gray-600">
              Specialized content for each exam type
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {examTypes.map((exam, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
                <div className={`h-2 ${exam.color}`} />
                <CardHeader>
                  <CardTitle className="text-2xl">{exam.name}</CardTitle>
                  <CardDescription>{exam.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900">{exam.questionCount}</span>
                    <span className="text-sm text-gray-600">Practice Questions</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of successful nursing professionals
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-gray-200">
                <CardHeader>
                  <div className="flex mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-gray-700">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join over 10,000 nursing students who have achieved their dreams
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}