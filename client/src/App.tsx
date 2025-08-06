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
import { useAuth } from "@/hooks/useAuth";
import PerformanceOptimized from "@/components/PerformanceOptimized";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useFOUCPrevention } from "@/hooks/useFOUCPrevention";
import CriticalResourceHints from "@/components/CriticalResourceHints";

// Critical pages (load immediately)
import Home from "@/pages/home";
import Courses from "@/pages/courses";
import NotFound from "@/pages/not-found";

// Lazy load heavy components to reduce initial bundle
const Dashboard = lazy(() => import("@/pages/dashboard"));
const Quiz = lazy(() => import("@/pages/quiz"));
const CourseDetail = lazy(() => import("@/pages/course-detail"));
const Admin = lazy(() => import("@/pages/admin"));
const AdminCourses = lazy(() => import("@/pages/admin-courses"));
const AdminQuizzes = lazy(() => import("@/pages/admin-quizzes"));
const PracticeQuestions = lazy(() => import("@/pages/practice-questions"));
// Chat page doesn't exist yet - removing from imports

// Feature pages (load on demand)
const About = lazy(() => import("@/pages/about"));
const Contact = lazy(() => import("@/pages/contact"));
const TeasTestPrep = lazy(() => import("@/pages/teas-test-prep"));
const NgnNclexRn = lazy(() => import("@/pages/ngn-nclex-rn"));
const HesiA2TestPrep = lazy(() => import("@/pages/hesi-a2-test-prep"));
const HesiTestPrep = lazy(() => import("@/pages/hesi-test-prep"));

// Lazy load payment and feature pages
const MultiPayment = lazy(() => import("@/pages/multi-payment"));
const PaymentOptions = lazy(() => import("@/pages/payment-options"));
const EmbeddedPayment = lazy(() => import("@/pages/embedded-payment"));
const IntaSendInlinePayment = lazy(() => import("@/pages/intasend-inline-payment"));
const PaymentSuccess = lazy(() => import("@/pages/payment-success"));
const Register = lazy(() => import("@/pages/register"));
const CheckoutSummary = lazy(() => import("@/pages/checkout-summary"));
const FreeTrial = lazy(() => import("@/pages/free-trial"));
const PracticeFreeTrial = lazy(() => import("@/pages/practice-free-trial"));

// Content and feature pages
const Blog = lazy(() => import("@/pages/blog"));
const BlogPost = lazy(() => import("@/pages/blog-post"));
const PrivacyPolicy = lazy(() => import("@/pages/privacy-policy"));
const TermsOfService = lazy(() => import("@/pages/terms-of-service"));
const LearningProgress = lazy(() => import("@/pages/learning-progress"));
const TestBanks = lazy(() => import("@/pages/test-banks"));
const Packages = lazy(() => import("@/pages/packages"));
const PracticeTopics = lazy(() => import("@/pages/practice-topics"));
const PerformanceTracking = lazy(() => import("@/pages/performance-tracking"));
const Bookmarks = lazy(() => import("@/pages/bookmarks"));
const StudyPlans = lazy(() => import("@/pages/study-plans"));
const EmailPreferences = lazy(() => import("@/pages/email-preferences"));

// Test components (development only)
const TestImage = lazy(() => import("@/components/TestImage"));
const ImageTest = lazy(() => import("@/pages/image-test"));
const TestInlinePayment = lazy(() => import("@/pages/test-inline-payment"));
const TestPayment = lazy(() => import("@/pages/test-payment"));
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
          <Route path="/test-inline-payment" component={TestInlinePayment} />
          <Route path="/test-payment" component={TestPayment} />
          <Route path="/payment-success" component={PaymentSuccess} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={TermsOfService} />
          <Route path="/learning-progress" component={LearningProgress} />
          <Route path="/test-banks" component={TestBanks} />
          <Route path="/packages" component={Packages} />
          <Route path="/test-images" component={TestImage} />
          <Route path="/image-test" component={ImageTest} />
          <Route path="/register" component={Register} />
          <Route path="/checkout-summary" component={CheckoutSummary} />
          <Route component={NotFound} />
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
