import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, Award, Target, Heart, BookOpen } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-green-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-green-600">Prep for Nursing Exams</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Empowering nursing students worldwide with comprehensive exam preparation 
              for ATI TEAS 7, HESI A2, and NCLEX success.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                We believe every nursing student deserves access to high-quality, 
                affordable exam preparation resources. Our platform is designed to 
                help students master the challenging content of nursing entrance 
                exams and achieve their dreams of becoming healthcare professionals.
              </p>
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-gray-900">Excellence in Education</span>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-gray-900">Student-Centered Approach</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-gray-900">Proven Results</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">10,000+</div>
                  <div className="text-sm text-gray-600">Students Helped</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">1,695</div>
                  <div className="text-sm text-gray-600">Practice Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
                  <div className="text-sm text-gray-600">Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive preparation resources for all major nursing entrance exams
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <GraduationCap className="h-8 w-8 text-green-600" />
                  <Badge className="bg-green-100 text-green-700">Most Popular</Badge>
                </div>
                <CardTitle className="text-xl">ATI TEAS 7 Preparation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Complete preparation for the Test of Essential Academic Skills with 
                  comprehensive practice in Mathematics, Reading, English, and Science.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 22 comprehensive practice tests</li>
                  <li>• 820+ practice questions</li>
                  <li>• Detailed explanations</li>
                  <li>• Performance analytics</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="h-8 w-8 text-green-600" />
                  <Badge variant="outline">Comprehensive</Badge>
                </div>
                <CardTitle className="text-xl">HESI A2 Preparation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Thorough preparation for the Health Education Systems Incorporated 
                  Admission Assessment covering all essential subjects.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 22 practice sessions</li>
                  <li>• 870+ targeted questions</li>
                  <li>• Subject-specific focus</li>
                  <li>• Adaptive learning</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                  <Badge variant="outline">Professional</Badge>
                </div>
                <CardTitle className="text-xl">NCLEX Preparation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Expert preparation for both NCLEX-RN and NCLEX-PN licensing 
                  examinations with AI-powered study assistance.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• AI-powered study mentor</li>
                  <li>• Personalized study plans</li>
                  <li>• Gamified learning</li>
                  <li>• Progress tracking</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Passionate educators and healthcare professionals dedicated to your nursing success
            </p>
          </div>

          {/* Co-Founders */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">Co-Founders</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">EA</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Emmanuel Atandi</h4>
                <p className="text-green-600 font-medium mb-4">Co-Founder & CEO</p>
                <p className="text-gray-600 mb-4">
                  Experienced healthcare educator with over 8 years in nursing education. 
                  Emmanuel specializes in NCLEX preparation and has helped thousands of students 
                  achieve their nursing dreams.
                </p>
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <span>📞 +254 768 011 369</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">FW</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Faith Wanjira</h4>
                <p className="text-green-600 font-medium mb-4">Co-Founder & CTO</p>
                <p className="text-gray-600 mb-4">
                  Technology innovator with expertise in educational platforms and AI-powered learning. 
                  Faith leads our technical development and ensures our platform delivers 
                  cutting-edge learning experiences.
                </p>
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <span>✉️ faywanjira@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Team Members */}
          <div>
            <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">Our Expert Team</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">DM</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Dr. Michael Chen</h4>
                <p className="text-sm text-green-600 mb-2">Chief Academic Officer</p>
                <p className="text-xs text-gray-600">
                  Former NCLEX committee member with 15+ years in nursing education
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">SR</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Sarah Rodriguez</h4>
                <p className="text-sm text-green-600 mb-2">Lead Content Developer</p>
                <p className="text-xs text-gray-600">
                  MSN, RN specializing in TEAS and HESI preparation materials
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">JK</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">James Kimani</h4>
                <p className="text-sm text-green-600 mb-2">Student Success Manager</p>
                <p className="text-xs text-gray-600">
                  Dedicated to providing 24/7 support and guidance to our students
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">LP</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Linda Patel</h4>
                <p className="text-sm text-green-600 mb-2">AI Learning Specialist</p>
                <p className="text-xs text-gray-600">
                  PhD in Educational Technology, develops our adaptive learning algorithms
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">RO</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Robert Ochieng</h4>
                <p className="text-sm text-green-600 mb-2">Quality Assurance Lead</p>
                <p className="text-xs text-gray-600">
                  Ensures all practice questions meet the highest educational standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment to You</h2>
          <p className="text-lg text-gray-600 mb-8">
            We're dedicated to providing you with the most effective and affordable 
            nursing exam preparation available. Your success is our success.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Quality Content</h3>
              <p className="text-gray-600">
                All our practice questions and study materials are created by 
                experienced nursing educators and updated regularly to reflect 
                current exam standards.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Affordable Access</h3>
              <p className="text-gray-600">
                We believe cost shouldn't be a barrier to quality education. 
                Our pricing is designed to be accessible to all nursing students.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Continuous Support</h3>
              <p className="text-gray-600">
                Our team is here to help you succeed. We provide ongoing support 
                and regularly add new features based on student feedback.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Technology Innovation</h3>
              <p className="text-gray-600">
                We leverage cutting-edge technology, including AI-powered study 
                assistance, to create personalized learning experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
          <p className="text-lg text-gray-600 mb-8">
            Have questions about our platform or need assistance? We're here to help!
          </p>
          
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
                <p className="text-green-600 font-medium">support@prepfornursingexams.com</p>
                <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
              </div>
              
              <div className="hidden md:block w-px h-16 bg-gray-300"></div>
              
              <div className="text-center">
                <h3 className="font-semibold text-gray-900 mb-2">Student Success</h3>
                <p className="text-gray-600">Dedicated to your academic achievement</p>
                <p className="text-sm text-gray-500 mt-1">Personalized guidance available</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}