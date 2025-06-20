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
  Heart,
  Brain,
  Users,
  Stethoscope,
  Award,
  FileText,
  BarChart3,
  GraduationCap,
  Activity,
  Microscope,
  Pill,
  Baby
} from "lucide-react";

export default function NursingSchoolExams() {
  const examCategories = [
    {
      name: "Fundamentals of Nursing",
      icon: Stethoscope,
      description: "Basic nursing principles, patient care, safety, and professional standards",
      color: "from-blue-500 to-blue-600",
      questions: "500+",
      topics: ["Nursing Process", "Patient Safety", "Infection Control", "Documentation", "Ethics"]
    },
    {
      name: "Medical-Surgical Nursing",
      icon: Heart,
      description: "Adult health conditions, surgical care, and medical management",
      color: "from-red-500 to-red-600", 
      questions: "800+",
      topics: ["Cardiovascular", "Respiratory", "Gastrointestinal", "Neurological", "Endocrine"]
    },
    {
      name: "Pharmacology",
      icon: Pill,
      description: "Drug actions, interactions, calculations, and medication administration",
      color: "from-green-500 to-green-600",
      questions: "600+", 
      topics: ["Drug Classifications", "Dosage Calculations", "Side Effects", "Interactions", "Administration"]
    },
    {
      name: "Pediatric Nursing",
      icon: Baby,
      description: "Child health, growth and development, and pediatric care",
      color: "from-pink-500 to-pink-600",
      questions: "400+",
      topics: ["Growth & Development", "Immunizations", "Common Disorders", "Family-Centered Care", "Safety"]
    },
    {
      name: "Maternal Health",
      icon: Heart,
      description: "Pregnancy, labor, delivery, and postpartum care",
      color: "from-purple-500 to-purple-600",
      questions: "350+",
      topics: ["Prenatal Care", "Labor & Delivery", "Postpartum", "Newborn Care", "Complications"]
    },
    {
      name: "Mental Health Nursing",
      icon: Brain,
      description: "Psychiatric conditions, therapeutic communication, and mental health care",
      color: "from-indigo-500 to-indigo-600",
      questions: "300+",
      topics: ["Therapeutic Communication", "Psychiatric Disorders", "Medications", "Crisis Intervention", "Legal Issues"]
    },
    {
      name: "Community Health",
      icon: Users,
      description: "Public health, health promotion, and community-based care",
      color: "from-teal-500 to-teal-600",
      questions: "250+",
      topics: ["Health Promotion", "Disease Prevention", "Epidemiology", "Community Assessment", "Health Education"]
    },
    {
      name: "Pathophysiology",
      icon: Microscope,
      description: "Disease processes, cellular changes, and body system alterations",
      color: "from-orange-500 to-orange-600",
      questions: "450+",
      topics: ["Cellular Pathology", "Inflammation", "Immunity", "Genetics", "System Disorders"]
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Exam-Specific Content",
      description: "Questions tailored to specific nursing school exam formats and requirements"
    },
    {
      icon: Brain,
      title: "Critical Thinking Focus",
      description: "Questions designed to develop clinical reasoning and decision-making skills"
    },
    {
      icon: Clock,
      title: "Flexible Study Schedule",
      description: "Study at your own pace with 24/7 access to all materials"
    },
    {
      icon: BarChart3,
      title: "Progress Monitoring",
      description: "Track your improvement across all nursing subjects and topics"
    },
    {
      icon: FileText,
      title: "Comprehensive Explanations",
      description: "Detailed rationales linking theory to clinical practice"
    },
    {
      icon: Award,
      title: "Proven Success",
      description: "94% of students report improved exam performance after using our platform"
    }
  ];

  const schoolTypes = [
    {
      name: "Associate Degree (ADN)",
      duration: "2-3 years",
      description: "Community college and technical school nursing programs",
      examFocus: ["Fundamentals", "Med-Surg", "Pharmacology", "Mental Health"]
    },
    {
      name: "Bachelor's Degree (BSN)", 
      duration: "4 years",
      description: "University-based nursing programs with broader scope",
      examFocus: ["All Core Subjects", "Research", "Leadership", "Community Health"]
    },
    {
      name: "Accelerated BSN",
      duration: "12-18 months", 
      description: "Intensive programs for students with previous degrees",
      examFocus: ["Intensive Clinical", "Advanced Practice", "Leadership", "Research"]
    },
    {
      name: "LPN/LVN Programs",
      duration: "12-18 months",
      description: "Practical/vocational nursing programs",
      examFocus: ["Basic Nursing Skills", "Pharmacology", "Patient Care", "Legal Issues"]
    }
  ];

  const testimonials = [
    {
      name: "Maria Gonzalez",
      program: "BSN Student, University of Texas",
      content: "KeyStudy helped me pass all my nursing school exams with flying colors. The pharmacology questions were especially helpful!",
      rating: 5,
      verified: true,
      improvement: "GPA increased from 3.2 to 3.8"
    },
    {
      name: "James Wilson",
      program: "ADN Student, Community College",
      content: "The medical-surgical nursing questions saved me. I went from failing to getting A's on my exams.",
      rating: 5,
      verified: true,
      improvement: "Failed to A grade"
    },
    {
      name: "Sarah Kim",
      program: "Accelerated BSN Student",
      content: "With the intensive pace of my program, KeyStudy was essential. The explanations helped me understand concepts quickly.",
      rating: 5,
      verified: true,
      improvement: "Top 10% of class"
    }
  ];

  const studyStrategies = [
    {
      title: "Active Recall",
      description: "Test yourself frequently instead of just re-reading notes",
      icon: Brain
    },
    {
      title: "Spaced Repetition",
      description: "Review material at increasing intervals for long-term retention",
      icon: Clock
    },
    {
      title: "Clinical Application",
      description: "Connect theoretical knowledge to real patient scenarios",
      icon: Stethoscope
    },
    {
      title: "Group Study",
      description: "Collaborate with classmates to discuss complex concepts",
      icon: Users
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
                Nursing test banks are your <span className="text-warning text-lowercase">key</span> to <span className="text-warning text-lowercase">exam success</span>
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white">Excel in all your nursing school exams with comprehensive question banks</p>
              
              <div className="">
                <ul className="list-inline">
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0s' }}>
                    <div className="card l-bg-cherry">
                      <Link href="#fundamentals">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">FUNDAMENTALS</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.2s' }}>
                    <div className="card l-bg-green-dark">
                      <Link href="#med-surg">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">MED-SURG</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.4s' }}>
                    <div className="card l-bg-blue">
                      <Link href="#pharmacology">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">PHARMACOLOGY</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.6s' }}>
                    <div className="card l-bg-orange">
                      <Link href="#pediatrics">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">PEDIATRICS</span>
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
                  <div className="text-2xl md:text-3xl font-bold text-white">94%</div>
                  <div className="text-sm font-medium text-white opacity-90">Success Rate</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">3500+</div>
                  <div className="text-sm font-medium text-white opacity-90">Practice Questions</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">100K+</div>
                  <div className="text-sm font-medium text-white opacity-90">Nursing Students</div>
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

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Your Partner in Nursing School Success
            </h2>
            
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">
                Nursing school is challenging, but you don't have to face it alone. Our comprehensive platform 
                provides everything you need to excel in your nursing education, from fundamentals to advanced practice.
              </p>
              
              <p className="mb-6">
                With over 100,000 nursing students using our platform, we understand the unique challenges you face. 
                Our question banks are developed by experienced nursing educators and practicing nurses to ensure 
                you're prepared for both classroom exams and clinical practice.
              </p>
              
              <p className="mb-8">
                Whether you're in an ADN, BSN, or accelerated program, our adaptive learning technology personalizes 
                your study experience to focus on areas where you need the most improvement, helping you build 
                confidence and clinical reasoning skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nursing Subjects Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Master All Nursing Subjects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive question banks covering every major nursing subject area in your curriculum.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {examCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color}`}></div>
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-4`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-bold">{category.name}</CardTitle>
                  <Badge className="w-fit bg-gray-100 text-gray-700">
                    {category.questions} questions
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4 text-sm">
                    {category.description}
                  </CardDescription>
                  <div className="space-y-1 mb-4">
                    {category.topics.slice(0, 3).map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center gap-2 text-xs text-gray-500">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white text-sm">
                    Study {category.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Types Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Support for All Nursing Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored content and study plans for different types of nursing education programs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolTypes.map((school, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">{school.name}</CardTitle>
                  <Badge className="w-fit bg-blue-100 text-blue-700">
                    {school.duration}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {school.description}
                  </CardDescription>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-900">Exam Focus:</div>
                    {school.examFocus.map((focus, focusIndex) => (
                      <div key={focusIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {focus}
                      </div>
                    ))}
                  </div>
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
              Why Nursing Students Choose KeyStudy
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Features designed specifically for nursing education success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Study Strategies Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proven Study Strategies
            </h2>
            <p className="text-xl text-gray-600">
              Evidence-based learning techniques for nursing school success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studyStrategies.map((strategy, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <strategy.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-bold">{strategy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {strategy.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nursing Student Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Real students achieving real results in their nursing programs.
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
                    {testimonial.verified && (
                      <div className="flex items-center text-green-600 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{testimonial.content}"</p>
                </CardHeader>
                <CardContent className="pt-4 border-t">
                  <div className="space-y-2">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.program}</div>
                    <Badge className="bg-green-100 text-green-700 text-xs">
                      {testimonial.improvement}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Excel in Every Nursing School Exam
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join 100,000+ nursing students who are achieving academic success with KeyStudy. 
            Start your journey to becoming an exceptional nurse today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg">
              Start Your Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-xl">
              Explore All Subjects
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>All subjects included</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Academic success guarantee</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}