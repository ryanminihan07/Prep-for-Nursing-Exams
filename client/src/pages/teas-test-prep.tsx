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
import { trackEvent } from "@/lib/analytics";
const teasHeroSvg = "/teas-hero.svg";

export default function TeasTestPrep() {
  const plans = [
    {
      name: "1 Month Access",
      price: "$64",
      originalPrice: "$89",
      duration: "30 Days",
      features: [
        "Full access to TEAS, NCLEX & HESI content",
        "Well detailed study guides",
        "Performance tracking", 
        "Questions and well-detailed explanations",
        "Video explanations",
        "Detailed performance analysis"
      ],
      buttonText: "Get 1 Month of Access",
      link: "/register?exam=teas-hesi&package=1-month"
    },
    {
      name: "3 Months Access",
      price: "$98",
      originalPrice: "$149",
      duration: "90 Days",
      features: [
        "Full access to TEAS, NCLEX & HESI content",
        "Well detailed study guides",
        "Performance tracking",
        "Questions and well-detailed explanations",
        "Video explanations",
        "1250+ questions with 99% accuracy prediction",
        "Live videos (maths & science)",
        "Multiple self assessments"
      ],
      buttonText: "Get 3 Months of Access",
      link: "/register?exam=teas-hesi&package=3-month",
      popular: true
    },
    {
      name: "6 Months Access",
      price: "$129",
      originalPrice: "$249",
      duration: "180 Days",
      features: [
        "Full access to TEAS, NCLEX & HESI content",
        "Everything in 3-month plan",
        "Extended access for nursing program students",
        "Priority support",
        "Unlimited practice tests",
        "Comprehensive progress tracking"
      ],
      buttonText: "Get 6 Months of Access",
      link: "/register?exam=teas-hesi&package=6-month"
    }
  ];

  const testimonials = [
    {
      name: "Maria Kate",
      role: "Nurse",
      content: "Thanks to Prep for Nursing Exams, I aced my TEAS 7 test with flying colors! Their comprehensive resources and expert guidance made all the difference. From practice exams to in-depth study materials, everything was top-notch. Highly recommended for anyone gearing up for the TEAS 7 exam!",
      avatar: "MK"
    },
    {
      name: "John Davis", 
      role: "Nursing Student",
      content: "The practice questions were exactly like the real exam. I studied for just 3 weeks and scored 89%! The video explanations really helped me understand concepts I was struggling with.",
      avatar: "JD"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              ATI TEAS
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Most Trusted TEAS 7 Practice Test Website With a Guaranteed Pass of 90% Plus!
            </p>
            
            <Link href="#pricing">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 mb-4">
                Sign Up Today
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <p className="text-gray-600">Or scroll down to check our plans</p>
          </div>

          {/* TEAS Hero Image */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-xl shadow-2xl p-4 border border-gray-200">
              <img 
                src={teasHeroSvg} 
                alt="TEAS 7 comprehensive study materials covering mathematics, science, reading, and English sections with success indicators" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pass the TEAS Exam First Time Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Pass the TEAS EXAM the First Time
          </h2>
          
          <div className="space-y-6 text-gray-700">
            <p>
              We are committed to providing students with only the best questions and explanations. That's why over 
              a million nurses have trusted us for their nursing entrance exam preparation. And now, you will have 
              the option to study using our practice questions for the TEAS TEST.
            </p>
            
            <p>
              Our practice questions include the same hallmark features that have helped so many nurses be accepted 
              to top colleges all over the United States: 100% relevant content, vivid imagery and illustrations, 
              and in-depth explanations for correct and incorrect answers.
            </p>
            
            <p>
              Written and prepared by tutors who have taken the exam before. With the assurance that questions you 
              will get from taking our practice, you will get a grasp of the actual exam.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Packages Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Premium Packages
            </h2>
            <p className="text-gray-600">
              Trusted with 24 hours support
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`bg-white ${plan.popular ? 'border-green-600 relative shadow-lg' : 'border-gray-200'}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white">
                    MOST POPULAR
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl text-gray-900">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.originalPrice && (
                      <span className="text-gray-500 line-through ml-2">{plan.originalPrice}</span>
                    )}
                    <div className="text-gray-600 mt-2">{plan.duration}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link href={plan.link}>
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                      onClick={() => trackEvent('pricing_plan_click', 'teas', plan.name, parseFloat(plan.price.replace('$', '')))}
                    >
                      {plan.buttonText}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What Our Clients Say
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-green-600 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 italic">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Badge */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm">
              <Shield className="h-8 w-8 text-green-600" />
              <div className="text-left">
                <p className="text-gray-900 font-semibold">Trusted by thousands</p>
                <p className="text-sm text-gray-600">Join over 50,000 successful students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Achieve Success in Your TEAS Test With Confidence!
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Master our comprehensive TEAS practice tests and ensure your first attempt is a triumph.
          </p>
          
          <Link href="#pricing">
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6"
              onClick={() => trackEvent('cta_click', 'teas', 'join_us_today')}
            >
              Join Us Today
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          <div className="mt-12 text-white/80">
            <p className="mb-4">Join our TEAS 7 study community and explore more customer reviews,</p>
            <p>interact with fellow students and get more free tips, free materials & help on your exam</p>
          </div>
        </div>
      </section>

      {/* Subject Details - Hidden Behind Paywall */}
      <div className="hidden">
        {/* This content is only shown after payment */}
        <section className="py-20">
          <h2>Comprehensive Subject Coverage</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3>Mathematics</h3>
              <ul>
                <li>Numbers & Operations</li>
                <li>Algebra & Functions</li>
                <li>Geometry & Measurement</li>
                <li>Data Interpretation</li>
              </ul>
            </div>
            <div>
              <h3>Science</h3>
              <ul>
                <li>Human Anatomy & Physiology</li>
                <li>Biology</li>
                <li>Chemistry</li>
                <li>Scientific Reasoning</li>
              </ul>
            </div>
            <div>
              <h3>Reading</h3>
              <ul>
                <li>Key Ideas & Details</li>
                <li>Craft & Structure</li>
                <li>Integration of Knowledge</li>
              </ul>
            </div>
            <div>
              <h3>English & Language Usage</h3>
              <ul>
                <li>Conventions of Standard English</li>
                <li>Knowledge of Language</li>
                <li>Using Language & Vocabulary</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}