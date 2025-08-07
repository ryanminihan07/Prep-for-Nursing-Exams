// Aggressive lazy loading to reduce initial bundle size
import { lazy } from 'react';

// Core components that should NOT be lazy loaded (critical path)
export { default as Home } from '@/pages/home';
export { default as NotFound } from '@/pages/not-found';

// Everything else should be lazy loaded to reduce initial bundle
export const Dashboard = lazy(() => import('@/pages/dashboard'));
export const Quiz = lazy(() => import('@/pages/quiz'));
export const CourseDetail = lazy(() => import('@/pages/course-detail'));
export const Admin = lazy(() => import('@/pages/admin'));
export const AdminCourses = lazy(() => import('@/pages/admin-courses'));
export const AdminQuizzes = lazy(() => import('@/pages/admin-quizzes'));
export const PracticeQuestions = lazy(() => import('@/pages/practice-questions'));

// Feature pages (high priority for lazy loading)
export const About = lazy(() => import('@/pages/about'));
export const Contact = lazy(() => import('@/pages/contact'));
export const TeasTestPrep = lazy(() => import('@/pages/teas-test-prep'));
export const NgnNclexRn = lazy(() => import('@/pages/ngn-nclex-rn'));
export const HesiA2TestPrep = lazy(() => import('@/pages/hesi-a2-test-prep'));
export const HesiTestPrep = lazy(() => import('@/pages/hesi-test-prep'));

// Payment pages (defer until needed)
export const MultiPayment = lazy(() => import('@/pages/multi-payment'));
export const PaymentOptions = lazy(() => import('@/pages/payment-options'));
export const EmbeddedPayment = lazy(() => import('@/pages/embedded-payment'));
export const IntaSendInlinePayment = lazy(() => import('@/pages/intasend-inline-payment'));
export const PaymentSuccess = lazy(() => import('@/pages/payment-success'));
export const Register = lazy(() => import('@/pages/register'));
export const CheckoutSummary = lazy(() => import('@/pages/checkout-summary'));
export const FreeTrial = lazy(() => import('@/pages/free-trial'));
export const PracticeFreeTrial = lazy(() => import('@/pages/practice-free-trial'));

// Content pages (lowest priority)
export const Blog = lazy(() => import('@/pages/blog'));
export const BlogPost = lazy(() => import('@/pages/blog-post'));
export const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
export const TermsOfService = lazy(() => import('@/pages/TermsOfService'));
export const CookiePolicy = lazy(() => import('@/pages/CookiePolicy'));
export const LearningProgress = lazy(() => import('@/pages/learning-progress'));

// Only load courses if user needs them
export const Courses = lazy(() => import('@/pages/courses'));

// Test pages (defer completely)
export const TestBanks = lazy(() => import('@/pages/test-banks'));
export const Packages = lazy(() => import('@/pages/packages'));

// Mobile-specific lazy loading helper
export const loadComponentByScreenSize = (isMobile: boolean) => {
  if (isMobile) {
    // On mobile, prioritize core functionality
    return {
      Dashboard: lazy(() => import('@/pages/dashboard')),
      Quiz: lazy(() => import('@/pages/quiz')),
      PracticeQuestions: lazy(() => import('@/pages/practice-questions'))
    };
  }
  
  // Desktop can handle more concurrent loading
  return {
    Dashboard: lazy(() => import('@/pages/dashboard')),
    Quiz: lazy(() => import('@/pages/quiz')),
    CourseDetail: lazy(() => import('@/pages/course-detail')),
    PracticeQuestions: lazy(() => import('@/pages/practice-questions')),
    About: lazy(() => import('@/pages/about')),
    Contact: lazy(() => import('@/pages/contact'))
  };
};