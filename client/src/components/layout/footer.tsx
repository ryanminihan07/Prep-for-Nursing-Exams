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
  Phone,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Stay Updated with NCLEX Tips</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Get weekly study tips, practice questions, and exclusive content delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email address" 
              className="bg-white text-gray-900 border-0 flex-1"
            />
            <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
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
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl mr-3">
                  <GraduationCap className="text-white text-xl" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    KeyStudy
                  </span>
                  <div className="text-xs text-gray-400">NCLEX Success Platform</div>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                The #1 NCLEX preparation platform trusted by over 50,000 nursing students. 
                Our AI-powered adaptive learning helps you pass on your first try with a 95.8% success rate.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <Facebook className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <Twitter className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <Instagram className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <Linkedin className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Exam Preparation */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-blue-400" />
                Exam Prep
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/courses?category=NCLEX-RN">
                    <span className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">NCLEX-RN</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=NCLEX-PN">
                    <span className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">NCLEX-PN</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Fundamentals">
                    <span className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Fundamentals</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Medical-Surgical">
                    <span className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Med-Surg</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses?category=Pediatrics">
                    <span className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Pediatrics</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Practice Tests */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-purple-400" />
                Practice Tests
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/quiz/1">
                    <span className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">Quick Practice</span>
                  </Link>
                </li>
                <li>
                  <Link href="/quiz/2">
                    <span className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">Timed Practice</span>
                  </Link>
                </li>
                <li>
                  <Link href="/quiz/3">
                    <span className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">Subject Review</span>
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard">
                    <span className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">Performance Analytics</span>
                  </Link>
                </li>
                <li>
                  <span className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">Custom Tests</span>
                </li>
              </ul>
            </div>

            {/* Support & Resources */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <Users className="h-5 w-5 mr-2 text-green-400" />
                Support
              </h3>
              <ul className="space-y-3">
                <li>
                  <span className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Help Center</span>
                </li>
                <li>
                  <span className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Live Chat</span>
                </li>
                <li>
                  <Link href="/contact">
                    <span className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Contact Us</span>
                  </Link>
                </li>
                <li>
                  <span className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Study Groups</span>
                </li>
                <li>
                  <span className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Student Forums</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-gray-800">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mr-4">
                <Phone className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Call Us</div>
                <div className="font-medium">1-800-KEY-STUDY</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mr-4">
                <Mail className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Email Us</div>
                <div className="font-medium">support@keystudy.com</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mr-4">
                <MessageCircle className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Live Chat</div>
                <div className="font-medium">Available 24/7</div>
              </div>
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-gray-800">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">95.8%</div>
              <div className="text-sm text-gray-400">Pass Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">50K+</div>
              <div className="text-sm text-gray-400">Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">15K+</div>
              <div className="text-sm text-gray-400">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">4.9★</div>
              <div className="text-sm text-gray-400">Rating</div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 KeyStudy NCLEX Prep Platform. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <span className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</span>
              <span className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</span>
              <span className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">Cookie Policy</span>
              <span className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">Accessibility</span>
              <Link href="/admin">
                <span className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
