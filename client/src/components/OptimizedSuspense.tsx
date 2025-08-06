import { Suspense, ReactNode } from 'react';
import { useMobileOptimization } from '@/hooks/useMobileOptimization';

interface OptimizedSuspenseProps {
  children: ReactNode;
  fallback?: ReactNode;
  priority?: 'high' | 'medium' | 'low';
}

const OptimizedSuspense = ({ 
  children, 
  fallback, 
  priority = 'medium' 
}: OptimizedSuspenseProps) => {
  const { isMobile, connectionSpeed } = useMobileOptimization();
  
  // Create optimized fallback based on priority and device
  const createFallback = () => {
    if (fallback) return fallback;
    
    const baseClasses = "animate-pulse rounded-lg bg-gray-100";
    
    if (priority === 'high') {
      // Critical content - show detailed skeleton
      return (
        <div className="space-y-4 p-6">
          <div className={`h-8 w-3/4 ${baseClasses}`} />
          <div className={`h-4 w-full ${baseClasses}`} />
          <div className={`h-4 w-5/6 ${baseClasses}`} />
          <div className={`h-32 w-full ${baseClasses}`} />
        </div>
      );
    }
    
    if (priority === 'low' && (isMobile || connectionSpeed === 'slow')) {
      // Low priority + constraints - minimal skeleton
      return (
        <div className="p-4">
          <div className={`h-6 w-1/2 ${baseClasses}`} />
        </div>
      );
    }
    
    // Medium priority default
    return (
      <div className="space-y-3 p-4">
        <div className={`h-6 w-2/3 ${baseClasses}`} />
        <div className={`h-16 w-full ${baseClasses}`} />
      </div>
    );
  };

  return (
    <Suspense fallback={createFallback()}>
      {children}
    </Suspense>
  );
};

export default OptimizedSuspense;