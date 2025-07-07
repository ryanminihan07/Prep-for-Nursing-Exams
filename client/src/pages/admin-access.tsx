import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight, Settings } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";

export default function AdminAccess() {
  const [, setLocation] = useLocation();
  const { login, isAdmin } = useAdminAuth();

  useEffect(() => {
    if (isAdmin) {
      setLocation("/admin");
    }
  }, [isAdmin, setLocation]);

  const handleQuickAccess = () => {
    // Auto-login with admin credentials
    const success = login({ username: "admin", password: "admin123" });
    if (success) {
      setLocation("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg bg-slate-800 border-slate-700">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-3xl text-white mb-2">Admin Access</CardTitle>
          <p className="text-gray-400">Quick access to the admin panel</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-slate-700 p-4 rounded-lg">
            <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Admin Features
            </h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Upload and manage practice questions</li>
              <li>• View student analytics and performance</li>
              <li>• Manage courses and user accounts</li>
              <li>• Monitor site activity and enrollments</li>
            </ul>
          </div>

          <Button 
            onClick={handleQuickAccess}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3"
          >
            <Shield className="mr-2 h-5 w-5" />
            Access Admin Panel
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              This is a demo admin access for testing purposes
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}