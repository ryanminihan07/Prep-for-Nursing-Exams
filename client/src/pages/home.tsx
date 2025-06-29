import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  Star, 
  ArrowRight,
  CheckCircle,
  PlayCircle,
  Award,
  Stethoscope
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Naxlex Style */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Naxlex is your key to mastering nursing school content
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Start with naxlex to improve your scores
            </p>
          </div>

          {/* Exam Navigation Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link href="/teas-test-prep">
              <Button variant="outline" className="rounded-full px-6 py-3 hover:bg-blue-50">
                ATI TEAS 7
              </Button>
            </Link>
            <Link href="/nursing-school-exams">
              <Button variant="outline" className="rounded-full px-6 py-3 hover:bg-blue-50">
                NURSING TEST BANKS
              </Button>
            </Link>
            <Link href="/hesi-test-prep">
              <Button variant="outline" className="rounded-full px-6 py-3 hover:bg-blue-50">
                HESI A2
              </Button>
            </Link>
            <Link href="/ngn-nclex-rn">
              <Button variant="outline" className="rounded-full px-6 py-3 hover:bg-blue-50">
                NCLEX
              </Button>
            </Link>
            <Link href="/nursing-school-exams">
              <Button variant="outline" className="rounded-full px-6 py-3 hover:bg-blue-50">
                EXIT EXAMS
              </Button>
            </Link>
          </div>

          {/* Hero Image */}
          <div className="text-center mb-12">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-12 max-w-4xl mx-auto">
              <div className="flex justify-center items-center">
                <div className="bg-white rounded-full p-8 shadow-lg">
                  <GraduationCap className="h-24 w-24 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* News Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">NAXLEX NEWS</h3>
              <p className="text-blue-800 mb-4">
                We are offering free live Zoom tutoring sessions for the NCLEX!
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                View Upcoming Webinars!
              </Button>
            </div>
          </div>

          {/* Live Tutoring Banner */}
          <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg p-4 mb-12 max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <PlayCircle className="h-8 w-8" />
                <span className="font-semibold">NCLEX live tutoring</span>
              </div>
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Join now!
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Nursing Test Bank */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Nursing test bank
            </h2>
          </div>
          
          {/* Test Bank Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {[
              "Newborn Complications",
              "Physiological And Physical Changes In Pregnancy", 
              "Prenatal Diagnostic Tests And Procedures",
              "Pre-eclampsia, Eclampsia",
              "Pre-term Labor",
              "Contraception", 
              "Prolonged and Obstructed Labor and Ruptured Uterus",
              "Phases of Maternal Role Attainment",
              "Postpartum Depression",
              "Postpartum Disorders: DVT, Pulmonary Embolism",
              "Umbilical cord prolapse",
              "PROM and PPROM",
              "Newborn Assessment",
              "Puerperium: Lochia, Pain management after birth",
              "Postpartum Hemorrhage",
              "Gestational Hypertension",
              "Pain Management During Labor",
              "Gestational Diabetes",
              "Newborn Nutrition",
              "Newborn Reflexes",
              "Fetal Non-Stress Test (NST)",
              "Cesarean delivery",
              "Immediate Newborn Care",
              "HESI Exams",
              "RN Exams",
              "PN Exams",
              "WGU Dosage Calculation",
              "Mobility, Immobility and Positioning"
            ].map((topic, index) => (
              <Link key={index} href={`/nursing-school-exams`}>
                <div className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer border">
                  <h3 className="text-sm font-medium text-blue-600 hover:text-blue-800">
                    {topic}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ATI TEAS Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">ATI TEAS</h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Comprehensive study guides covering all subjects.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>In-depth explanations provided for better understanding.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Performance tracking to monitor progress and identify areas for improvement.</span>
                </li>
              </ul>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  trackEvent('cta_click', 'teas_section', 'view_details');
                }}
              >
                View More Details
              </Button>
            </div>
            
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-center">
                  <Award className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">TEAS 7 Prep</h3>
                  <p className="text-gray-600">Complete preparation package</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">Maria Kate</h3>
              <p className="text-gray-600 mb-4">Nurse</p>
              
              <blockquote className="text-lg text-gray-800 italic mb-6">
                "Thanks to Naxlex.com, I aced my TEAS 7 test with flying colors! Their comprehensive 
                resources and expert guidance made all the difference."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* HESI A2 Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-center">
                  <Stethoscope className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">HESI A2</h3>
                  <p className="text-gray-600">Comprehensive exam preparation</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">HESI A2</h2>
              <p className="text-lg text-gray-600 mb-8">
                Get fully prepared for the HESI A2 exam with our comprehensive study materials, 
                practice tests, and detailed explanations. Our proven methods help students 
                achieve their best scores.
              </p>
              <Button 
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => {
                  trackEvent('cta_click', 'hesi_section', 'start_prep');
                }}
              >
                Start HESI Prep
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}