import { Link } from "wouter";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <GraduationCap className="text-medical-blue text-2xl mr-3" />
              <span className="text-2xl font-bold">KeyStudy</span>
            </div>
            <p className="text-gray-300 mb-4">
              Empowering nursing professionals with comprehensive education and proven NCLEX preparation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-medical-blue transition-colors">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-medical-blue transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-medical-blue transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-medical-blue transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Courses</h3>
            <ul className="space-y-2">
              <li><Link href="/courses"><a className="text-gray-300 hover:text-white transition-colors">NCLEX-RN Prep</a></Link></li>
              <li><Link href="/courses"><a className="text-gray-300 hover:text-white transition-colors">Critical Care</a></Link></li>
              <li><Link href="/courses"><a className="text-gray-300 hover:text-white transition-colors">Pediatric Nursing</a></Link></li>
              <li><Link href="/courses"><a className="text-gray-300 hover:text-white transition-colors">Emergency Nursing</a></Link></li>
              <li><Link href="/courses"><a className="text-gray-300 hover:text-white transition-colors">Mental Health</a></Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
              <li><Link href="/contact"><a className="text-gray-300 hover:text-white transition-colors">Contact Us</a></Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">System Status</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Live Chat</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about"><a className="text-gray-300 hover:text-white transition-colors">About Us</a></Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-600 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">© 2024 KeyStudy. All rights reserved.</p>
            <p className="text-gray-300 text-sm mt-2 md:mt-0">Made with ❤️ for nursing professionals</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
