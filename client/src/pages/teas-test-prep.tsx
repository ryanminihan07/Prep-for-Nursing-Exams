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
  BarChart3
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
    { name: "Mathematics", questions: "54 questions", time: "54 minutes", description: "Number and algebra, measurement and data" },
    { name: "Reading", questions: "53 questions", time: "64 minutes", description: "Key ideas and details, craft and structure" },
    { name: "Science", questions: "53 questions", time: "63 minutes", description: "Human anatomy, life science, physical science" },
    { name: "English", questions: "28 questions", time: "28 minutes", description: "Conventions of standard English, knowledge of language" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      program: "Nursing Program Applicant",
      score: "92%",
      content: "KeyStudy helped me achieve a 92% on my TEAS exam! The practice questions were incredibly similar to the actual test.",
      verified: true
    },
    {
      name: "Michael Chen", 
      program: "Pre-Nursing Student",
      score: "89%",
      content: "The detailed explanations really helped me understand concepts I was struggling with. Highly recommend!",
      verified: true
    },
    {
      name: "Jessica Rodriguez",
      program: "Nursing School Applicant",
      score: "94%",
      content: "I used KeyStudy for 3 weeks and went from failing practice tests to scoring in the 90th percentile.",
      verified: true
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
              <Award className="h-4 w-4 mr-2" />
              Most Trusted TEAS 7 Practice Test Website
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              ATI TEAS
              <span className="block text-4xl md:text-5xl mt-2">Test Preparation</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Most Trusted TEAS 7 Practice Test Website With a Guaranteed Pass Rate. 
              Prepare with confidence using our comprehensive practice questions and detailed explanations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg">
                Start TEAS Practice Now
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-green-500 hover:text-green-600 font-semibold px-8 py-4 rounded-xl">
                View Sample Questions
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-green-600">95%</div>
                <div className="text-sm font-medium text-gray-700">Pass Rate</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600">2000+</div>
                <div className="text-sm font-medium text-gray-700">Practice Questions</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-purple-600">50K+</div>
                <div className="text-sm font-medium text-gray-700">Students Helped</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-orange-600">4.9★</div>
                <div className="text-sm font-medium text-gray-700">Student Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About TEAS Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Pass the TEAS EXAM the First Time
            </h2>
            
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">
                Over a million nurses have trusted us for their nursing entrance exam preparation. And now, you will have 
                the option to study using our practice questions for the TEAS TEST.
              </p>
              
              <p className="mb-6">
                Our practice questions include the same hallmark features that have helped so many nurses be accepted 
                into nursing school. Written and prepared by tutors who have taken the exam before. With the assurance that questions you 
                encounter during your practice sessions closely mirror what you'll face on the actual TEAS exam.
              </p>
              
              <p className="mb-8">
                The Test of Essential Academic Skills (TEAS) is a standardized exam used by nursing schools to evaluate 
                applicants' academic preparedness. The current version, TEAS 7, assesses knowledge in four main areas: 
                Reading, Mathematics, Science, and English and Language Usage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAS Subjects Breakdown */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              TEAS 7 Exam Structure
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Understand each section of the TEAS exam and prepare with targeted practice questions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                    {subject.name}
                  </CardTitle>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      {subject.questions}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {subject.time}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {subject.description}
                  </CardDescription>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Practice {subject.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose KeyStudy for TEAS Prep?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform provides everything you need to excel on the TEAS exam.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              TEAS Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how our students achieved their nursing school dreams.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Badge className="bg-green-100 text-green-700">
                      Score: {testimonial.score}
                    </Badge>
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{testimonial.content}"</p>
                </CardHeader>
                <CardContent className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.program}</div>
                    </div>
                    {testimonial.verified && (
                      <div className="flex items-center text-green-600 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Ace Your TEAS Exam?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join thousands of successful nursing students who used KeyStudy to pass their TEAS exam on the first try.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg">
              Start Your TEAS Prep Today
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-green-600 font-semibold px-8 py-4 rounded-xl">
              View Pricing Plans
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Money-back guarantee</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}