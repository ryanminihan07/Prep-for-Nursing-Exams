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
  Video,
  Clock,
  LineChart,
  Brain
} from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";


export default function HesiA2TestPrep() {
  const plans = [
    {
      name: "1 Month Access",
      price: `$${PRODUCT_PRICING.HESI['1-month'].price / 100}`,
      originalPrice: "$79",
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
      price: `$${PRODUCT_PRICING.HESI['3-month'].price / 100}`,
      originalPrice: "$149",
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
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: "Comprehensive Coverage",
      description: "Master all 8 HESI A2 subject areas including Mathematics, Reading, Vocabulary, Grammar, Biology, Chemistry, Anatomy & Physiology, and Physics."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-green-600" />,
      title: "Performance Analytics",
      description: "Track your progress with detailed analytics and identify areas that need improvement to maximize your HESI A2 score."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Proven Success",
      description: "Join thousands of students who have successfully passed their HESI A2 exam with our comprehensive preparation system."
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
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
    { name: "Mathematics", questions: "300+", color: "bg-green-600" },
    { name: "Reading Comprehension", questions: "250+", color: "bg-green-600" },
    { name: "Vocabulary", questions: "400+", color: "bg-green-600" },
    { name: "Grammar", questions: "200+", color: "bg-green-600" },
    { name: "Biology", questions: "350+", color: "bg-green-600" },
    { name: "Chemistry", questions: "300+", color: "bg-green-600" },
    { name: "Anatomy & Physiology", questions: "450+", color: "bg-green-600" },
    { name: "Physics", questions: "250+", color: "bg-green-600" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              HESI A2
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Most Trusted HESI A2 Practice Test Website With a Guaranteed Pass of 90% Plus!
            </p>
            
            <Link href="#pricing">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 mb-4">
                Sign Up Today
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <p className="text-gray-600">Or scroll down to check our plans</p>
          </div>


        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our HESI A2 Prep?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to succeed on your HESI A2 exam in one comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:shadow-lg transition-shadow bg-white">
                <CardHeader className="pb-3">
                  <div className="mb-3">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Analytics Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dashboard Analytics Preview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience our comprehensive HESI A2 progress tracking system
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg text-green-600 mb-2">Study Progress Dashboard</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Track your HESI A2 preparation with detailed analytics
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Subject Performance</h4>
                  <p className="text-gray-600">
                    Monitor your progress across all 8 HESI A2 subject areas with detailed performance metrics.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Study Insights</h4>
                  <p className="text-gray-600">
                    Get personalized recommendations based on your strengths and areas for improvement.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Pass Prediction</h4>
                  <p className="text-gray-600">
                    Estimate your likelihood of passing the HESI A2 based on your practice performance.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Studying Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">HESI A2 Progress</h4>
                    <Badge className="bg-green-600 text-white">Excellent</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-3 rounded">
                      <div className="text-2xl font-bold text-green-600">1,247</div>
                      <div className="text-sm text-gray-600">Questions Completed</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded">
                      <div className="text-2xl font-bold text-blue-600">85%</div>
                      <div className="text-sm text-gray-600">Overall Score</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Math</span>
                      <span className="text-green-600">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Anatomy & Physiology</span>
                      <span className="text-yellow-600">74%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{width: '74%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Question Interface Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Question Interface Preview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Practice with our realistic HESI A2 question format
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Question 8 of 30</span>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-600" />
                      <span className="text-sm text-gray-600">03:42</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                    <p className="text-black font-medium text-sm">
                      What is the primary function of the mitochondria in a cell?
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                      <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs">A</span>
                      </div>
                      <span className="text-sm text-black">Protein synthesis</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded bg-green-100 border border-green-300">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">B</span>
                      </div>
                      <span className="text-sm text-black">Energy production</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                      <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs">C</span>
                      </div>
                      <span className="text-sm text-black">Cell division</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-green-600 mb-2">Practice with Real HESI A2 Questions</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                2,500+ authentic practice questions across all subjects
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Subject-Specific Questions</h4>
                  <p className="text-gray-600">
                    Practice questions tailored to each of the 8 HESI A2 subject areas with detailed explanations.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Timed Practice</h4>
                  <p className="text-gray-600">
                    Simulate real exam conditions with timed practice sessions and instant feedback.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Detailed Explanations</h4>
                  <p className="text-gray-600">
                    Understand the reasoning behind each answer with comprehensive explanations and study tips.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Start Practicing
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Report Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg text-green-600 mb-2">Comprehensive Performance Analysis</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Get detailed insights into your HESI A2 readiness
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Subject Breakdown</h4>
                  <p className="text-gray-600">
                    See your performance across all 8 subject areas with targeted improvement recommendations.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Peer Comparison</h4>
                  <p className="text-gray-600">
                    Compare your scores with thousands of other HESI A2 test takers nationwide.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Study Recommendations</h4>
                  <p className="text-gray-600">
                    Get personalized study plans based on your strengths and areas for improvement.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    View Performance Report
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">HESI A2 Report</h4>
                    <Badge className="bg-green-600 text-white">Ready</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">85%</div>
                      <div className="text-xs text-gray-600">Pass Likelihood</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">2,247</div>
                      <div className="text-xs text-gray-600">Questions Done</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">78th</div>
                      <div className="text-xs text-gray-600">Percentile</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Strongest: Math</span>
                        <span className="text-green-600">94%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-green-600 h-1.5 rounded-full" style={{width: '94%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Focus: English</span>
                        <span className="text-red-600">65%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-red-500 h-1.5 rounded-full" style={{width: '65%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Report Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Performance Report Preview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get comprehensive reports on your HESI A2 study progress
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">Weekly Performance Report</h4>
                    <Badge className="bg-green-600 text-white">Week 3</Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">156</div>
                      <div className="text-xs text-gray-600">Questions Done</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">85%</div>
                      <div className="text-xs text-gray-600">Avg Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">78th</div>
                      <div className="text-xs text-gray-600">Percentile</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Strongest: Math</span>
                        <span className="text-green-600">94%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-green-600 h-1.5 rounded-full" style={{width: '94%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Focus: English</span>
                        <span className="text-red-600">65%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-red-500 h-1.5 rounded-full" style={{width: '65%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-green-600 mb-2">Comprehensive Progress Reports</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Weekly and monthly performance summaries
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Detailed Score Analysis</h4>
                  <p className="text-gray-600">
                    Get in-depth breakdowns of your performance across all HESI A2 subjects with trend analysis.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Strength & Weakness Identification</h4>
                  <p className="text-gray-600">
                    Automatically identify your strongest subjects and areas that need more focused study time.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Comparative Rankings</h4>
                  <p className="text-gray-600">
                    See how you rank against other HESI A2 test takers with percentile scoring and benchmarks.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    View Sample Report
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Dashboard Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Performance Dashboard Preview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time tracking of your HESI A2 study progress
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-black">Performance Dashboard</h4>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Live</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-2 rounded text-center">
                      <div className="text-sm font-bold text-blue-600">Math</div>
                      <div className="text-xs text-gray-600">94%</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-2 rounded text-center">
                      <div className="text-sm font-bold text-green-600">Science</div>
                      <div className="text-xs text-gray-600">88%</div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-2 rounded text-center">
                      <div className="text-sm font-bold text-yellow-600">Reading</div>
                      <div className="text-xs text-gray-600">76%</div>
                    </div>
                    <div className="bg-gradient-to-br from-red-50 to-red-100 p-2 rounded text-center">
                      <div className="text-sm font-bold text-red-600">English</div>
                      <div className="text-xs text-gray-600">65%</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Weekly Goal</span>
                      <span className="text-green-600">8/10 hrs</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '80%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs mt-3">
                      <span>Streak: 12 days</span>
                      <span className="text-blue-600">Next milestone: 15 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg text-green-600 mb-2">Real-Time Performance Dashboard</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Monitor your HESI A2 study progress in real-time
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Live Score Tracking</h4>
                  <p className="text-gray-600">
                    Watch your scores improve in real-time across all 8 HESI A2 subjects with instant feedback.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Study Goals & Streaks</h4>
                  <p className="text-gray-600">
                    Set weekly study goals and maintain learning streaks to stay motivated and on track.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Visual Progress Maps</h4>
                  <p className="text-gray-600">
                    See your improvement journey with color-coded subject performance and milestone tracking.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    View Live Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Analytics Dashboard */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Performance Analytics Dashboard
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI-powered insights for optimized HESI A2 preparation
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg text-green-600 mb-2">Advanced Performance Analytics</h3>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Deep insights into your HESI A2 preparation strategy
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Predictive Analytics</h4>
                  <p className="text-gray-600">
                    Advanced algorithms predict your HESI A2 pass probability based on your current performance trends.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Learning Pattern Analysis</h4>
                  <p className="text-gray-600">
                    Understand your optimal study times, question types, and learning patterns for maximum efficiency.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Weakness Detection</h4>
                  <p className="text-gray-600">
                    Identify specific topics and question types that need more focus with AI-powered analysis.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/register?exam=hesi">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                    Access Analytics
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-xl p-8" style={{ backgroundColor: '#F7EAEA' }}>
              <div className="aspect-video bg-white rounded-lg p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-black">Analytics Dashboard</h4>
                    <Badge className="bg-blue-600 text-white">AI Powered</Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded border-l-4 border-green-500">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">Pass Prediction</span>
                        <span className="text-lg font-bold text-green-600">89%</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">↑ 4% from last week</div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded border-l-4 border-blue-500">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">Study Efficiency</span>
                        <span className="text-lg font-bold text-blue-600">92%</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Optimal study pattern detected</div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-3 rounded border-l-4 border-yellow-500">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">Focus Areas</span>
                        <span className="text-sm font-bold text-yellow-600">3 topics</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Grammar, Chemistry, Vocabulary</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your HESI A2 Prep Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All plans include full access to 2,500+ practice questions, detailed explanations, and performance analytics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative border-2 ${plan.popular ? 'border-green-600 shadow-2xl transform scale-105' : 'border-gray-200'} hover:shadow-lg transition-all`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-green-600 text-white px-4 py-2 text-sm font-medium">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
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
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/register?plan=${plan.name.toLowerCase().replace(/\s+/g, '-')}&price=${plan.price.replace('$', '')}`}>
                    <Button className="w-full py-6 text-lg font-semibold bg-green-600 hover:bg-green-700 text-white">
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
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our HESI A2 preparation helped students achieve their nursing school goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:shadow-lg transition-shadow bg-white">
                <CardHeader>
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <Badge className="ml-3 bg-green-600 text-white">
                      {testimonial.score}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">{testimonial.name}</CardTitle>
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
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">2,500+</div>
              <div className="text-lg opacity-90">Practice Questions</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">90%+</div>
              <div className="text-lg opacity-90">Success Rate</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-lg opacity-90">Students Helped</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-lg opacity-90">Subject Areas</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}