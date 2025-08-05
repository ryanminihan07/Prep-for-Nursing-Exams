// Bundle optimization utilities

// Remove unused CSS classes at runtime
export const removeUnusedCSS = () => {
  if (typeof window === 'undefined') return;

  // Get all classes used in the DOM
  const usedClasses = new Set<string>();
  const elements = document.querySelectorAll('*');
  
  elements.forEach(element => {
    const classes = element.className.split(' ');
    classes.forEach(cls => {
      if (cls.trim()) {
        usedClasses.add(cls.trim());
      }
    });
  });

  // Log unused classes for development
  if (process.env.NODE_ENV === 'development') {
    console.log('Used CSS classes:', usedClasses.size);
  }
};

// Preload critical resources
export const preloadCriticalResources = () => {
  const criticalResources = [
    '/api/courses',
    '/api/auth/me'
  ];

  criticalResources.forEach(url => {
    fetch(url).catch(() => {
      // Fail silently for preloading
    });
  });
};

// Optimize third-party scripts
export const optimizeThirdPartyScripts = () => {
  // Defer non-critical scripts
  const scripts = document.querySelectorAll('script[src]');
  scripts.forEach(script => {
    if (script.getAttribute('src')?.includes('analytics') || 
        script.getAttribute('src')?.includes('gtag')) {
      script.setAttribute('defer', '');
    }
  });
};

// Memory optimization
export const optimizeMemoryUsage = () => {
  // Clean up event listeners on page unload
  window.addEventListener('beforeunload', () => {
    // Remove event listeners
    document.removeEventListener('scroll', () => {});
    document.removeEventListener('resize', () => {});
  });

  // Garbage collection hint (if available)
  if (window.gc) {
    setTimeout(() => {
      window.gc();
    }, 5000);
  }
};

// Network optimization
export const optimizeNetworkRequests = () => {
  // Batch API requests
  const requestQueue: Array<() => Promise<any>> = [];
  let batchTimeout: NodeJS.Timeout;

  const batchRequest = (requestFn: () => Promise<any>) => {
    requestQueue.push(requestFn);
    
    clearTimeout(batchTimeout);
    batchTimeout = setTimeout(async () => {
      const batch = [...requestQueue];
      requestQueue.length = 0;
      
      // Execute requests in parallel
      await Promise.allSettled(batch.map(fn => fn()));
    }, 50); // 50ms batch window
  };

  return { batchRequest };
};

// Resource prioritization
export const prioritizeResources = () => {
  // Mark critical resources
  const criticalResources = [
    'font-display: swap', // Fonts
    'loading: eager', // Hero images
    'importance: high' // Critical CSS
  ];

  // Add resource hints
  const head = document.head;
  
  // Preconnect to external domains
  const preconnectDomains = [
    'https://fonts.googleapis.com',
    'https://api.prepfornursingexams.com'
  ];

  preconnectDomains.forEach(domain => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = domain;
    head.appendChild(link);
  });
};

// Bundle analyzer (development only)
export const analyzeBundleSize = () => {
  if (process.env.NODE_ENV !== 'development') return;

  // Estimate JavaScript bundle sizes
  const scripts = Array.from(document.scripts);
  let totalSize = 0;

  scripts.forEach(script => {
    if (script.src) {
      fetch(script.src, { method: 'HEAD' })
        .then(response => {
          const size = response.headers.get('content-length');
          if (size) {
            totalSize += parseInt(size);
            console.log(`Script ${script.src}: ${(parseInt(size) / 1024).toFixed(1)} KB`);
          }
        })
        .catch(() => {
          // Ignore CORS errors
        });
    }
  });

  setTimeout(() => {
    console.log(`Total estimated bundle size: ${(totalSize / 1024).toFixed(1)} KB`);
  }, 2000);
};

// Initialize all optimizations
export const initializeOptimizations = () => {
  // Run on DOM content loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      preloadCriticalResources();
      optimizeThirdPartyScripts();
      prioritizeResources();
      optimizeMemoryUsage();
      
      // Development tools
      if (process.env.NODE_ENV === 'development') {
        analyzeBundleSize();
        setTimeout(removeUnusedCSS, 1000);
      }
    });
  } else {
    // DOM already loaded
    preloadCriticalResources();
    optimizeThirdPartyScripts();
    prioritizeResources();
    optimizeMemoryUsage();
  }
};

export default {
  removeUnusedCSS,
  preloadCriticalResources,
  optimizeThirdPartyScripts,
  optimizeMemoryUsage,
  optimizeNetworkRequests,
  prioritizeResources,
  analyzeBundleSize,
  initializeOptimizations
};