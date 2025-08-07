import { ReactNode, useEffect } from 'react';
import { PerformanceMonitor } from '@/utils/performance';

interface MobileOptimizedProps {
  children: ReactNode;
  className?: string;
}

export function MobileOptimized({ children, className = '' }: MobileOptimizedProps) {
  useEffect(() => {
    const monitor = PerformanceMonitor.getInstance();
    
    // Add mobile-specific optimizations
    if (monitor.shouldReduceAnimations()) {
      document.documentElement.classList.add('reduced-motion');
    }

    // Add GPU acceleration hints for mobile
    const mobileElements = document.querySelectorAll('.mobile-optimized');
    mobileElements.forEach(el => {
      (el as HTMLElement).style.transform = 'translateZ(0)';
    });

    // Optimize touch handling
    const touchElements = document.querySelectorAll('button, a, [role="button"]');
    touchElements.forEach(el => {
      (el as HTMLElement).style.touchAction = 'manipulation';
    });
  }, []);

  return (
    <div className={`mobile-optimized ${className}`}>
      {children}
    </div>
  );
}