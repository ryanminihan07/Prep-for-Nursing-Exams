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
  Calculator,
  Beaker,
  BookText,
  Heart,
  Award,
  Brain,
  FileText,
  BarChart3,
  GraduationCap
} from "lucide-react";

export default function HesiTestPrep() {
  const subjects = [
    {
      name: "Mathematics",
      icon: Calculator,
      questions: "55 questions",
      time: "50 minutes",
      description: "Basic math operations, fractions, decimals, percentages, and conversions",
      color: "from-blue-500 to-blue-600",
      topics: ["Basic Operations", "Fractions & Decimals", "Percentages", "Unit Conversions", "Algebra"]
    },
    {
      name: "Reading Comprehension", 
      icon: BookText,
      questions: "55 questions",
      time: "60 minutes",
      description: "Reading passages, main ideas, supporting details, and inferences",
      color: "from-green-500 to-green-600",
      topics: ["Main Ideas", "Supporting Details", "Inferences", "Context Clues", "Vocabulary"]
    },
    {
      name: "Vocabulary & General Knowledge",
      icon: BookOpen,
      questions: "55 questions", 
      time: "50 minutes",
      description: "Medical terminology, healthcare vocabulary, and general knowledge",
      color: "from-purple-500 to-purple-600",
      topics: ["Medical Terms", "Healthcare Vocabulary", "Word Origins", "Definitions", "Synonyms"]
    },
    {
      name: "Grammar",
      icon: FileText,
      questions: "55 questions",
      time: "50 minutes", 
      description: "Grammar rules, sentence structure, punctuation, and usage",
      color: "from-orange-500 to-orange-600",
      topics: ["Parts of Speech", "Sentence Structure", "Punctuation", "Verb Tenses", "Usage"]
    },
    {
      name: "Biology",
      icon: Heart,
      questions: "30 questions",
      time: "25 minutes",
      description: "Cellular biology, genetics, evolution, and biological systems",
      color: "from-red-500 to-red-600", 
      topics: ["Cell Biology", "Genetics", "Evolution", "Body Systems", "Ecology"]
    },
    {
      name: "Chemistry",
      icon: Beaker,
      questions: "30 questions",
      time: "25 minutes",
      description: "Atomic structure, chemical reactions, acids/bases, and biochemistry",
      color: "from-teal-500 to-teal-600",
      topics: ["Atomic Structure", "Chemical Bonds", "Reactions", "Acids & Bases", "Biochemistry"]
    },
    {
      name: "Anatomy & Physiology",
      icon: Heart,
      questions: "30 questions", 
      time: "25 minutes",
      description: "Human body systems, organs, tissues, and physiological processes",
      color: "from-pink-500 to-pink-600",
      topics: ["Body Systems", "Organs & Tissues", "Homeostasis", "Physiology", "Medical Terms"]
    },
    {
      name: "Physics",
      icon: Target,
      questions: "30 questions",
      time: "50 minutes", 
      description: "Motion, forces, energy, waves, and basic physics principles",
      color: "from-indigo-500 to-indigo-600",
      topics: ["Motion & Forces", "Energy", "Waves & Sound", "Light", "Electricity"]
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "Adaptive Practice",
      description: "Questions adjust to your skill level for optimal learning progression"
    },
    {
      icon: Clock,
      title: "Timed Simulations", 
      description: "Practice with real HESI A2 timing to build test-day confidence"
    },
    {
      icon: BarChart3,
      title: "Performance Tracking",
      description: "Detailed analytics showing your progress across all subjects"
    },
    {
      icon: Target,
      title: "Focused Study Plans",
      description: "Personalized study schedules based on your strengths and weaknesses"
    },
    {
      icon: FileText,
      title: "Comprehensive Explanations",
      description: "Detailed rationales for every question with learning objectives"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "92% of our students improve their HESI A2 scores significantly"
    }
  ];

  const testimonials = [
    {
      name: "Jennifer Walsh",
      program: "Nursing Program Candidate",
      score: "89%",
      content: "nursingexamscenter helped me improve my HESI A2 score from 72% to 89%! The math section practice was especially helpful.",
      verified: true,
      improvement: "+17 points"
    },
    {
      name: "David Martinez",
      program: "Pre-Nursing Student", 
      score: "91%",
      content: "The vocabulary section was my weakness, but after using nursingexamscenter for 3 weeks, I scored 91% overall!",
      verified: true,
      improvement: "+22 points"
    },
    {
      name: "Ashley Thompson",
      program: "ADN Program Applicant",
      score: "94%",
      content: "Amazing platform! The science sections were exactly like the real exam. Highly recommend to everyone.",
      verified: true,
      improvement: "+19 points"
    }
  ];

  const studyTips = [
    {
      title: "Start Early",
      description: "Begin studying at least 4-6 weeks before your exam date"
    },
    {
      title: "Focus on Weak Areas", 
      description: "Spend extra time on subjects where you score lowest"
    },
    {
      title: "Practice Daily",
      description: "Consistent daily practice is more effective than cramming"
    },
    {
      title: "Take Timed Tests",
      description: "Simulate real exam conditions with our timed practice tests"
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
                HESI A2 is your <span className="text-warning text-lowercase">key</span> to <span className="text-warning text-lowercase">nursing program</span> admission
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white">Master all eight subject areas with realistic questions and detailed explanations</p>
              
              <div className="">
                <ul className="list-inline">
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0s' }}>
                    <div className="card l-bg-cherry">
                      <Link href="#mathematics">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">MATHEMATICS</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.2s' }}>
                    <div className="card l-bg-green-dark">
                      <Link href="#science">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">SCIENCE</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.4s' }}>
                    <div className="card l-bg-blue">
                      <Link href="#reading">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">READING</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </li>
                  <li className="list-inline-item animate__slideLeftSlightly" style={{ animationDelay: '0.6s' }}>
                    <div className="card l-bg-orange">
                      <Link href="#grammar">
                        <div className="card-statistic-3 p-3">
                          <div className="card-icon card-icon-large"></div>
                          <div className="">
                            <span className="card-title mb-0">GRAMMAR</span>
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
                  <div className="text-2xl md:text-3xl font-bold text-white">92%</div>
                  <div className="text-sm font-medium text-white opacity-90">Score Improvement</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">1500+</div>
                  <div className="text-sm font-medium text-white opacity-90">Practice Questions</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">25K+</div>
                  <div className="text-sm font-medium text-white opacity-90">Students Helped</div>
                </div>
                <div className="p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg">
                  <div className="text-2xl md:text-3xl font-bold text-white">4.8★</div>
                  <div className="text-sm font-medium text-white opacity-90">Student Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About HESI A2 Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Master the HESI Admissions Assessment
            </h2>
            
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">
                The Health Education Systems Incorporated (HESI) Admissions Assessment, also known as HESI A2, 
                is a crucial entrance exam for nursing and health science programs across the United States.
              </p>
              
              <p className="mb-6">
                Our comprehensive HESI A2 preparation platform has helped over 25,000 students achieve their nursing 
                school dreams. With an average score improvement of 92%, our students consistently outperform the 
                national average across all eight subject areas.
              </p>
              
              <p className="mb-8">
                The HESI A2 evaluates academic readiness in essential subjects including Mathematics, Reading Comprehension, 
                Vocabulary, Grammar, Biology, Chemistry, Anatomy & Physiology, and Physics. Success on this exam is 
                often a determining factor for nursing program admission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HESI Subjects Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              HESI A2 Subject Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Master all eight sections of the HESI A2 with targeted practice questions and comprehensive study materials.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-200">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${subject.color}`}></div>
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${subject.color} rounded-xl flex items-center justify-center mb-4`}>
                    <subject.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-bold">{subject.name}</CardTitle>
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
                  <CardDescription className="text-gray-600 mb-4 text-sm">
                    {subject.description}
                  </CardDescription>
                  <div className="space-y-1 mb-4">
                    {subject.topics.slice(0, 3).map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center gap-2 text-xs text-gray-500">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white text-sm">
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
              Why Choose KeyStudy for HESI A2?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our proven methodology has helped thousands of students achieve their target HESI A2 scores.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                  <feature.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Study Tips Section */}
      <section className="py-20 bg-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              HESI A2 Study Tips
            </h2>
            <p className="text-xl text-gray-600">
              Expert recommendations for maximizing your HESI A2 preparation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {studyTips.map((tip, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <CardTitle className="text-lg font-bold">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {tip.description}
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
              HESI A2 Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Real students, real results, real success stories.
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
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-700 mb-1">
                        Score: {testimonial.score}
                      </Badge>
                      <div className="text-xs text-green-600 font-medium">
                        {testimonial.improvement}
                      </div>
                    </div>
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
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Ace Your HESI A2?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join 25,000+ students who improved their HESI A2 scores with KeyStudy. 
            Start your journey to nursing school admission today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg">
              Start HESI A2 Prep Now
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold px-8 py-4 rounded-xl">
              View All Subjects
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No commitment required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>Score improvement guarantee</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}