import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GraduationCap, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

export default function HeaderNaxlex() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <div className="flex-shrink-0 flex items-center cursor-pointer group">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl mr-3 group-hover:scale-105 transition-transform">
                  <GraduationCap className="text-white text-xl" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">NEC</span>
                  <div className="text-xs text-gray-500 font-medium">TEAS 7, HESI A2, NCLEX, NURSING TEST BANKS</div>
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Desktop Navigation - Exact Naxlex Structure */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/">
              <Button 
                variant="ghost" 
                className={`font-medium transition-colors ${
                  isActive("/") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                HOME
              </Button>
            </Link>

            <Link href="/teas-test-prep">
              <Button 
                variant="ghost" 
                className={`font-medium transition-colors ${
                  isActive("/teas-test-prep") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                TEAS
              </Button>
            </Link>

            <Link href="/ngn-nclex-rn">
              <Button 
                variant="ghost" 
                className={`font-medium transition-colors ${
                  isActive("/ngn-nclex-rn") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                NCLEX
              </Button>
            </Link>

            <Link href="/hesi-test-prep">
              <Button 
                variant="ghost" 
                className={`font-medium transition-colors ${
                  isActive("/hesi-test-prep") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                HESI A2
              </Button>
            </Link>

            <a href="/nursing-school-exams" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="ghost" 
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Nursing School Exams
              </Button>
            </a>

            <Link href="/blog">
              <Button 
                variant="ghost" 
                className={`font-medium transition-colors ${
                  isActive("/blog") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Study Guides
              </Button>
            </Link>

            {/* Register Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2 border border-red-600 rounded flex items-center gap-1"
                >
                  Register
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/register?exam=teas-hesi" className="w-full">
                    TEAS/HESI A2
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/register?exam=nclex" className="w-full">
                    NCLEX
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/register?exam=nursing-school" className="w-full">
                    Nursing School
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Login Button */}
            <Button 
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 font-medium px-6 py-2"
            >
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 p-4 space-y-2">
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start text-left">
                HOME
              </Button>
            </Link>
            <Link href="/teas-test-prep">
              <Button variant="ghost" className="w-full justify-start text-left">
                TEAS
              </Button>
            </Link>
            <Link href="/ngn-nclex-rn">
              <Button variant="ghost" className="w-full justify-start text-left">
                NCLEX
              </Button>
            </Link>
            <Link href="/hesi-test-prep">
              <Button variant="ghost" className="w-full justify-start text-left">
                HESI A2
              </Button>
            </Link>
            <a href="/nursing-school-exams" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" className="w-full justify-start text-left">
                Nursing School Exams
              </Button>
            </a>
            <div className="pt-4 space-y-2">
              <Link href="/register">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Register
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className="w-full border-blue-600 text-blue-600">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}