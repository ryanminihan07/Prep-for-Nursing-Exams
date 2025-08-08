// Fix render-blocking resources without affecting other metrics

export const eliminateRenderBlocking = () => {
  // Load stylesheets asynchronously to prevent render blocking
  const loadCSS = (href: string) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    link.onload = () => {
      link.onload = null;
      link.rel = 'stylesheet';
    };
    document.head.appendChild(link);
    
    // Fallback for browsers that don't support preload
    const noscript = document.createElement('noscript');
    const fallback = document.createElement('link');
    fallback.rel = 'stylesheet';
    fallback.href = href;
    noscript.appendChild(fallback);
    document.head.appendChild(noscript);
  };

  // Defer non-critical JavaScript
  const deferJS = (src: string) => {
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    document.head.appendChild(script);
  };

  // Optimize Google Analytics loading
  const optimizeAnalytics = () => {
    // Load GA script asynchronously after critical render
    window.addEventListener('load', () => {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${import.meta.env.VITE_GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
      
      // Initialize gtag only after script loads
      script.onload = () => {
        window.dataLayer = window.dataLayer || [];
        function gtag(...args: any[]) {
          window.dataLayer.push(args);
        }
        gtag('js', new Date());
        gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID);
      };
    });
  };

  // Remove forced reflows by batching DOM reads/writes
  const optimizeDOMOperations = () => {
    let rafId: number;
    const domOperations: (() => void)[] = [];
    
    const batchDOMOperations = () => {
      while (domOperations.length > 0) {
        const operation = domOperations.shift();
        if (operation) operation();
      }
    };
    
    // Schedule DOM operations in batches
    const scheduleDOMUpdate = (operation: () => void) => {
      domOperations.push(operation);
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          batchDOMOperations();
          rafId = 0;
        });
      }
    };
    
    return { scheduleDOMUpdate };
  };

  return {
    loadCSS,
    deferJS,
    optimizeAnalytics,
    optimizeDOMOperations
  };
};

// Initialize render blocking fixes
export const initRenderBlockingFixes = () => {
  const { optimizeAnalytics, optimizeDOMOperations } = eliminateRenderBlocking();
  
  // Apply fixes immediately
  optimizeAnalytics();
  const { scheduleDOMUpdate } = optimizeDOMOperations();
  
  // Expose DOM optimization utility globally for components
  (window as any).scheduleDOMUpdate = scheduleDOMUpdate;
};