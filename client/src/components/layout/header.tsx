import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Menu, 
  BookOpen, 
  FileText, 
  BarChart3, 
  Settings,
  User,
  ChevronDown,
  Trophy,
  Target,
  Clock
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
      <rect x="20" y="30" width="60" height="45" fill="#3B82F6" rx="3"/>
      <rect x="22" y="32" width="56" height="41" fill="#E5F3FF" rx="2"/>
      
      {/* Medical Cross on book */}
      <rect x="46" y="40" width="8" height="25" fill="#3B82F6" rx="1"/>
      <rect x="37" y="49" width="26" height="8" fill="#3B82F6" rx="1"/>
      
      {/* Pages effect */}
      <rect x="25" y="27" width="50" height="3" fill="#10B981" rx="1"/>
      <rect x="27" y="24" width="46" height="3" fill="#F59E0B" rx="1"/>
      
      {/* Book spine line */}
      <rect x="49" y="32" width="2" height="41" fill="#2563EB" rx="1"/>
    </svg>
  );
};
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [location] = useLocation();

  const examTypes = [
    { href: "/courses?category=NCLEX-RN", label: "NCLEX-RN", badge: "Most Popular" },
    { href: "/courses?category=NCLEX-PN", label: "NCLEX-PN", badge: null },
    { href: "/courses?category=Fundamentals", label: "Fundamentals", badge: null },
    { href: "/courses?category=Medical-Surgical", label: "Medical-Surgical", badge: null },
    { href: "/courses?category=Pediatrics", label: "Pediatrics", badge: null },
    { href: "/courses?category=Maternity", label: "Maternity", badge: null },
    { href: "/courses?category=Mental Health", label: "Mental Health", badge: null },
  ];

  const practiceItems = [
    { href: "/quiz/1", label: "Quick Practice", icon: Target, description: "15 random questions" },
    { href: "/quiz/2", label: "Timed Practice", icon: Clock, description: "Full exam simulation" },
    { href: "/quiz/3", label: "Subject Review", icon: BookOpen, description: "Category-specific tests" },
    { href: "/dashboard", label: "Performance Review", icon: BarChart3, description: "Track your progress" },
  ];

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
                <div className="mr-3 group-hover:scale-105 transition-transform">
                  <MedicalBookLogo className="w-12 h-12" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Prep for Nursing Exams
                  </span>
                  <div className="text-xs text-gray-500 font-medium">Your Path to NCLEX Success</div>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Exam Prep Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1"
                >
                  <BookOpen className="h-4 w-4" />
                  Exam Prep
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 p-2">
                {examTypes.map((exam) => (
                  <DropdownMenuItem key={exam.href} asChild>
                    <Link href={exam.href}>
                      <div className="flex items-center justify-between w-full p-2 rounded-md hover:bg-blue-50">
                        <span className="font-medium">{exam.label}</span>
                        {exam.badge && (
                          <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                            {exam.badge}
                          </Badge>
                        )}
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Practice Tests Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1"
                >
                  <FileText className="h-4 w-4" />
                  Practice Tests
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-72 p-2">
                {practiceItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                      <div className="flex items-start gap-3 p-3 rounded-md hover:bg-blue-50 w-full">
                        <item.icon className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <div className="font-medium text-gray-900">{item.label}</div>
                          <div className="text-sm text-gray-500">{item.description}</div>
                        </div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Direct Links */}
            <Link href="/dashboard">
              <Button 
                variant="ghost" 
                className={`font-medium flex items-center gap-1 ${
                  isActive("/dashboard") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                Progress
              </Button>
            </Link>

            <Link href="/admin">
              <Button 
                variant="ghost" 
                className={`font-medium flex items-center gap-1 ${
                  isActive("/admin") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                <Settings className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          </div>

          {/* User Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-700 hover:text-blue-600 font-medium">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all">
              Start Free Trial
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-80">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center pb-4 border-b">
                    <div className="mr-3">
                      <MedicalBookLogo className="w-10 h-10" />
                    </div>
                    <div>
                      <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Prep for Nursing Exams
                      </span>
                      <div className="text-xs text-gray-500">Your Path to Success</div>
                    </div>
                  </div>

                  {/* Mobile Exam Types */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Exam Preparation
                    </h3>
                    <div className="space-y-2 ml-6">
                      {examTypes.map((exam) => (
                        <Link key={exam.href} href={exam.href}>
                          <div className="flex items-center justify-between py-2 text-gray-600 hover:text-blue-600">
                            <span>{exam.label}</span>
                            {exam.badge && (
                              <Badge variant="secondary" className="text-xs">
                                {exam.badge}
                              </Badge>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Practice Tests */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Practice Tests
                    </h3>
                    <div className="space-y-3 ml-6">
                      {practiceItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                          <div className="flex items-start gap-3 py-2">
                            <item.icon className="h-4 w-4 text-blue-600 mt-1" />
                            <div>
                              <div className="font-medium text-gray-900 text-sm">{item.label}</div>
                              <div className="text-xs text-gray-500">{item.description}</div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Actions */}
                  <div className="pt-4 border-t space-y-3">
                    <Button variant="ghost" className="w-full justify-start">
                      <User className="h-4 w-4 mr-2" />
                      Sign In
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Start Free Trial
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
