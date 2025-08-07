import { useEffect } from "react";
import { useLocation } from "wouter";
import { usePaymentVerification } from "@/hooks/usePaymentVerification";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface PaymentProtectedRouteProps {
  children: React.ReactNode;
}

export function PaymentProtectedRoute({ children }: PaymentProtectedRouteProps) {
  const { hasValidPayment, needsPayment, needsAuth, isLoading } = usePaymentVerification();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Admins with bypass flag can access student features without payment
  const isAdmin = user?.role === 'admin';
  const hasAdminBypass = user?.role === 'admin' && user?.adminBypass === true;

  useEffect(() => {
    // Admins with bypass flag skip all checks
    if (hasAdminBypass) return;

    if (!isLoading && needsAuth) {
      toast({
        title: "Authentication Required",
        description: "Please log in to access this content.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }

    if (!isLoading && needsPayment) {
      toast({
        title: "Premium Access Required",
        description: "This content requires a premium subscription. Choose your plan to continue.",
        variant: "destructive",
      });
      setTimeout(() => {
        setLocation("/register?package=3-month&exam=NCLEX");
      }, 1000);
      return;
    }
  }, [isLoading, needsAuth, needsPayment, setLocation, toast, hasAdminBypass]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full mx-auto mb-4" aria-label="Loading"/>
          <p className="text-gray-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  if ((needsAuth || needsPayment) && !hasAdminBypass) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {needsAuth ? "Authentication Required" : "Premium Access Required"}
          </h1>
          <p className="text-gray-600 mb-6">
            {needsAuth 
              ? "Please log in to access this content." 
              : "This content requires a premium subscription. Choose your plan to continue."
            }
          </p>
          <div className="space-y-3">
            {needsAuth ? (
              <button
                onClick={() => window.location.href = "/api/login"}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Log In
              </button>
            ) : (
              <>
                <button
                  onClick={() => setLocation("/register?package=3-month&exam=NCLEX")}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Choose Your Plan
                </button>
                <button
                  onClick={() => setLocation("/")}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Back to Home
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (hasValidPayment) {
    return <>{children}</>;
  }

  return null;
}