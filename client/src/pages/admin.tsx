import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileText, Users, BarChart3, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/admin/logout");
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      window.location.href = "/admin-login";
    } catch (error: any) {
      console.error("Logout error:", error);
      toast({
        title: "Logout Failed", 
        description: "There was an error logging out.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage courses, quizzes, and platform content</p>
        </div>
        <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600" />
              Course Management
            </CardTitle>
            <CardDescription>
              Create, edit, and manage NCLEX preparation courses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/courses">
              <Button className="w-full">Manage Courses</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-600" />
              Quiz & Test Management
            </CardTitle>
            <CardDescription>
              Upload and manage practice tests and exams
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/quizzes">
              <Button className="w-full">Manage Quizzes</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-600" />
              Question Management
            </CardTitle>
            <CardDescription>
              Add and manage practice questions for all exams
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/questions">
              <Button className="w-full">Manage Questions</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-orange-600" />
              User Management
            </CardTitle>
            <CardDescription>
              View and manage student accounts and progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/users">
              <Button className="w-full">Manage Users</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              Analytics
            </CardTitle>
            <CardDescription>
              View platform statistics and performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/analytics">
              <Button className="w-full">View Analytics</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Course Questions
            </CardTitle>
            <CardDescription>
              Manage questions within specific courses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/course-questions">
              <Button className="w-full">Course Questions</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-600" />
              Upload Content
            </CardTitle>
            <CardDescription>
              Bulk upload questions and course content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/upload">
              <Button className="w-full">Upload Content</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Student Experience (Admin Access)</h2>
        <p className="text-gray-600 mb-6">Access all student areas to test the platform</p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-green-600" />
                Test Banks
              </CardTitle>
              <CardDescription>
                Access all practice questions as a student
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/test-banks">
                <Button className="w-full" variant="outline">Access Test Banks</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-green-600" />
                Performance Tracking
              </CardTitle>
              <CardDescription>
                View student performance tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/performance">
                <Button className="w-full" variant="outline">View Performance</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Study Plans
              </CardTitle>
              <CardDescription>
                Access student study plans
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/study-plans">
                <Button className="w-full" variant="outline">View Study Plans</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
          <CardContent>
            <Button className="w-full" variant="outline" disabled>
              Coming Soon
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Link href="/admin/courses">
                <Button variant="outline">Add New Course</Button>
              </Link>
              <Link href="/admin/questions">
                <Button variant="outline">Add Questions</Button>
              </Link>
              <Button variant="outline" disabled>
                Generate Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}