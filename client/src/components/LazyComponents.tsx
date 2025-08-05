import { lazy } from 'react';

// Lazy load all heavy components for code splitting
export const LazyDashboard = lazy(() => import('../pages/dashboard'));
export const LazyQuiz = lazy(() => import('../pages/quiz'));
export const LazyAIMentor = lazy(() => import('../pages/ai-mentor'));
export const LazyGamification = lazy(() => import('../pages/gamification'));
export const LazyStudyPlans = lazy(() => import('../pages/study-plans'));
export const LazyTEASTestPrep = lazy(() => import('../pages/teas-test-prep'));
export const LazyHESIA2TestPrep = lazy(() => import('../pages/hesi-a2-test-prep'));
export const LazyNGNNCLEXRN = lazy(() => import('../pages/ngn-nclex-rn'));
export const LazyAdminQuizzes = lazy(() => import('../pages/admin-quizzes'));
export const LazyAdminCourses = lazy(() => import('../pages/admin-courses'));
export const LazyPaymentConfirmation = lazy(() => import('../pages/payment-success'));
export const LazyPricingPlans = lazy(() => import('../pages/packages'));