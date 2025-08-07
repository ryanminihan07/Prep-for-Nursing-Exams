import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GraduationCap, ChevronDown, Menu, User, LogOut, Brain } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { QuickThemeToggle } from "@/components/ThemeSelector";

export default function HeaderNaxlex() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="fixed top-4 left-4 right-4 z-50">
      {/* Floating Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-sm shadow-lg rounded-full border border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex items-center h-14">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer group">
                  <img 
                    src="/logo-custom.png" 
                    alt="Prep for Nursing Exams - Passing Assured" 
                    className="h-10 w-auto group-hover:scale-105 transition-transform"
                    loading="eager"
                    decoding="async"
                    width="120"
                    height="40"
                    style={{
                      aspectRatio: '3/1',
                      objectFit: 'contain',
                      maxWidth: '100%',
                      height: 'auto'
                    }}
                  />
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex items-center space-x-6 flex-1 justify-center">
              <Link href="/">
                <span className={`text-sm font-medium transition-colors cursor-pointer px-3 py-1 rounded-full ${
                  isActive("/") 
                    ? "bg-green-600 text-white" 
                    : "text-gray-700 hover:text-green-600"
                }`}>
                  Home
                </span>
              </Link>

              <Link href="/teas-test-prep">
                <span className={`text-sm font-medium transition-colors cursor-pointer px-3 py-1 rounded-full ${
                  isActive("/teas-test-prep") 
                    ? "bg-green-600 text-white" 
                    : "text-gray-700 hover:text-green-600"
                }`}>
                  TEAS
                </span>
              </Link>

              <Link href="/ngn-nclex-rn">
                <span className={`text-sm font-medium transition-colors cursor-pointer px-3 py-1 rounded-full ${
                  isActive("/ngn-nclex-rn") 
                    ? "bg-green-600 text-white" 
                    : "text-gray-700 hover:text-green-600"
                }`}>
                  NCLEX
                </span>
              </Link>

              <Link href="/hesi-test-prep">
                <span className={`text-sm font-medium transition-colors cursor-pointer px-3 py-1 rounded-full ${
                  isActive("/hesi-test-prep") 
                    ? "bg-green-600 text-white" 
                    : "text-gray-700 hover:text-green-600"
                }`}>
                  HESI A2
                </span>
              </Link>
            </div>

            {/* Right Side - Auth Section */}
            <div className="flex items-center space-x-3 ml-auto">
              {isAuthenticated ? (
                /* Authenticated User Menu */
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-full flex items-center gap-2 text-sm"
                      aria-label={`User menu for ${user?.firstName || 'user'}`}
                      aria-expanded="false"
                    >
                      <User className="h-4 w-4" aria-hidden="true" />
                      {user?.firstName}
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48">
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="w-full">
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/performance" className="w-full">
                        Performance
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bookmarks" className="w-full">
                        Bookmarks
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/ai-mentor" className="w-full">
                        AI Mentor
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/gamification" className="w-full">
                        Progress & Achievements
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                /* Unauthenticated User Buttons */
                <>
                  {/* Desktop Register Dropdown */}
                  <div className="hidden lg:block">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-full flex items-center gap-1 text-sm"
                          aria-label="Register for nursing exam preparation"
                          aria-expanded="false"
                        >
                          Register
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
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
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>


                  {/* Desktop Login Button */}
                  <div className="hidden lg:block">
                    <Link href="/login">
                      <Button className="border border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-4 py-2 rounded-full text-sm font-medium bg-transparent">
                        Login
                      </Button>
                    </Link>
                  </div>
                </>
              )}

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 theme-text"
                  aria-label="Toggle mobile navigation menu"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  <Menu className="h-6 w-6" aria-hidden="true" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu" 
            className="lg:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 rounded-b-xl mt-2 p-4 space-y-2"
            role="navigation"
            aria-label="Mobile navigation menu"
          >
            <Link href="/">
              <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                Home
              </div>
            </Link>
            <Link href="/teas-test-prep">
              <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                TEAS
              </div>
            </Link>
            <Link href="/ngn-nclex-rn">
              <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                NCLEX
              </div>
            </Link>
            <Link href="/hesi-test-prep">
              <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                HESI A2
              </div>
            </Link>
            
            {!isAuthenticated && (
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link href="/register?exam=teas-hesi">
                  <div className="w-full py-2 px-3 rounded-lg bg-green-600 text-white text-center font-medium">
                    Register
                  </div>
                </Link>
                <Link href="/login">
                  <div className="w-full py-2 px-3 rounded-lg border border-green-600 text-green-600 text-center font-medium">
                    Login
                  </div>
                </Link>
              </div>
            )}
            
            {isAuthenticated && (
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link href="/dashboard">
                  <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
                    Dashboard
                  </div>
                </Link>
                <Link href="/ai-mentor">
                  <div className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-gray-700 flex items-center">
                    <Brain className="h-4 w-4 mr-2" />
                    AI Mentor
                  </div>
                </Link>
                <button 
                  className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors text-red-600 flex items-center"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
    </div>
  );
}