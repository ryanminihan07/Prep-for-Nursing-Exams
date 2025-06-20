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
  BarChart3,
  Stethoscope,
  Heart,
  Activity
} from "lucide-react";

export default function NgnNclexRn() {
  const features = [
    {
      icon: Brain,
      title: "Next Generation NCLEX (NGN)",
      description: "Practice with the latest NGN format including case studies and clinical judgment questions"
    },
    {
      icon: Activity,
      title: "Clinical Judgment Model",
      description: "Master the 6-step clinical judgment measurement model used in NGN"
    },
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description: "Detailed performance tracking across all NCLEX categories and competencies"
    },
    {
      icon: Target,
      title: "Adaptive Testing",
      description: "Questions adjust based on your performance, just like the real NCLEX"
    },
    {
      icon: FileText,
      title: "Detailed Rationales",
      description: "In-depth explanations for every answer choice with nursing fundamentals"
    },
    {
      icon: Award,
      title: "95.8% Pass Rate",
      description: "Proven track record with thousands of successful NCLEX candidates"
    }
  ];

  const categories = [
    { 
      name: "Safe and Effective Care Environment", 
      percentage: "20-26%", 
      topics: ["Management of Care", "Safety and Infection Control"],
      color: "from-blue-500 to-blue-600"
    },
    { 
      name: "Health Promotion and Maintenance", 
      percentage: "6-12%", 
      topics: ["Growth and Development", "Prevention and Early Detection"],
      color: "from-green-500 to-green-600"
    },
    { 
      name: "Psychosocial Integrity", 
      percentage: "6-12%", 
      topics: ["Coping and Adaptation", "Psychosocial Adaptation"],
      color: "from-purple-500 to-purple-600"
    },
    { 
      name: "Physiological Integrity", 
      percentage: "38-62%", 
      topics: ["Basic Care and Comfort", "Pharmacological Therapies", "Reduction of Risk Potential", "Physiological Adaptation"],
      color: "from-red-500 to-red-600"
    }
  ];

  const testimonials = [
    {
      name: "Amanda Davis",
      credential: "RN, BSN",
      location: "Texas",
      content: "KeyStudy's NGN practice questions were exactly what I needed. I passed NCLEX-RN with 75 questions!",
      rating: 5,
      verified: true,
      passStatus: "PASSED"
    },
    {
      name: "Marcus Johnson", 
      credential: "RN",
      location: "California",
      content: "The clinical judgment questions really prepared me for the new NCLEX format. Highly recommend!",
      rating: 5,
      verified: true,
      passStatus: "PASSED"
    },
    {
      name: "Elena Rodriguez",
      credential: "RN, MSN",
      location: "Florida",
      content: "As a nursing instructor, I recommend KeyStudy to all my students. The quality is outstanding.",
      rating: 5,
      verified: true,
      passStatus: "EDUCATOR"
    }
  ];

  const ngnFeatures = [
    {
      title: "Case Study Questions",
      description: "Multi-part questions based on realistic patient scenarios"
    },
    {
      title: "Clinical Judgment Items",
      description: "Questions designed to test your clinical reasoning skills"
    },
    {
      title: "Interactive Question Types",
      description: "Drag-and-drop, hotspot, and matrix questions"
    },
    {
      title: "Bowtie Questions",
      description: "Complex scenarios testing cause, intervention, and outcome analysis"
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
                NGN NCLEX-RN is your <span className="text-warning text-lowercase">key</span> to <span className="text-warning text-lowercase">nursing</span> licensure
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white">Master the Next Generation NCLEX with clinical judgment practice</p>
              
              <div className="">
                <ul className="list-inline">
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0s' }}>
                    <div className="card l-bg-cherry">
                      <Link href="#safe-care">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">SAFE CARE</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.2s' }}>
                    <div className="card l-bg-green-dark">
                      <Link href="#health-promotion">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">HEALTH PROMOTION</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.4s' }}>
                    <div className="card l-bg-blue">
                      <Link href="#psychosocial">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">PSYCHOSOCIAL</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.6s' }}>
                    <div className="card l-bg-orange">
                      <Link href="#physiological">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">PHYSIOLOGICAL</span>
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
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">95.8%</div>
                  <div className="text-sm font-medium text-white opacity-90">First-Time Pass Rate</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">3500+</div>
                  <div className="text-sm font-medium text-white opacity-90">NCLEX Questions</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">75K+</div>
                  <div className="text-sm font-medium text-white opacity-90">Nurses Trained</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">4.9★</div>
                  <div className="text-sm font-medium text-white opacity-90">Student Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NGN Information Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Master the Next Generation NCLEX
            </h2>
            
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">
                The Next Generation NCLEX (NGN) represents a significant evolution in nursing licensure examination. 
                Our comprehensive preparation platform helps you master the new question formats and clinical judgment model.
              </p>
              
              <p className="mb-6">
                With over 75,000 nurses successfully passing their NCLEX using our platform, we understand what it takes 
                to succeed. Our NGN-specific content includes case studies, clinical judgment items, and the interactive 
                question types you'll encounter on test day.
              </p>
              
              <p className="mb-8">
                The NGN focuses on measuring clinical judgment through a six-step process: recognize cues, analyze cues, 
                prioritize hypotheses, generate solutions, take actions, and evaluate outcomes. Our practice questions 
                are designed around this framework to ensure you're fully prepared.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NGN Question Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Next Generation Question Types
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Practice with the exact question formats you'll see on the NGN NCLEX-RN exam.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {ngnFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Heart className="h-6 w-6 text-red-600" />
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {feature.description}
                  </CardDescription>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    Practice {feature.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* NCLEX Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              NCLEX-RN Test Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Master all four main categories tested on the NCLEX-RN examination.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {categories.map((category, index) => (
              <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${category.color}`}></div>
                <CardHeader className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg font-bold">{category.name}</CardTitle>
                    <Badge className="bg-gray-100 text-gray-700">
                      {category.percentage}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {category.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">
                    Practice Questions
                  </Button>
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
              Why KeyStudy for NCLEX Success?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform provides everything you need to pass the NCLEX-RN on your first attempt.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              NCLEX Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of nurses who achieved their dreams with KeyStudy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Badge className={`${
                      testimonial.passStatus === 'PASSED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {testimonial.passStatus}
                    </Badge>
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{testimonial.content}"</p>
                </CardHeader>
                <CardContent className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.credential}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">{testimonial.location}</div>
                      {testimonial.verified && (
                        <div className="flex items-center text-green-600 text-xs mt-1">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your NCLEX Success Journey
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join 75,000+ nurses who passed their NCLEX using KeyStudy. Get access to NGN questions, 
            clinical judgment practice, and comprehensive study tools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg">
              Begin NCLEX Preparation
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-xl">
              View Success Stories
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Pass guarantee</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}