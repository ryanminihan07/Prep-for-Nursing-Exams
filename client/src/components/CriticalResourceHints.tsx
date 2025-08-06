import { useEffect } from 'react';

export const CriticalResourceHints = () => {
  useEffect(() => {
    // Add critical resource hints for mobile performance
    const addResourceHint = (rel: string, href: string, as?: string) => {
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (as) link.setAttribute('as', as);
      document.head.appendChild(link);
    };

    // DNS prefetch for external resources
    addResourceHint('dns-prefetch', '//fonts.googleapis.com');
    addResourceHint('dns-prefetch', '//www.googletagmanager.com');
    
    // Preconnect for critical third-party resources
    addResourceHint('preconnect', 'https://fonts.googleapis.com');
    addResourceHint('preconnect', 'https://fonts.gstatic.com');

    // Only add performance hints if not on slow connection
    const connection = (navigator as any).connection;
    if (!connection || connection.effectiveType !== '2g') {
      // Preload critical fonts
      addResourceHint('preload', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', 'style');
    }
  }, []);

  return null;
};

export default CriticalResourceHints;