import { useEffect } from 'react';

export function useFOUCPrevention() {
  useEffect(() => {
    // Double-check that styles are loaded and show content
    const ensureVisible = () => {
      // Check if Tailwind styles are working
      const testEl = document.createElement('div');
      testEl.className = 'text-green-600';
      document.body.appendChild(testEl);
      const computedColor = window.getComputedStyle(testEl).color;
      document.body.removeChild(testEl);
      
      // If styles are applied
      if (computedColor && computedColor !== 'rgba(0, 0, 0, 0)') {
        document.documentElement.classList.add('app-ready');
        document.documentElement.style.visibility = 'visible';
        document.documentElement.style.opacity = '1';
      }
    };
    
    // Run check after a short delay to ensure everything is loaded
    const timer = setTimeout(ensureVisible, 50);
    
    return () => clearTimeout(timer);
  }, []);
}