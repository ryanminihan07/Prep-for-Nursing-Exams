import { Suspense, lazy } from 'react';
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

// Lazy load all heavy components
const Landing = lazy(() => import("@/pages/landing"));
const Courses = lazy(() => import("@/pages/courses"));
const Register = lazy(() => import("@/pages/register"));
const FreeTrial = lazy(() => import("@/pages/free-trial"));
const PracticeFreeTrialPage = lazy(() => import("@/pages/practice-free-trial"));

// Authenticated pages - only load when user is logged in
const Dashboard = lazy(() => import("@/pages/dashboard"));
const PracticeQuestions = lazy(() => import("@/pages/practice-questions"));
// Chat page doesn't exist yet - removing from imports
// const Chat = lazy(() => import("@/pages/chat"));
const Admin = lazy(() => import("@/pages/admin"));

const NotFound = lazy(() => import("@/pages/not-found"));

// Create optimized query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1, // Reduce retries to avoid unnecessary network calls
      refetchOnWindowFocus: false, // Reduce unnecessary refetches
    },
  },
});

// Loading fallback component - lightweight
const LoadingFallback = ({ text = "Loading..." }: { text?: string }) => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600">{text}</p>
    </div>
  </div>
);

// Router component with conditional loading
function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingFallback text="Preparing your experience..." />;
  }

  return (
    <Switch>
      {/* Public routes - load immediately */}
      <Route path="/">
        <Suspense fallback={<LoadingFallback />}>
          {isAuthenticated ? <Dashboard /> : <Landing />}
        </Suspense>
      </Route>

      <Route path="/courses">
        <Suspense fallback={<LoadingFallback text="Loading courses..." />}>
          <Courses />
        </Suspense>
      </Route>

      <Route path="/register">
        <Suspense fallback={<LoadingFallback text="Setting up registration..." />}>
          <Register />
        </Suspense>
      </Route>

      <Route path="/free-trial">
        <Suspense fallback={<LoadingFallback text="Preparing free trial..." />}>
          <FreeTrial />
        </Suspense>
      </Route>

      <Route path="/practice-free-trial">
        <Suspense fallback={<LoadingFallback text="Loading practice questions..." />}>
          <PracticeFreeTrialPage />
        </Suspense>
      </Route>

      {/* Authenticated routes - only load when needed */}
      {isAuthenticated && (
        <>
          <Route path="/dashboard">
            <Suspense fallback={<LoadingFallback text="Loading dashboard..." />}>
              <Dashboard />
            </Suspense>
          </Route>

          <Route path="/practice-questions/:exam?">
            <Suspense fallback={<LoadingFallback text="Loading practice questions..." />}>
              <PracticeQuestions params={{}} />
            </Suspense>
          </Route>

          {/* Chat feature temporarily disabled */}
          {/* <Route path="/chat">
            <Suspense fallback={<LoadingFallback text="Starting AI mentor..." />}>
              <Chat />
            </Suspense>
          </Route> */}

          <Route path="/admin/:rest*">
            <Suspense fallback={<LoadingFallback text="Loading admin panel..." />}>
              <Admin />
            </Suspense>
          </Route>
        </>
      )}

      {/* 404 route */}
      <Route>
        <Suspense fallback={<LoadingFallback />}>
          <NotFound />
        </Suspense>
      </Route>
    </Switch>
  );
}

// Optimized App component
function OptimizedApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default OptimizedApp;