import { Link } from "wouter";
import { 
  GraduationCap, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  BookOpen,
  FileText,
  Users,
  MessageCircle,
  Mail,
  ArrowRight
} from "lucide-react";

// Medical Cross with Book Logo Component
const MedicalBookLogo = ({ className = "w-8 h-8" }: { className?: string }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Book base */}
      <rect x="20" y="30" width="60" height="45" fill="#16a34a" rx="3"/>
      <rect x="22" y="32" width="56" height="41" fill="#f0fdf4" rx="2"/>
      
      {/* Medical Cross on book */}
      <rect x="46" y="40" width="8" height="25" fill="#16a34a" rx="1"/>
      <rect x="37" y="49" width="26" height="8" fill="#16a34a" rx="1"/>
      
      {/* Pages effect */}
      <rect x="25" y="27" width="50" height="3" fill="#22c55e" rx="1"/>
      <rect x="27" y="24" width="46" height="3" fill="#22c55e" rx="1"/>
      
      {/* Book spine line */}
      <rect x="49" y="32" width="2" height="41" fill="#15803d" rx="1"/>
    </svg>
  );
};
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-green-600 text-white">
      {/* Newsletter Section */}
      <div className="bg-green-600 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Stay Updated with NCLEX Tips</h3>
          <p className="text-white opacity-90 mb-6 max-w-2xl mx-auto">
            Get weekly study tips, practice questions, and exclusive content delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email address" 
              className="bg-white text-gray-900 border-0 flex-1"
            />
            <Button className="bg-white text-green-600 hover:bg-gray-100 font-semibold">
              Subscribe
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="mr-3">
                  <MedicalBookLogo className="w-10 h-10" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-white">Prep for Nursing Exams</span>
                  <div className="text-xs text-white opacity-75">Your Path to NCLEX Success</div>
                </div>
              </div>
              <p className="text-white opacity-75 mb-6 leading-relaxed">
                The #1 NCLEX preparation platform trusted by over 50,000 nursing students. 
                Our AI-powered adaptive learning helps you pass on your first try with a 95.8% success rate.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-white hover:text-green-600 transition-colors cursor-pointer">
                  <Facebook className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-white hover:text-green-600 transition-colors cursor-pointer">
                  <Twitter className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-white hover:text-green-600 transition-colors cursor-pointer">
                  <Instagram className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-white hover:text-green-600 transition-colors cursor-pointer">
                  <Linkedin className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Exam Preparation */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-white" />
                Exam Prep
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/courses?category=NCLEX-RN">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">NCLEX-RN</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=NCLEX-PN">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">NCLEX-PN</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Fundamentals">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Fundamentals</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Medical-Surgical">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Med-Surg</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Pediatrics">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Pediatrics</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Practice Tests */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-white" />
                Practice Tests
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/quiz/1">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Quick Practice</span>
                  </Link>
                </li>
                <li>
                  <Link href="/quiz/2">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Timed Practice</span>
                  </Link>
                </li>
                <li>
                  <Link href="/quiz/3">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Subject Review</span>
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Performance Analytics</span>
                  </Link>
                </li>
                <li>
                  <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Custom Tests</span>
                </li>
              </ul>
            </div>

            {/* Support & Resources */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <Users className="h-5 w-5 mr-2 text-white" />
                Support
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">About Us</span>
                  </Link>
                </li>
                <li>
                  <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Help Center</span>
                </li>
                <li>
                  <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Live Chat</span>
                </li>
                <li>
                  <Link href="/contact">
                    <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Contact Us</span>
                  </Link>
                </li>
                <li>
                  <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Study Groups</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-t border-white border-opacity-20 justify-center">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-white opacity-75">Email Us</div>
                <div className="font-medium text-white">support@prepfornursingexams.com</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-white opacity-75">Online Support</div>
                <div className="font-medium text-white">Available 24/7</div>
              </div>
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white border-opacity-20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">95.8%</div>
              <div className="text-sm text-white opacity-75">Pass Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">50K+</div>
              <div className="text-sm text-white opacity-75">Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">15K+</div>
              <div className="text-sm text-white opacity-75">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">4.9★</div>
              <div className="text-sm text-white opacity-75">Rating</div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white border-opacity-20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-white opacity-75 text-sm mb-4 md:mb-0">
              © 2024 KeyStudy NCLEX Prep Platform. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Terms of Service</span>
              <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Cookie Policy</span>
              <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Accessibility</span>
              <Link href="/admin">
                <span className="text-white opacity-75 hover:text-white transition-colors cursor-pointer">Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
