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
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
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
    // Optimize for mobile performance
    if ('serviceWorker' in navigator) {
      // Enable service worker for mobile caching
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration failed, continue silently
      });
    }

    // Reduce animations on slow connections
    const connection = (navigator as any).connection;
    if (connection && (connection.effectiveType === '2g' || connection.effectiveType === '3g')) {
      document.documentElement.style.setProperty('--animation-duration', '0ms');
    }

    // Optimize scroll performance
    const optimizeScroll = () => {
      document.body.style.overscrollBehavior = 'none';
    };

    optimizeScroll();
  }, []);
};

export default useMobileOptimization;