import { useEffect } from 'react';

export const useFOUCPrevention = () => {
  useEffect(() => {
    // Immediately show content to prevent FOUC
    // Since we're loading CSS inline, we don't need complex checks
    try {
      document.documentElement.classList.add('app-ready');
      document.documentElement.style.visibility = 'visible';
      document.documentElement.style.opacity = '1';
      
      const root = document.getElementById('root');
      if (root) {
        root.style.visibility = 'visible';
        root.style.opacity = '1';
      }
    } catch (error) {
      console.error('FOUC prevention error:', error);
      // Still try to show content even if there's an error
      document.documentElement.style.visibility = 'visible';
    }
  }, []);
};