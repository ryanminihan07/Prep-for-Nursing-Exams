import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Star,
  ChevronRight,
  CheckCircle2,
  Users,
  Shield,
  Zap,
  BarChart3,
  Play,
  BookOpen,
  FileText,
  Video
} from "lucide-react";
import hesiHeroSvg from "@/assets/images/hesi-hero.svg";

export default function HesiA2TestPrep() {
  const plans = [
    {
      name: "1 Month Access",
      price: "$39",
      originalPrice: "$59",
      popular: false,
      features: [
        "2,500+ HESI A2 Practice Questions",
        "All 8 Subject Areas Covered",
        "Detailed Answer Explanations",
        "Performance Analytics",
        "Mobile-Friendly Platform",
        "24/7 Customer Support"
      ]
    },
    {
      name: "3 Month Access",
      price: "$79",
      originalPrice: "$129",
      popular: true,
      features: [
        "2,500+ HESI A2 Practice Questions",
        "All 8 Subject Areas Covered",
        "Detailed Answer Explanations",
        "Performance Analytics",
        "Study Plans & Schedules",
        "Mobile-Friendly Platform",
        "24/7 Customer Support",
        "Practice Exams & Simulations"
      ]
    },
    {
      name: "6 Month Access",
      price: "$129",
      originalPrice: "$249",
      popular: false,
      features: [
        "2,500+ HESI A2 Practice Questions",
        "All 8 Subject Areas Covered",
        "Detailed Answer Explanations",
        "Performance Analytics",
        "Study Plans & Schedules",
        "Mobile-Friendly Platform",
        "24/7 Customer Support",
        "Practice Exams & Simulations",
        "Priority Support",
        "Bonus Study Materials"
      ]
    }
  ];

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-brand-blue" />,
      title: "Comprehensive Coverage",
      description: "Master all 8 HESI A2 subject areas including Mathematics, Reading, Vocabulary, Grammar, Biology, Chemistry, Anatomy & Physiology, and Physics."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-brand-teal" />,
      title: "Performance Analytics",
      description: "Track your progress with detailed analytics and identify areas that need improvement to maximize your HESI A2 score."
    },
    {
      icon: <Shield className="h-8 w-8 text-brand-coral" />,
      title: "Proven Success",
      description: "Join thousands of students who have successfully passed their HESI A2 exam with our comprehensive preparation system."
    },
    {
      icon: <Users className="h-8 w-8 text-brand-blue" />,
      title: "Expert Support",
      description: "Get help from our team of nursing education experts who understand the HESI A2 exam inside and out."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      score: "92%",
      text: "The HESI A2 practice questions were incredibly similar to the actual exam. I felt so prepared!"
    },
    {
      name: "Michael Chen",
      score: "89%",
      text: "The detailed explanations helped me understand concepts I was struggling with. Highly recommended!"
    },
    {
      name: "Emily Rodriguez",
      score: "94%",
      text: "Thanks to Nursing Exams Centre, I scored in the 94th percentile on my HESI A2. Amazing platform!"
    }
  ];

  const subjects = [
    { name: "Mathematics", questions: "300+", color: "bg-brand-blue" },
    { name: "Reading Comprehension", questions: "250+", color: "bg-brand-teal" },
    { name: "Vocabulary", questions: "400+", color: "bg-brand-coral" },
    { name: "Grammar", questions: "200+", color: "bg-purple-500" },
    { name: "Biology", questions: "350+", color: "bg-green-500" },
    { name: "Chemistry", questions: "300+", color: "bg-red-500" },
    { name: "Anatomy & Physiology", questions: "450+", color: "bg-indigo-500" },
    { name: "Physics", questions: "250+", color: "bg-gray-600" }
  ];

  return (
    <div className="min-h-screen bg-brand-gray">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-gray to-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-navy mb-6">
              HESI A2
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Most Trusted HESI A2 Practice Test Website With a Guaranteed Pass of 90% Plus!
            </p>
            
            <Link href="#pricing">
              <Button size="lg" className="bg-brand-coral hover:bg-brand-coral-alt text-white text-lg px-8 py-6 mb-4">
                Sign Up Today
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <p className="text-gray-600">Or scroll down to check our plans</p>
          </div>

          {/* HESI Hero Image */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-xl shadow-2xl p-4 border border-gray-200">
              <img 
                src={hesiHeroSvg} 
                alt="HESI A2 exam preparation covering all 8 subject areas with comprehensive study materials and success tracking" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Subject Areas Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
              Complete HESI A2 Subject Coverage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Practice questions for all 8 HESI A2 subject areas with detailed explanations and performance tracking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <Card key={subject.name} className="border-2 border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 ${subject.color} rounded-lg flex items-center justify-center mb-3`}>
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-brand-navy">{subject.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-2">{subject.questions} Practice Questions</p>
                  <div className="flex items-center text-sm text-brand-teal">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span>Detailed Explanations</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
              Why Choose Our HESI A2 Prep?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to succeed on your HESI A2 exam in one comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="mb-3">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg font-semibold text-brand-navy">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              Choose Your HESI A2 Prep Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All plans include full access to 2,500+ practice questions, detailed explanations, and performance analytics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative border-2 ${plan.popular ? 'border-brand-coral shadow-2xl transform scale-105' : 'border-gray-200'} hover:shadow-lg transition-all`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-brand-coral text-white px-4 py-2 text-sm font-medium">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-brand-navy mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-brand-navy">{plan.price}</span>
                    <span className="text-lg text-gray-500 line-through ml-2">{plan.originalPrice}</span>
                  </div>
                  <CardDescription className="text-gray-600">
                    Complete HESI A2 preparation with all premium features
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-brand-teal mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/register?plan=${plan.name.toLowerCase().replace(/\s+/g, '-')}&price=${plan.price.replace('$', '')}`}>
                    <Button 
                      className={`w-full py-6 text-lg font-semibold ${
                        plan.popular 
                          ? 'bg-brand-coral hover:bg-brand-coral-alt text-white' 
                          : 'bg-brand-blue hover:bg-brand-blue-alt text-white'
                      }`}
                    >
                      Get {plan.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our HESI A2 preparation helped students achieve their nursing school goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <Badge className="ml-3 bg-brand-teal text-white">
                      {testimonial.score}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold text-brand-navy">{testimonial.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-brand-teal">2,500+</div>
              <div className="text-lg opacity-90">Practice Questions</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-brand-coral">90%+</div>
              <div className="text-lg opacity-90">Success Rate</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-brand-teal">50,000+</div>
              <div className="text-lg opacity-90">Students Helped</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2 text-brand-coral">8</div>
              <div className="text-lg opacity-90">Subject Areas</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}