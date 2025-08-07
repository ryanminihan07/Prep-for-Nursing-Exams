import { ReactNode, useEffect, useState } from 'react';

interface PerfectDisplayProps {
  children: ReactNode;
  className?: string;
}

export function PerfectDisplay({ children, className = '' }: PerfectDisplayProps) {
  const [isOptimized, setIsOptimized] = useState(false);

  useEffect(() => {
    // Ensure perfect visual rendering
    const optimizeDisplay = () => {
      // Force layout stability
      document.documentElement.style.setProperty('--scroll-behavior', 'smooth');
      
      // Prevent layout shifts
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        if (!img.width || !img.height) {
          img.style.aspectRatio = '16 / 9';
          img.style.objectFit = 'contain';
        }
      });

      // Optimize font rendering
      document.documentElement.style.setProperty('text-rendering', 'optimizeLegibility');
      document.documentElement.style.setProperty('-webkit-font-smoothing', 'antialiased');
      document.documentElement.style.setProperty('-moz-osx-font-smoothing', 'grayscale');

      // Ensure perfect button sizing
      const buttons = document.querySelectorAll('button');
      buttons.forEach(btn => {
        if (window.innerWidth <= 768) {
          btn.style.minHeight = '44px';
          btn.style.minWidth = '44px';
          btn.style.touchAction = 'manipulation';
        }
      });

      setIsOptimized(true);
    };

    // Run optimization
    optimizeDisplay();
    
    // Re-optimize on resize
    window.addEventListener('resize', optimizeDisplay);
    
    return () => window.removeEventListener('resize', optimizeDisplay);
  }, []);

  return (
    <div 
      className={`perfect-display ${isOptimized ? 'optimized' : ''} ${className}`}
      style={{
        '--webkit-backface-visibility': 'hidden',
        'backfaceVisibility': 'hidden',
        'transform': 'translateZ(0)',
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}