import { useEffect, lazy } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HeaderNaxlex from "@/components/layout/header-naxlex";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import Courses from "@/pages/courses";
import CourseDetail from "@/pages/course-detail";
import Dashboard from "@/pages/dashboard";
import Quiz from "@/pages/quiz";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Admin from "@/pages/admin";
import AdminCourses from "@/pages/admin-courses";
import AdminQuizzes from "@/pages/admin-quizzes";
import NotFound from "@/pages/not-found";
import TeasTestPrep from "@/pages/teas-test-prep";
import NgnNclexRn from "@/pages/ngn-nclex-rn";
import HesiA2TestPrep from "@/pages/hesi-a2-test-prep";
import HesiTestPrep from "@/pages/hesi-test-prep";

// Removed Stripe-based imports - using IntaSend instead
// import Checkout from "@/pages/checkout";
// import Subscribe from "@/pages/subscribe";
import MultiPayment from "@/pages/multi-payment";
import PaymentOptions from "@/pages/payment-options";
import EmbeddedPayment from "@/pages/embedded-payment";
import IntaSendInlinePayment from "@/pages/intasend-inline-payment";
import TestInlinePayment from "@/pages/test-inline-payment";
import TestPayment from "@/pages/test-payment";
import PaymentSuccess from "@/pages/payment-success";
import TestImage from "@/components/TestImage";
import ImageTest from "@/pages/image-test";
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blog-post";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import LearningProgress from "@/pages/learning-progress";
import TestBanks from "@/pages/test-banks";
import Packages from "@/pages/packages";
import Register from "@/pages/register";
import CheckoutSummary from "@/pages/checkout-summary";
import PracticeQuestions from "@/pages/practice-questions";
import PracticeTopics from "@/pages/practice-topics";
import FreeTrial from "@/pages/free-trial";
import PracticeFreeTrial from "@/pages/practice-free-trial";
import PerformanceTracking from "@/pages/performance-tracking";
import Bookmarks from "@/pages/bookmarks";
import StudyPlans from "@/pages/study-plans";
import EmailPreferences from "@/pages/email-preferences";
import Referrals from "@/pages/referrals";
import Login from "@/pages/login";
import { AuthProvider } from "@/components/AuthProvider";
import { ThemeProvider } from "@/contexts/ThemeContext";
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
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
          <AdminNav />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
