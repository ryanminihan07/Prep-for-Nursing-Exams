import { useEffect, lazy, Suspense, startTransition } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "@/hooks/use-analytics";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HeaderNaxlex from "@/components/layout/header-naxlex";
import Footer from "@/components/layout/footer";
import { bundleOptimizer } from "@/utils/bundleOptimizer";
import { criticalCSSManager } from "@/utils/criticalCSS";
import { performanceOptimizer } from "@/utils/performanceOptimizer";
import { useAuth } from "@/hooks/useAuth";
import PerformanceOptimized from "@/components/PerformanceOptimized";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useFOUCPrevention } from "@/hooks/useFOUCPrevention";
import CriticalResourceHints from "@/components/CriticalResourceHints";
import { SafeRoute } from "@/components/SafeRoute";

// ONLY load critical pages immediately to reduce initial bundle
import { Home, NotFound } from '@/utils/lazyImports';

// All other imports are lazy-loaded through lazyImports
import {
  Dashboard, Quiz, CourseDetail, Admin, AdminCourses, AdminQuizzes, PracticeQuestions,
  About, Contact, TeasTestPrep, NgnNclexRn, HesiA2TestPrep, HesiTestPrep,
  MultiPayment, PaymentOptions, EmbeddedPayment, IntaSendInlinePayment, PaymentSuccess,
  Register, CheckoutSummary, FreeTrial, PracticeFreeTrial,
  Blog, BlogPost, PrivacyPolicy, TermsOfService, CookiePolicy, LearningProgress,
  Courses, Packages
} from '@/utils/lazyImports';

// Additional lazy-loaded pages
const PracticeTopics = lazy(() => import("@/pages/practice-topics"));
const PerformanceTracking = lazy(() => import("@/pages/performance-tracking"));
const Bookmarks = lazy(() => import("@/pages/bookmarks"));
const StudyPlans = lazy(() => import("@/pages/study-plans"));
const EmailPreferences = lazy(() => import("@/pages/email-preferences"));
const PaymentCheckout = lazy(() => import("@/pages/payment-checkout"));
const IntaSendCheckout = lazy(() => import("@/pages/intasend-checkout"));
const SimplifiedCheckout = lazy(() => import("@/pages/simplified-checkout"));
const EmbeddedCheckout = lazy(() => import("@/pages/embedded-checkout"));
const CheckoutPage = lazy(() => import("@/pages/checkout"));
const PaymentSuccessPage = lazy(() => import("@/pages/payment-success"));

