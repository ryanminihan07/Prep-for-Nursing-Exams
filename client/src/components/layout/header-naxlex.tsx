import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GraduationCap, ChevronDown, Menu, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { QuickThemeToggle } from "@/components/ThemeSelector";

export default function HeaderNaxlex() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { currentTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="sticky top-0 z-50">
      {/* Single Navigation Bar - Theme Aware */}
      <div style={{ backgroundColor: currentTheme.colors.surface, color: currentTheme.colors.text }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer group">
                  <div className="bg-white p-1.5 rounded-lg mr-3 group-hover:scale-105 transition-transform">
                    <GraduationCap className="text-slate-800 text-lg" />
                  </div>
                  <span className="text-xl font-bold theme-text">NEC</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
              <Link href="/">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/") 
                    ? "border-b-2 pb-1" 
                    : "theme-text hover:opacity-75"
                }`} style={isActive("/") ? { color: currentTheme.colors.accent, borderColor: currentTheme.colors.accent } : {}}>
                  Home
                </span>
              </Link>

              <Link href="/teas-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/teas-test-prep") 
                    ? "border-b-2 pb-1" 
                    : "theme-text hover:opacity-75"
                }`} style={isActive("/teas-test-prep") ? { color: currentTheme.colors.accent, borderColor: currentTheme.colors.accent } : {}}>
                  TEAS
                </span>
              </Link>

              <Link href="/ngn-nclex-rn">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/ngn-nclex-rn") 
                    ? "border-b-2 pb-1" 
                    : "theme-text hover:opacity-75"
                }`} style={isActive("/ngn-nclex-rn") ? { color: currentTheme.colors.accent, borderColor: currentTheme.colors.accent } : {}}>
                  NCLEX
                </span>
              </Link>

              <Link href="/hesi-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/hesi-test-prep") 
                    ? "border-b-2 pb-1" 
                    : "theme-text hover:opacity-75"
                }`} style={isActive("/hesi-test-prep") ? { color: currentTheme.colors.accent, borderColor: currentTheme.colors.accent } : {}}>
                  HESI A2
                </span>
              </Link>

              <Link href="/free-trial">
                <span className={`font-medium transition-colors cursor-pointer px-3 py-1 rounded-full ${
                  isActive("/free-trial") 
                    ? "border-b-2 pb-1" 
                    : "theme-text hover:opacity-75"
                }`} style={isActive("/free-trial") ? { color: currentTheme.colors.accent, borderColor: currentTheme.colors.accent, backgroundColor: `${currentTheme.colors.accent}20` } : { backgroundColor: `${currentTheme.colors.accent}20` }}>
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
                    <Button className="bg-transparent border-2 font-medium px-4 py-2 rounded-full flex items-center gap-2" style={{ borderColor: currentTheme.colors.accent, color: currentTheme.colors.accent }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = currentTheme.colors.accent; e.currentTarget.style.color = currentTheme.colors.background; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = currentTheme.colors.accent; }}>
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
                          className="bg-transparent border-2 font-medium px-4 py-2 rounded-full flex items-center gap-1"
                          style={{ borderColor: currentTheme.colors.accent, color: currentTheme.colors.accent }}
                          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = currentTheme.colors.accent; e.currentTarget.style.color = currentTheme.colors.background; }}
                          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = currentTheme.colors.accent; }}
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
                      <Button className="px-4 py-2 rounded-full" style={{ backgroundColor: currentTheme.colors.primary, color: currentTheme.colors.background }} onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }} onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}>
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
                  className="p-2" style={{ color: currentTheme.colors.text }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = `${currentTheme.colors.accent}20`; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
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
          <div className="lg:hidden p-4 space-y-2" style={{ backgroundColor: currentTheme.colors.background, borderTop: `1px solid ${currentTheme.colors.border}` }}>
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start text-left theme-text">
                HOME
              </Button>
            </Link>
            <Link href="/teas-test-prep">
              <Button variant="ghost" className="w-full justify-start text-left theme-text">
                TEAS
              </Button>
            </Link>
            <Link href="/ngn-nclex-rn">
              <Button variant="ghost" className="w-full justify-start text-left theme-text">
                NCLEX
              </Button>
            </Link>
            <Link href="/hesi-test-prep">
              <Button variant="ghost" className="w-full justify-start text-left theme-text">
                HESI A2
              </Button>
            </Link>
            <div className="pt-4 space-y-2">
              <Link href="/register">
                <Button className="w-full" style={{ backgroundColor: currentTheme.colors.error, color: currentTheme.colors.background }}>
                  Register
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className="w-full theme-text" style={{ borderColor: currentTheme.colors.primary, color: currentTheme.colors.primary }}>
                  Login
                </Button>
              </Link>
            </div>
          </div>
        )}
    </div>
  );
}