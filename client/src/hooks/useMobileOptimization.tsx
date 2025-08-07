import { useState, useEffect } from 'react';

interface MobileOptimizationHook {
  isMobile: boolean;
  isSlowConnection: boolean;
  shouldReduceAnimations: boolean;
  devicePixelRatio: number;
}

export function useMobileOptimization(): MobileOptimizationHook {
  const [isMobile, setIsMobile] = useState(false);
  const [isSlowConnection, setIsSlowConnection] = useState(false);
  const [devicePixelRatio, setDevicePixelRatio] = useState(1);

  useEffect(() => {
    // Detect mobile device
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      setDevicePixelRatio(window.devicePixelRatio || 1);
    };

    // Detect slow connection
    const checkConnection = () => {
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        const slowTypes = ['slow-2g', '2g'];
        setIsSlowConnection(slowTypes.includes(connection.effectiveType));
      }
    };

    checkMobile();
    checkConnection();

    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const shouldReduceAnimations = isSlowConnection || 
    (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return {
    isMobile,
    isSlowConnection,
    shouldReduceAnimations,
    devicePixelRatio
  };
}