// Test components (development only) - separate from imported ones
const TestImageComponent = lazy(() => import("@/components/TestImage"));
const ImageTestPage = lazy(() => import("@/pages/image-test"));
const TestInlinePaymentPage = lazy(() => import("@/pages/test-inline-payment"));
const TestPaymentPage = lazy(() => import("@/pages/test-payment"));
const TestPaymentFix = lazy(() => import("@/pages/TestPaymentFix"));
// Additional imports - keep as direct imports for critical functionality
import Referrals from "@/pages/referrals";
import Login from "@/pages/login";
import TestBanks from "@/pages/test-banks";
import { AuthProvider } from "@/components/AuthProvider";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";
import AdminNav from "@/components/admin-nav";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";
import { PaymentProtectedRoute } from "@/components/PaymentProtectedRoute";
import AdminQuestions from "@/pages/admin-questions";
import AdminAccess from "@/pages/admin-access";
import AdminLogin from "@/pages/admin-login";
import AdminSetup from "@/pages/admin-setup";
import AdminCourseQuestions from "@/pages/admin-course-questions";
import AdminUpload from "@/pages/admin-upload";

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
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/courses">
            {() => <SafeRoute><Courses /></SafeRoute>}
          </Route>
          <Route path="/courses/:id">
            {() => <SafeRoute><CourseDetail /></SafeRoute>}
          </Route>
          <Route path="/dashboard">
            {() => <SafeRoute><PaymentProtectedRoute><Dashboard /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/quiz/:id">
            {() => <SafeRoute><PaymentProtectedRoute><Quiz /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/practice-topics">
            {() => <SafeRoute><PaymentProtectedRoute><PracticeTopics /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/practice/:topicId">
            {(params) => <SafeRoute><PaymentProtectedRoute><PracticeQuestions params={params} /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/free-trial">
            {() => <SafeRoute><FreeTrial /></SafeRoute>}
          </Route>
          <Route path="/practice-free-trial">
            {() => <SafeRoute><PracticeFreeTrial /></SafeRoute>}
          </Route>
          <Route path="/performance">
            {() => <SafeRoute><PaymentProtectedRoute><PerformanceTracking /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/bookmarks">
            {() => <SafeRoute><PaymentProtectedRoute><Bookmarks /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/study-plans">
            {() => <SafeRoute><PaymentProtectedRoute><StudyPlans /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/email-preferences">
            {() => <SafeRoute><PaymentProtectedRoute><EmailPreferences /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/referrals">
            {() => <SafeRoute><PaymentProtectedRoute><Referrals /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/ai-mentor">
            {() => <SafeRoute><PaymentProtectedRoute><AIMentor /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/gamification">
            {() => <SafeRoute><PaymentProtectedRoute><GamificationPage /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/test-banks">
            {() => <SafeRoute><PaymentProtectedRoute><TestBanks /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/login">
            {() => <SafeRoute><Login /></SafeRoute>}
          </Route>
          <Route path="/admin-login">
            {() => <SafeRoute><AdminLogin /></SafeRoute>}
          </Route>
          <Route path="/admin-access">
            {() => <SafeRoute><AdminAccess /></SafeRoute>}
          </Route>
          <Route path="/admin-setup">
            {() => <SafeRoute><AdminSetup /></SafeRoute>}
          </Route>
          <Route path="/admin">
            {() => <SafeRoute><AdminProtectedRoute><Admin /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/courses">
            {() => <SafeRoute><AdminProtectedRoute><AdminCourses /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/quizzes">
            {() => <SafeRoute><AdminProtectedRoute><AdminQuizzes /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/questions">
            {() => <SafeRoute><AdminProtectedRoute><AdminQuestions /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/course-questions">
            {() => <SafeRoute><AdminProtectedRoute><AdminCourseQuestions /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/upload">
            {() => <SafeRoute><AdminProtectedRoute><AdminUpload /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/users">
            {() => <SafeRoute><AdminProtectedRoute><AdminUsers /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/analytics">
            {() => <SafeRoute><AdminProtectedRoute><AdminAnalytics /></AdminProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/admin/enrollments">
            {() => <SafeRoute><AdminProtectedRoute><AdminUsers /></AdminProtectedRoute></SafeRoute>}
          </Route>

          <Route path="/about">
            {() => <SafeRoute><About /></SafeRoute>}
          </Route>
          <Route path="/contact">
            {() => <SafeRoute><Contact /></SafeRoute>}
          </Route>
          <Route path="/teas-test-prep">
            {() => <SafeRoute><TeasTestPrep /></SafeRoute>}
          </Route>
          <Route path="/ngn-nclex-rn">
            {() => <SafeRoute><NgnNclexRn /></SafeRoute>}
          </Route>
          <Route path="/hesi-test-prep">
            {() => <SafeRoute><HesiA2TestPrep /></SafeRoute>}
          </Route>
          <Route path="/hesi-a2-test-prep">
            {() => <SafeRoute><HesiA2TestPrep /></SafeRoute>}
          </Route>

          {/* Removed Stripe-based routes - using IntaSend instead */}
          {/* <Route path="/checkout" component={Checkout} />
          <Route path="/subscribe" component={Subscribe} /> */}
          <Route path="/payment">
            {() => <SafeRoute><MultiPayment /></SafeRoute>}
          </Route>
          <Route path="/payment-options">
            {() => <SafeRoute><PaymentOptions /></SafeRoute>}
          </Route>
          <Route path="/embedded-payment">
            {() => <SafeRoute><EmbeddedPayment /></SafeRoute>}
          </Route>
          <Route path="/inline-payment">
            {() => <SafeRoute><IntaSendInlinePayment /></SafeRoute>}
          </Route>
          <Route path="/test-inline-payment">
            {() => <SafeRoute><TestInlinePaymentPage /></SafeRoute>}
          </Route>
          <Route path="/test-payment">
            {() => <SafeRoute><TestPaymentPage /></SafeRoute>}
          </Route>
          <Route path="/test-payment-fix">
            {() => <SafeRoute><TestPaymentFix /></SafeRoute>}
          </Route>
          <Route path="/payment-success">
            {() => <SafeRoute><PaymentSuccess /></SafeRoute>}
          </Route>
          <Route path="/payment-checkout">
            {() => <SafeRoute><PaymentCheckout /></SafeRoute>}
          </Route>
          <Route path="/intasend-checkout">
            {() => <SafeRoute><IntaSendCheckout /></SafeRoute>}
          </Route>
          <Route path="/simplified-checkout">
            {() => <SafeRoute><SimplifiedCheckout /></SafeRoute>}
          </Route>
          <Route path="/checkout">
            {() => <SafeRoute><Suspense fallback={<LoadingScreen />}><CheckoutPage /></Suspense></SafeRoute>}
          </Route>
          <Route path="/payment-success">
            {() => <SafeRoute><Suspense fallback={<LoadingScreen />}><PaymentSuccessPage /></Suspense></SafeRoute>}
          </Route>
          <Route path="/embedded-checkout">
            {() => <SafeRoute><EmbeddedCheckout /></SafeRoute>}
          </Route>
          <Route path="/blog">
            {() => <SafeRoute><Blog /></SafeRoute>}
          </Route>
          <Route path="/blog/:slug">
            {() => <SafeRoute><BlogPost /></SafeRoute>}
          </Route>
          <Route path="/privacy-policy">
            {() => <SafeRoute><PrivacyPolicy /></SafeRoute>}
          </Route>
          <Route path="/terms-of-service">
            {() => <SafeRoute><TermsOfService /></SafeRoute>}
          </Route>
          <Route path="/cookie-policy">
            {() => <SafeRoute><CookiePolicy /></SafeRoute>}
          </Route>
          <Route path="/learning-progress">
            {() => <SafeRoute><LearningProgress /></SafeRoute>}
          </Route>
          <Route path="/test-banks">
            {() => <SafeRoute><PaymentProtectedRoute><TestBanks /></PaymentProtectedRoute></SafeRoute>}
          </Route>
          <Route path="/packages">
            {() => <SafeRoute><Packages /></SafeRoute>}
          </Route>
          <Route path="/test-images">
            {() => <SafeRoute><TestImageComponent /></SafeRoute>}
          </Route>
          <Route path="/image-test">
            {() => <SafeRoute><ImageTestPage /></SafeRoute>}
          </Route>
          <Route path="/register">
            {() => <SafeRoute><Register /></SafeRoute>}
          </Route>
          <Route path="/checkout-summary">
            {() => <SafeRoute><CheckoutSummary /></SafeRoute>}
          </Route>
          <Route>
            {() => <SafeRoute><NotFound /></SafeRoute>}
          </Route>
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Prevent FOUC
  useFOUCPrevention();
  
  // Initialize Google Analytics when app loads
  useEffect(() => {
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
    
    // Initialize comprehensive performance optimizations
    // The performanceOptimizer automatically starts all optimizations
    // Critical CSS is injected immediately
    // Bundle optimization monitoring starts automatically
    console.log('Performance optimizations initialized');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AccessibilityProvider>
        <ThemeProvider>
          <TooltipProvider>
            <CriticalResourceHints />
            <LoadingScreen />
            <Toaster />
            <Router />
            <AdminNav />
          </TooltipProvider>
        </ThemeProvider>
      </AccessibilityProvider>
    </QueryClientProvider>
  );
}

export default App;
