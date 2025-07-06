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
    <div className="sticky top-0 z-50">
      {/* Top Navigation Bar - Dark like Naxlex */}
      <div className="bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer group">
                  <div className="bg-white p-1.5 rounded-lg mr-3 group-hover:scale-105 transition-transform">
                    <GraduationCap className="text-slate-800 text-lg" />
                  </div>
                  <span className="text-xl font-bold text-white">NEC</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Exact Naxlex Style */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/") 
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1" 
                    : "text-white hover:text-yellow-400"
                }`}>
                  Home
                </span>
              </Link>

              <Link href="/teas-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/teas-test-prep") 
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1" 
                    : "text-white hover:text-yellow-400"
                }`}>
                  TEAS
                </span>
              </Link>

              <Link href="/ngn-nclex-rn">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/ngn-nclex-rn") 
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1" 
                    : "text-white hover:text-yellow-400"
                }`}>
                  NCLEX
                </span>
              </Link>

              <Link href="/hesi-test-prep">
                <span className={`font-medium transition-colors cursor-pointer ${
                  isActive("/hesi-test-prep") 
                    ? "text-yellow-400 border-b-2 border-yellow-400 pb-1" 
                    : "text-white hover:text-yellow-400"
                }`}>
                  HESI A2
                </span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:bg-slate-700"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary bar for register/login buttons */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center h-12 space-x-3">
            {/* Desktop Register Links */}
            <div className="hidden lg:flex items-center space-x-2">
              <Link href="/register?exam=teas-hesi">
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1.5 text-sm border border-red-600 rounded whitespace-nowrap"
                >
                  TEAS/HESI A2
                </Button>
              </Link>
              <Link href="/register?exam=nclex">
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1.5 text-sm border border-red-600 rounded whitespace-nowrap"
                >
                  NCLEX
                </Button>
              </Link>
            </div>

            {/* Mobile Register Dropdown */}
            <div className="lg:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-1.5 text-sm border border-red-600 rounded flex items-center gap-1"
                  >
                    Register
                    <ChevronDown className="h-3 w-3" />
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

            {/* Login Button */}
            <Button 
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 font-medium px-4 py-1.5 text-sm"
            >
              <Link href="/login">Login</Link>
            </Button>
          </div>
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
  );
}