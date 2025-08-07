import { useEffect, useState } from 'react';

interface MobileOptimization {
  isMobile: boolean;
  isTablet: boolean;
  touchDevice: boolean;
  screenSize: 'mobile' | 'tablet' | 'desktop';
  orientation: 'portrait' | 'landscape';
  connectionSpeed: 'slow' | 'fast' | 'unknown';
}

export const useMobileOptimization = (): MobileOptimization => {
  const [optimization, setOptimization] = useState<MobileOptimization>({
    isMobile: false,
    isTablet: false,
    touchDevice: false,
    screenSize: 'desktop',
    orientation: 'portrait',
    connectionSpeed: 'unknown'
  });

  useEffect(() => {
    const updateOptimization = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isMobile = width < 640;  // More restrictive mobile breakpoint
      const isTablet = width >= 640 && width < 1024;
      const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      let screenSize: 'mobile' | 'tablet' | 'desktop' = 'desktop';
      if (isMobile) screenSize = 'mobile';
      else if (isTablet) screenSize = 'tablet';
      
      const orientation = height > width ? 'portrait' : 'landscape';
      
      // Detect connection speed
      let connectionSpeed: 'slow' | 'fast' | 'unknown' = 'unknown';
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        if (connection.effectiveType === '2g' || connection.effectiveType === '3g') {
          connectionSpeed = 'slow';
        } else {
          connectionSpeed = 'fast';
        }
      }

      setOptimization({
        isMobile,
        isTablet,
        touchDevice,
        screenSize,
        orientation,
        connectionSpeed
      });
    };

    updateOptimization();
    window.addEventListener('resize', updateOptimization);
    window.addEventListener('orientationchange', updateOptimization);

    return () => {
      window.removeEventListener('resize', updateOptimization);
      window.removeEventListener('orientationchange', updateOptimization);
    };
  }, []);

  return optimization;
};

// Mobile performance optimization hook
export const useMobilePerformance = () => {
  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    
    if (!isMobile) return;

    // Optimize for mobile performance
    if ('serviceWorker' in navigator) {
      // Enable service worker for mobile caching
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration failed, continue silently
      });
    }

    // Critical mobile optimizations
    const mobileOptimizations = () => {
      // Prevent zoom on input focus (iOS)
      const preventZoom = (e: Event) => {
        const target = e.target as HTMLInputElement;
        if (target && target.tagName === 'INPUT') {
          const fontSize = parseInt(window.getComputedStyle(target).fontSize);
          if (fontSize < 16) {
            target.style.fontSize = '16px';
          }
        }
      };

      // Optimize scrolling performance
      document.body.style.overscrollBehavior = 'none';
      (document.body.style as any).WebkitOverflowScrolling = 'touch';
      
      // Remove 300ms tap delay
      document.body.style.touchAction = 'manipulation';
      
      // Optimize paint performance
      document.documentElement.style.setProperty('--webkit-font-smoothing', 'antialiased');
      
      // Reduce animations on slow connections
      const connection = (navigator as any).connection;
      if (connection) {
        if (connection.effectiveType === '2g' || connection.effectiveType === '3g') {
          document.documentElement.style.setProperty('--animation-duration', '0ms');
          document.documentElement.classList.add('reduced-motion');
        }
        
        // Preload hint for better performance
        if (connection.effectiveType === '4g') {
          const link = document.createElement('link');
          link.rel = 'dns-prefetch';
          link.href = '//fonts.googleapis.com';
          document.head.appendChild(link);
        }
      }

      // Add event listeners
      document.addEventListener('focusin', preventZoom);
      
      return () => {
        document.removeEventListener('focusin', preventZoom);
      };
    };

    const cleanup = mobileOptimizations();
    
    // Cleanup on component unmount
    return cleanup;
  }, []);
};

export default useMobileOptimization;