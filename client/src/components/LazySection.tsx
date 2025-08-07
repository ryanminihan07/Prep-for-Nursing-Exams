import { memo, ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface LazySectionProps {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
  rootMargin?: string;
}

const LazySection = memo(({ 
  children, 
  className = '', 
  fallback = <div className="h-32 bg-gray-50 animate-pulse rounded-lg" />,
  rootMargin = '100px'
}: LazySectionProps) => {
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin,
    freezeOnceVisible: true
  });

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : fallback}
    </div>
  );
});

LazySection.displayName = 'LazySection';
export default LazySection;