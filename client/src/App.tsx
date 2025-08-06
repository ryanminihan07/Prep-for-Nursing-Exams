import { useEffect, lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HeaderNaxlex from "@/components/layout/header-naxlex";
import Footer from "@/components/layout/footer";
import { initializeOptimizations } from "@/utils/bundleOptimizer";
import { initializeCSSOptimizations } from "@/utils/cssOptimizer";
import { initializeBundleAnalysis } from "@/utils/bundleAnalyzer";
import { useAuth } from "@/hooks/useAuth";
import PerformanceOptimized from "@/components/PerformanceOptimized";
import { LoadingScreen } from "@/components/LoadingScreen";
// Removed useFOUCPrevention - handled in index.html instead
import CriticalResourceHints from "@/components/CriticalResourceHints";
import ErrorBoundary from "@/components/ErrorBoundary";

// ONLY load critical pages immediately to reduce initial bundle
import { Home, NotFound } from '@/utils/lazyImports';

// All other imports are lazy-loaded through lazyImports
import {
  Dashboard, Quiz, CourseDetail, Admin, AdminCourses, AdminQuizzes, PracticeQuestions,
  About, Contact, TeasTestPrep, NgnNclexRn, HesiA2TestPrep, HesiTestPrep,
  MultiPayment, PaymentOptions, EmbeddedPayment, IntaSendInlinePayment, PaymentSuccess,
  Register, CheckoutSummary, FreeTrial, PracticeFreeTrial,
  Blog, BlogPost, PrivacyPolicy, TermsOfService, LearningProgress,
  Courses, TestBanks, Packages
} from '@/utils/lazyImports';

// Additional lazy-loaded pages
const PracticeTopics = lazy(() => import("@/pages/practice-topics"));
const PerformanceTracking = lazy(() => import("@/pages/performance-tracking"));
const Bookmarks = lazy(() => import("@/pages/bookmarks"));
const StudyPlans = lazy(() => import("@/pages/study-plans"));
const EmailPreferences = lazy(() => import("@/pages/email-preferences"));

// Test components (development only) - separate from imported ones
const TestImageComponent = lazy(() => import("@/components/TestImage"));
const ImageTestPage = lazy(() => import("@/pages/image-test"));
const TestInlinePaymentPage = lazy(() => import("@/pages/test-inline-payment"));
const TestPaymentPage = lazy(() => import("@/pages/test-payment"));
// Additional imports - keep as direct imports for critical functionality
import Referrals from "@/pages/referrals";
import Login from "@/pages/login";
import { AuthProvider } from "@/components/AuthProvider";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";
import AdminNav from "@/components/admin-nav";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";
import { PaymentProtectedRoute } from "@/components/PaymentProtectedRoute";
import AdminQuestions from "@/pages/admin-questions";
import AdminCourseQuestions from "@/pages/admin-course-questions";
import AdminUpload from "@/pages/admin-upload";
import AdminNCLEXUpload from "@/pages/admin-nclex-upload";
import AdminNCLEXDashboard from "@/pages/admin-nclex-dashboard";

import AdminUsers from "@/pages/admin-users";
import AdminAnalytics from "@/pages/admin-analytics";
import AIMentor from "@/pages/ai-mentor";
import GamificationPage from "@/pages/gamification";

function Router() {
  // Track page views when routes change
  useAnalytics();
  
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderNaxlex />
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
          </div>
        }>
          <Switch>
          <Route path="/" component={Home} />
          <Route path="/courses" component={Courses} />
          <Route path="/courses/:id" component={CourseDetail} />
          <Route path="/dashboard">
            {() => <PaymentProtectedRoute><Dashboard /></PaymentProtectedRoute>}
          </Route>
          <Route path="/quiz/:id">
            {() => <PaymentProtectedRoute><Quiz /></PaymentProtectedRoute>}
          </Route>
          <Route path="/practice-topics">
            {() => <PaymentProtectedRoute><PracticeTopics /></PaymentProtectedRoute>}
          </Route>
          <Route path="/practice/:topicId">
            {(params) => <PaymentProtectedRoute><PracticeQuestions params={params} /></PaymentProtectedRoute>}
          </Route>
          <Route path="/free-trial" component={FreeTrial} />
          <Route path="/practice-free-trial" component={PracticeFreeTrial} />
          <Route path="/performance">
            {() => <PaymentProtectedRoute><PerformanceTracking /></PaymentProtectedRoute>}
          </Route>
          <Route path="/bookmarks">
            {() => <PaymentProtectedRoute><Bookmarks /></PaymentProtectedRoute>}
          </Route>
          <Route path="/study-plans">
            {() => <PaymentProtectedRoute><StudyPlans /></PaymentProtectedRoute>}
          </Route>
          <Route path="/email-preferences">
            {() => <PaymentProtectedRoute><EmailPreferences /></PaymentProtectedRoute>}
          </Route>
          <Route path="/referrals">
            {() => <PaymentProtectedRoute><Referrals /></PaymentProtectedRoute>}
          </Route>
          <Route path="/ai-mentor">
            {() => <PaymentProtectedRoute><AIMentor /></PaymentProtectedRoute>}
          </Route>
          <Route path="/gamification">
            {() => <PaymentProtectedRoute><GamificationPage /></PaymentProtectedRoute>}
          </Route>
          <Route path="/login" component={Login} />
          <Route path="/admin">
            {() => <AdminProtectedRoute><Admin /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/courses">
            {() => <AdminProtectedRoute><AdminCourses /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/quizzes">
            {() => <AdminProtectedRoute><AdminQuizzes /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/questions">
            {() => <AdminProtectedRoute><AdminQuestions /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/course-questions">
            {() => <AdminProtectedRoute><AdminCourseQuestions /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/upload">
            {() => <AdminProtectedRoute><AdminUpload /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/nclex-upload">
            {() => <AdminProtectedRoute><AdminNCLEXUpload /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/nclex-dashboard">
            {() => <AdminProtectedRoute><AdminNCLEXDashboard /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/users">
            {() => <AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/analytics">
            {() => <AdminProtectedRoute><AdminAnalytics /></AdminProtectedRoute>}
          </Route>
          <Route path="/admin/enrollments">
            {() => <AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>}
          </Route>

          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/teas-test-prep" component={TeasTestPrep} />
          <Route path="/ngn-nclex-rn" component={NgnNclexRn} />
          <Route path="/hesi-test-prep" component={HesiTestPrep} />
          <Route path="/hesi-a2-test-prep" component={HesiA2TestPrep} />

          {/* Removed Stripe-based routes - using IntaSend instead */}
          {/* <Route path="/checkout" component={Checkout} />
          <Route path="/subscribe" component={Subscribe} /> */}
          <Route path="/payment" component={MultiPayment} />
          <Route path="/payment-options" component={PaymentOptions} />
          <Route path="/embedded-payment" component={EmbeddedPayment} />
          <Route path="/inline-payment" component={IntaSendInlinePayment} />
          <Route path="/test-inline-payment" component={TestInlinePaymentPage} />
          <Route path="/test-payment" component={TestPaymentPage} />
          <Route path="/payment-success" component={PaymentSuccess} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={TermsOfService} />
          <Route path="/learning-progress" component={LearningProgress} />
          <Route path="/test-banks" component={TestBanks} />
          <Route path="/packages" component={Packages} />
          <Route path="/test-images" component={TestImageComponent} />
          <Route path="/image-test" component={ImageTestPage} />
          <Route path="/register" component={Register} />
          <Route path="/checkout-summary" component={CheckoutSummary} />
          <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Debug: Log when App component renders
  console.log("App.tsx: App component rendering");
  
  // Initialize Google Analytics when app loads
  useEffect(() => {
    console.log("App.tsx: useEffect running");
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
    
    // Initialize performance optimizations
    initializeOptimizations();
    initializeCSSOptimizations();
    initializeBundleAnalysis();
  }, []);

  // Simplified render to debug the white screen issue
  return (
    <div style={{ padding: '20px', backgroundColor: '#fff' }}>
      <h1 style={{ color: '#16a34a', fontSize: '24px' }}>
        Debug: App is rendering!
      </h1>
      <p style={{ color: '#333' }}>
        If you can see this, React is working.
      </p>
      <QueryClientProvider client={queryClient}>
        <Router />
      </QueryClientProvider>
    </div>
  );
}

export default App;
