import React, { useEffect } from 'react';

export const useFOUCPrevention = () => {
  useEffect(() => {
    // Check if styles are loaded by testing a Tailwind class
    const checkStylesLoaded = () => {
      const testElement = document.createElement('div');
      testElement.className = 'bg-green-600 text-white p-4';
      testElement.style.visibility = 'hidden';
      testElement.style.position = 'absolute';
      testElement.style.top = '-9999px';
      document.body.appendChild(testElement);

      const styles = window.getComputedStyle(testElement);
      const hasStyles = styles.backgroundColor === 'rgb(34, 197, 94)' || 
                       styles.backgroundColor === '#16a34a' ||
                       styles.color === 'rgb(255, 255, 255)' ||
                       styles.color === '#ffffff';

      document.body.removeChild(testElement);
      return hasStyles;
    };

    // Show content when styles are ready
    const showContent = () => {
      if (checkStylesLoaded()) {
        document.documentElement.classList.add('app-ready');
        document.documentElement.style.visibility = 'visible';
        document.documentElement.style.opacity = '1';
        
        // Also show the root element
        const root = document.getElementById('root');
        if (root) {
          root.style.visibility = 'visible';
          root.style.opacity = '1';
        }
        
        return true;
      }
      return false;
    };

    // Try immediately
    if (!showContent()) {
      // If not ready, check periodically
      const checkInterval = setInterval(() => {
        if (showContent()) {
          clearInterval(checkInterval);
        }
      }, 50);

      // Cleanup interval after 3 seconds max
      setTimeout(() => {
        clearInterval(checkInterval);
        // Force show after 3 seconds regardless
        if (!document.documentElement.classList.contains('app-ready')) {
          showContent();
        }
      }, 3000);
    }
  }, []);
};