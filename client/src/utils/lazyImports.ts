import { lazy } from 'react';

// Lazy load heavy components to reduce initial bundle size
export const LazyDashboard = lazy(() => import('@/pages/dashboard'));
export const LazyPracticeQuestions = lazy(() => import('@/pages/practice-questions'));
export const LazyAdmin = lazy(() => import('@/pages/admin'));
// export const LazyChat = lazy(() => import('@/pages/chat')); // Module not found
export const LazyRegister = lazy(() => import('@/pages/register'));
export const LazyFreeTrial = lazy(() => import('@/pages/free-trial'));
export const LazyPracticeFreeTrialPage = lazy(() => import('@/pages/practice-free-trial'));

// Lazy load UI components that are not immediately visible
export const LazyChart = lazy(() => import('recharts').then(module => ({ default: module.LineChart })));
// export const LazyPaymentForm = lazy(() => import('@/components/PaymentForm')); // Module not found

// Code splitting for different exam types
// export const LazyNCLEXContent = lazy(() => import('@/components/exam-content/NCLEXContent')); // Module not found
// export const LazyTEASContent = lazy(() => import('@/components/exam-content/TEASContent')); // Module not found
// export const LazyHESIContent = lazy(() => import('@/components/exam-content/HESIContent')); // Module not found

// Utility for dynamic imports with error handling
export const dynamicImport = async <T>(importFn: () => Promise<T>): Promise<T> => {
  try {
    return await importFn();
  } catch (error) {
    console.error('Dynamic import failed:', error);
    throw error;
  }
};

// Preload critical routes for better perceived performance
export const preloadCriticalRoutes = () => {
  // Preload landing page components
  import('@/pages/landing');
  import('@/pages/courses');
  
  // Preload authentication components
  import('@/components/ui/button');
  import('@/components/ui/card');
};

// Conditional imports based on user authentication
export const loadAuthenticatedComponents = async () => {
  const [Dashboard, PracticeQuestions] = await Promise.all([
    import('@/pages/dashboard'),
    import('@/pages/practice-questions')
  ]);
  
  return { Dashboard, PracticeQuestions };
};

export default {
  LazyDashboard,
  LazyPracticeQuestions,
  LazyAdmin,
  // LazyChat, // Module not found
  LazyRegister,
  LazyFreeTrial,
  LazyPracticeFreeTrialPage,
  preloadCriticalRoutes,
  loadAuthenticatedComponents
};