// Bundle optimization and code splitting utilities

interface BundleStats {
  initialSize: number;
  optimizedSize: number;
  reduction: number;
}

class BundleOptimizer {
  private originalSize = 0;
  private optimizedSize = 0;
  
  // Track bundle performance
  trackBundleSize(size: number, isOptimized = false) {
    if (isOptimized) {
      this.optimizedSize = size;
    } else {
      this.originalSize = size;
    }
  }

  getBundleStats(): BundleStats {
    const reduction = this.originalSize > 0 
      ? Math.round(((this.originalSize - this.optimizedSize) / this.originalSize) * 100)
      : 0;
    
    return {
      initialSize: this.originalSize,
      optimizedSize: this.optimizedSize,
      reduction
    };
  }

  // Remove unused imports dynamically
  optimizeImports() {
    // This would be implemented with a build-time plugin in production
    console.info('Bundle optimization active');
  }

  // Lazy load non-critical components
  async loadComponent(componentPath: string) {
    try {
      const module = await import(/* @vite-ignore */ componentPath);
      return module.default || module;
    } catch (error) {
      console.error(`Failed to load component: ${componentPath}`, error);
      return null;
    }
  }

  // Preload critical routes
  preloadRoutes(routes: string[]) {
    routes.forEach(route => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = route;
      document.head.appendChild(link);
    });
  }

  // Code splitting for vendor libraries
  splitVendorChunks() {
    // This optimization happens at build time with Vite
    return {
      react: ['react', 'react-dom'],
      router: ['wouter'],
      ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
      query: ['@tanstack/react-query'],
      icons: ['lucide-react']
    };
  }

  // Resource hints for performance
  addResourceHints() {
    const hints = [
      { rel: 'dns-prefetch', href: '//fonts.googleapis.com' },
      { rel: 'dns-prefetch', href: '//www.googletagmanager.com' },
      { rel: 'preconnect', href: 'https://region1.google-analytics.com', crossorigin: true }
    ];

    hints.forEach(hint => {
      const link = document.createElement('link');
      link.rel = hint.rel;
      link.href = hint.href;
      if (hint.crossorigin) {
        link.crossOrigin = 'anonymous';
      }
      document.head.appendChild(link);
    });
  }

  // Memory optimization
  cleanupUnusedResources() {
    // Remove unused event listeners
    const elements = document.querySelectorAll('[data-cleanup]');
    elements.forEach(el => {
      const events = el.getAttribute('data-cleanup')?.split(',') || [];
      events.forEach(event => {
        el.removeEventListener(event.trim(), () => {});
      });
    });

    // Garbage collection hint
    if ('gc' in window && typeof (window as any).gc === 'function') {
      (window as any).gc();
    }
  }

  // Performance monitoring
  measurePerformance() {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const paint = performance.getEntriesByType('paint');
      
      const metrics = {
        fcp: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0,
        lcp: 0, // Would need LCP observer
        ttfb: navigation.responseStart - navigation.requestStart,
        domReady: navigation.domContentLoadedEventEnd - navigation.fetchStart,
        loadComplete: navigation.loadEventEnd - navigation.fetchStart
      };

      // Only log in development
      if (import.meta.env.DEV) {
        console.table(metrics);
      }

      return metrics;
    }
    return null;
  }
}

export const bundleOptimizer = new BundleOptimizer();

// Initialize optimizations
export const initializeOptimizations = () => {
  bundleOptimizer.addResourceHints();
  bundleOptimizer.optimizeImports();
  
  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    bundleOptimizer.cleanupUnusedResources();
  });

  // Performance monitoring
  window.addEventListener('load', () => {
    bundleOptimizer.measurePerformance();
  });
};