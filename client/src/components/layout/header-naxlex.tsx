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
    <div className="sticky top-0 z-50">
      {/* Single Navigation Bar - Theme Aware */}
      <div className="theme-card shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer group">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 p-1.5 rounded-lg mr-3 group-hover:scale-105 transition-transform shadow-md">
                    <GraduationCap className="text-white text-lg" />
                  </div>
                  <span className="text-xl font-bold text-green-600">NEC</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
              <Link href="/">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/") 
                    ? "text-green-600 border-b-2 border-green-600 pb-1 font-semibold" 
                    : "theme-text hover:text-green-600"
                }`}>
                  Home
                </span>
              </Link>

              <Link href="/teas-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/teas-test-prep") 
                    ? "text-green-600 border-b-2 border-green-600 pb-1 font-semibold" 
                    : "theme-text hover:text-green-600"
                }`}>
                  TEAS
                </span>
              </Link>

              <Link href="/ngn-nclex-rn">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/ngn-nclex-rn") 
                    ? "text-green-600 border-b-2 border-green-600 pb-1 font-semibold" 
                    : "theme-text hover:text-green-600"
                }`}>
                  NCLEX
                </span>
              </Link>

              <Link href="/hesi-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/hesi-test-prep") 
                    ? "text-green-600 border-b-2 border-green-600 pb-1 font-semibold" 
                    : "theme-text hover:text-green-600"
                }`}>
                  HESI A2
                </span>
              </Link>

              <Link href="/free-trial">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/free-trial") 
                    ? "text-green-600 border-b-2 border-green-600 pb-1 font-semibold" 
                    : "theme-text hover:text-green-600"
                } bg-green-600/10 px-3 py-1 rounded-full`}>
                  Free Trial
                </span>
              </Link>
            </div>

            {/* Right Side - Auth Section */}
            <div className="flex items-center space-x-3 ml-auto">
              {isAuthenticated ? (
                /* Authenticated User Menu */
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="theme-button-primary font-medium px-4 py-2 rounded-full flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {user?.firstName}
                      <ChevronDown className="h-4 w-4" />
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
                    <DropdownMenuItem onClick={logout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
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
                          className="theme-button-primary font-medium px-4 py-2 rounded-full flex items-center gap-1"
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
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Theme Toggle */}
                  <div className="hidden lg:block">
                    <QuickThemeToggle />
                  </div>

                  {/* Desktop Login Button */}
                  <div className="hidden lg:block">
                    <Link href="/login">
                      <Button className="theme-button-primary px-4 py-2 rounded-full">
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
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden theme-card border-t p-4 space-y-2">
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
            <div className="pt-4 space-y-2">
              <Link href="/register">
                <Button className="w-full theme-button-primary">
                  Register
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className="w-full theme-border theme-text">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        )}
    </div>
  );
}