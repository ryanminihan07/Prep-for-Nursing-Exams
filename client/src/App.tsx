import { Route, Switch, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/hooks/use-auth";

// Page imports  
import Landing from "@/pages/landing";

// Layout components
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// Placeholder page component
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-600">This page is under construction</p>
      </div>
    </div>
  );
}

function Router() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <Switch>
          {/* Public routes */}
          <Route path="/" component={user ? () => <PlaceholderPage title="Dashboard" /> : Landing} />
          <Route path="/login">{!user ? <PlaceholderPage title="Login" /> : <Redirect to="/dashboard" />}</Route>
          <Route path="/register">{!user ? <PlaceholderPage title="Register" /> : <Redirect to="/dashboard" />}</Route>
          <Route path="/pricing" component={() => <PlaceholderPage title="Pricing" />} />
          <Route path="/about" component={() => <PlaceholderPage title="About Us" />} />
          <Route path="/contact" component={() => <PlaceholderPage title="Contact" />} />
          <Route path="/privacy" component={() => <PlaceholderPage title="Privacy Policy" />} />
          <Route path="/terms" component={() => <PlaceholderPage title="Terms of Service" />} />

          {/* Protected routes */}
          <Route path="/dashboard">{user ? <PlaceholderPage title="Dashboard" /> : <Redirect to="/login" />}</Route>
          <Route path="/courses">{user ? <PlaceholderPage title="Courses" /> : <Redirect to="/login" />}</Route>
          <Route path="/profile">{user ? <PlaceholderPage title="Profile" /> : <Redirect to="/login" />}</Route>

          {/* 404 */}
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
                <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
                <a href="/" className="text-green-600 hover:text-green-700 font-medium">
                  Go back home
                </a>
              </div>
            </div>
          </Route>
        </Switch>
      </main>
      <Footer />
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}