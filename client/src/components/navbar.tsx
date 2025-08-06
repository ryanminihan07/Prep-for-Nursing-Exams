import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Menu, X, BookOpen, GraduationCap, User, LogOut } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const userLinks = [
    { href: "/dashboard", label: "Dashboard", icon: BookOpen },
    { href: "/courses", label: "Courses", icon: GraduationCap },
    { href: "/profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <a className="flex items-center">
                <span className="text-2xl font-bold text-green-600">Prep for Nursing Exams</span>
              </a>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a className={`px-3 py-2 text-sm font-medium ${
                  location === link.href 
                    ? "text-green-600" 
                    : "text-gray-700 hover:text-green-600"
                }`}>
                  {link.label}
                </a>
              </Link>
            ))}
            
            {user ? (
              <>
                {userLinks.map(link => (
                  <Link key={link.href} href={link.href}>
                    <a className={`px-3 py-2 text-sm font-medium ${
                      location === link.href 
                        ? "text-green-600" 
                        : "text-gray-700 hover:text-green-600"
                    }`}>
                      {link.label}
                    </a>
                  </Link>
                ))}
                <Button
                  variant="outline"
                  onClick={() => window.location.href = "/api/logout"}
                  className="border-green-600 text-green-600 hover:bg-green-50"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-green-600"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`block px-3 py-2 text-base font-medium ${
                    location === link.href 
                      ? "text-green-600 bg-green-50" 
                      : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            
            {user ? (
              <>
                {userLinks.map(link => (
                  <Link key={link.href} href={link.href}>
                    <a
                      className={`block px-3 py-2 text-base font-medium ${
                        location === link.href 
                          ? "text-green-600 bg-green-50" 
                          : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </Link>
                ))}
                <button
                  onClick={() => window.location.href = "/api/logout"}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="space-y-2 px-3 py-2">
                <Link href="/login">
                  <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}