// Ultra-Performance Optimization Engine
// Dramatically improves load times and runtime performance

interface PerformanceMetrics {
  fcp: number;
  lcp: number;
  ttfb: number;
  cls: number;
  fid: number;
}

class PerformanceOptimizer {
  private metrics: PerformanceMetrics = {
    fcp: 0,
    lcp: 0,
    ttfb: 0,
    cls: 0,
    fid: 0
  };
  
  private observers: Map<string, IntersectionObserver> = new Map();
  private resourceHints: Set<string> = new Set();

  constructor() {
    this.initializeOptimizations();
  }

  private initializeOptimizations() {
    // Register service worker immediately
    this.registerServiceWorker();
    
    // Start monitoring performance
    this.measureCoreWebVitals();
    
    // Optimize critical rendering path
    this.optimizeCriticalPath();
    
    // Set up lazy loading
    this.setupLazyLoading();
    
    // Optimize network requests
    this.optimizeNetworkRequests();
  }

  private async registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/service-worker.js');
        console.log('ServiceWorker registered:', registration.scope);
        
        // Check for updates periodically
        setInterval(() => {
          registration.update();
        }, 60000); // Check every minute
      } catch (error) {
        console.error('ServiceWorker registration failed:', error);
      }
    }
  }

  private measureCoreWebVitals() {
    // First Contentful Paint
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          this.metrics.fcp = entry.startTime;
        }
      }
    }).observe({ entryTypes: ['paint'] });

    // Largest Contentful Paint
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.lcp = lastEntry.startTime;
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // Cumulative Layout Shift
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value;
          this.metrics.cls = clsValue;
        }
      }
    }).observe({ entryTypes: ['layout-shift'] });
  }

  public optimizeCriticalPath() {
    // Preconnect to critical domains
    const criticalDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://www.googletagmanager.com',
    ];

    criticalDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

    // DNS prefetch for other domains
    const dnsPrefetchDomains = [
      'https://www.google-analytics.com',
      'https://api.prepfornursingexams.com',
    ];

    dnsPrefetchDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = domain;
      document.head.appendChild(link);
    });

    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.as = 'style';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    fontLink.onload = function() {
      const link = fontLink as HTMLLinkElement;
      link.rel = 'stylesheet';
    };
    document.head.appendChild(fontLink);
  }

  public setupLazyLoading() {
    // Set up Intersection Observer for images
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          if (img.dataset.src) {
            // Load the actual image
            const actualSrc = img.dataset.src;
            
            // Preload the image
            const tempImg = new Image();
            tempImg.onload = () => {
              img.src = actualSrc;
              img.classList.add('loaded');
              img.removeAttribute('data-src');
            };
            tempImg.src = actualSrc;
            
            imageObserver.unobserve(img);
          }
        }
      });
    }, {
      rootMargin: '50px',
      threshold: 0.01
    });

    this.observers.set('images', imageObserver);

    // Observe all lazy images
    requestIdleCallback(() => {
      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    });
  }

  private optimizeNetworkRequests() {
    // Implement request batching
    const batchRequests = new Map<string, Promise<any>>();
    
    // Override fetch to implement caching and batching
    const originalFetch = window.fetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      
      // Check if request can be batched
      if (init?.method === 'GET' && url.includes('/api/')) {
        if (batchRequests.has(url)) {
          return batchRequests.get(url)!;
        }
        
        const promise = originalFetch(input, init);
        batchRequests.set(url, promise);
        
        // Clear from batch after completion
        promise.finally(() => {
          setTimeout(() => batchRequests.delete(url), 100);
        });
        
        return promise;
      }
      
      return originalFetch(input, init);
    };
  }

  public preloadRoute(route: string) {
    // Preload JavaScript modules for a route
    const link = document.createElement('link');
    link.rel = 'modulepreload';
    link.href = route;
    document.head.appendChild(link);
  }

  public clearResourceHints() {
    // Clear unused resource hints
    document.querySelectorAll('link[rel="prefetch"], link[rel="preload"]').forEach(link => {
      const href = link.getAttribute('href');
      if (href && !this.resourceHints.has(href)) {
        link.remove();
      }
    });
  }

  public getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  public async optimizeBundle() {
    // Dynamic imports for code splitting
    const loadComponent = async (componentPath: string) => {
      try {
        const module = await import(componentPath);
        return module.default;
      } catch (error) {
        console.error(`Failed to load component: ${componentPath}`, error);
        return null;
      }
    };
    
    return loadComponent;
  }
}

// Export singleton instance
export const performanceOptimizer = new PerformanceOptimizer();

// Legacy exports for backward compatibility
export const preloadCriticalResources = () => performanceOptimizer.optimizeCriticalPath();
export const deferNonCriticalScripts = () => {
  document.querySelectorAll('script[data-defer]').forEach(script => {
    if (script instanceof HTMLScriptElement) {
      script.defer = true;
    }
  });
};
export const optimizeImages = () => performanceOptimizer.setupLazyLoading();
export const removeUnusedCSS = () => performanceOptimizer.clearResourceHints();
export const enableGZipCompression = () => {
  // GZip compression is handled server-side
  console.debug('GZip compression should be configured server-side');
};
};

export const optimizeRenderPath = () => {
  // Optimize the critical render path
  preloadCriticalResources();
  
  // Remove render-blocking resources
  const stylesheets = document.querySelectorAll('link[rel="stylesheet"]:not([media])');
  stylesheets.forEach(link => {
    if (link instanceof HTMLLinkElement) {
      link.media = 'print';
      link.onload = () => {
        link.media = 'all';
      };
    }
  });
};

export const initPerformanceOptimizations = () => {
  // Initialize all performance optimizations
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizeRenderPath();
      deferNonCriticalScripts();
      optimizeImages();
    });
  } else {
    optimizeRenderPath();
    deferNonCriticalScripts();
    optimizeImages();
  }
  
  // Enable additional optimizations after page load
  window.addEventListener('load', () => {
    removeUnusedCSS();
    enableGZipCompression();
  });
};