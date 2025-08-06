import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import {
  Settings,
  BookOpen,
  HelpCircle,
  Users,
  BarChart3,
  Database,
  Upload,
  Eye,
  ChevronDown,
  ChevronUp,
  Shield,
  FileText
} from "lucide-react";

export default function AdminNav() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [location] = useLocation();
  const { isAdmin, isLoading } = useAdminAuth();

  const adminSections = [
    {
      title: "Content Management",
      items: [
        { name: "Courses", path: "/admin/courses", icon: BookOpen, description: "Manage course content" },
        { name: "Course Questions", path: "/admin/course-questions", icon: HelpCircle, description: "Add questions to specific courses" },
        { name: "Quiz Management", path: "/admin/quizzes", icon: Database, description: "Create and edit quizzes" },
        { name: "Question Bank", path: "/admin/questions", icon: FileText, description: "View all questions" },
        { name: "Upload Questions", path: "/admin/upload", icon: Upload, description: "Bulk upload questions" },
        { name: "NCLEX Upload", path: "/admin/nclex-upload", icon: Upload, description: "Upload NCLEX readiness assessments" },
        { name: "NCLEX Dashboard", path: "/admin/nclex-dashboard", icon: BarChart3, description: "View uploaded NCLEX materials" }
      ]
    },
    {
      title: "User Management",
      items: [
        { name: "Users", path: "/admin/users", icon: Users, description: "Manage user accounts" },
        { name: "Enrollments", path: "/admin/enrollments", icon: Shield, description: "Track student enrollments" }
      ]
    },
    {
      title: "Analytics & Reports",
      items: [
        { name: "Performance", path: "/admin/analytics", icon: BarChart3, description: "Student performance data" },
        { name: "Site Preview", path: "/", icon: Eye, description: "View live website" }
      ]
    }
  ];

  const isAdminRoute = location.startsWith('/admin');

  // Hide admin nav if not on admin route, not admin, or still loading
  if (!isAdminRoute || !isAdmin || isLoading) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <Card className="bg-slate-800 border-slate-700 shadow-xl">
        <CardContent className="p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white">Admin Panel</span>
              <Badge variant="outline" className="text-xs text-yellow-400 border-yellow-400">
                Quick Access
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-400 hover:text-white h-8 w-8 p-0"
            >
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {isExpanded && (
            <div className="space-y-4 mt-4">
              {adminSections.map((section) => (
                <div key={section.title}>
                  <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
                    {section.title}
                  </h4>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = location === item.path;
                      
                      return (
                        <Link href={item.path} key={item.name}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start text-left h-auto p-2 ${
                              isActive 
                                ? 'bg-teal-600 text-white hover:bg-teal-700' 
                                : 'text-gray-300 hover:text-white hover:bg-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-2 w-full">
                              <Icon className="h-4 w-4 flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium">{item.name}</div>
                                <div className="text-xs opacity-75 truncate">{item.description}</div>
                              </div>
                            </div>
                          </Button>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              
              {/* Quick Stats */}
              <div className="border-t border-slate-600 pt-3">
                <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
                  Quick Stats
                </h4>
                <div className="space-y-1 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>Total Questions:</span>
                    <span className="text-teal-400">29+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Practice Tests:</span>
                    <span className="text-teal-400">10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Categories:</span>
                    <span className="text-teal-400">6</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}