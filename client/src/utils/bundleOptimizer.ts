// Bundle Size Optimizer and Monitor
// Tracks bundle size and provides real-time optimization suggestions

interface BundleMetrics {
  totalSize: number;
  jsSize: number;
  cssSize: number;
  imageSize: number;
  chunkSizes: Map<string, number>;
  loadTime: number;
  healthScore: number;
}

export class BundleOptimizer {
  private metrics: BundleMetrics = {
    totalSize: 0,
    jsSize: 0,
    cssSize: 0,
    imageSize: 0,
    chunkSizes: new Map(),
    loadTime: 0,
    healthScore: 100
  };

  private performanceObserver: PerformanceObserver | null = null;
  private resourceTimings: PerformanceResourceTiming[] = [];

  constructor() {
    this.startMonitoring();
    this.optimizeChunks();
  }

  private startMonitoring() {
    // Monitor resource loading
    this.performanceObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries() as PerformanceResourceTiming[];
      entries.forEach(entry => {
        this.resourceTimings.push(entry);
        this.updateMetrics(entry);
      });
      this.calculateHealthScore();
      this.logOptimizationSuggestions();
    });

    this.performanceObserver.observe({ entryTypes: ['resource', 'navigation'] });
  }

  private updateMetrics(entry: PerformanceResourceTiming) {
    const size = entry.transferSize || 0;
    const name = entry.name;

    if (name.includes('.js')) {
      this.metrics.jsSize += size;
    } else if (name.includes('.css')) {
      this.metrics.cssSize += size;
    } else if (name.match(/\.(jpg|jpeg|png|gif|webp|svg)/)) {
      this.metrics.imageSize += size;
    }

    this.metrics.totalSize += size;
    
    // Track chunk sizes
    const chunkName = this.extractChunkName(name);
    if (chunkName) {
      const currentSize = this.metrics.chunkSizes.get(chunkName) || 0;
      this.metrics.chunkSizes.set(chunkName, currentSize + size);
    }

    // Update load time
    this.metrics.loadTime = Math.max(this.metrics.loadTime, entry.responseEnd);
  }

  private extractChunkName(url: string): string | null {
    const match = url.match(/\/([^/]+)\.(js|css)$/);
    return match ? match[1] : null;
  }

  private calculateHealthScore() {
    let score = 100;
    
    // Penalize based on total size
    if (this.metrics.totalSize > 5000000) score -= 40; // > 5MB
    else if (this.metrics.totalSize > 3000000) score -= 25; // > 3MB
    else if (this.metrics.totalSize > 1000000) score -= 10; // > 1MB
    
    // Penalize based on JS size
    if (this.metrics.jsSize > 500000) score -= 20; // > 500KB
    else if (this.metrics.jsSize > 300000) score -= 10; // > 300KB
    
    // Penalize based on CSS size
    if (this.metrics.cssSize > 100000) score -= 10; // > 100KB
    
    // Penalize based on load time
    if (this.metrics.loadTime > 5000) score -= 30; // > 5s
    else if (this.metrics.loadTime > 3000) score -= 15; // > 3s
    else if (this.metrics.loadTime > 1500) score -= 5; // > 1.5s
    
    this.metrics.healthScore = Math.max(0, score);
  }

  private optimizeChunks() {
    // Dynamic import optimization
    this.implementCodeSplitting();
    this.lazyLoadComponents();
    this.preloadCriticalChunks();
  }

  private implementCodeSplitting() {
    // Mark heavy libraries for dynamic import
    const heavyLibraries = [
      'recharts',
      'framer-motion',
      '@radix-ui',
      'react-icons',
    ];

    // Suggest code splitting for these libraries
    heavyLibraries.forEach(lib => {
      console.debug(`Consider lazy loading: ${lib}`);
    });
  }

  private lazyLoadComponents() {
    // Implement intersection observer for component lazy loading
    const lazyComponents = document.querySelectorAll('[data-lazy-component]');
    
    if (lazyComponents.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const componentName = entry.target.getAttribute('data-lazy-component');
            if (componentName) {
              this.loadComponent(componentName);
              observer.unobserve(entry.target);
            }
          }
        });
      }, {
        rootMargin: '50px'
      });

      lazyComponents.forEach(component => observer.observe(component));
    }
  }

  private async loadComponent(componentName: string) {
    try {
      // Dynamic import based on component name with Vite ignore comment
      const module = await import(/* @vite-ignore */ `../components/${componentName}`);
      console.debug(`Loaded component: ${componentName}`);
      return module.default;
    } catch (error) {
      console.error(`Failed to load component: ${componentName}`, error);
    }
  }

  private preloadCriticalChunks() {
    // Preload critical chunks for better performance
    const criticalChunks = [
      '/js/react-vendor',
      '/js/ui-vendor',
    ];

    criticalChunks.forEach(chunk => {
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.href = chunk + '.js';
      document.head.appendChild(link);
    });
  }

  private logOptimizationSuggestions() {
    const suggestions: string[] = [];
    
    if (this.metrics.jsSize > 300000) {
      suggestions.push('• JavaScript bundle is large. Consider code splitting.');
    }
    
    if (this.metrics.cssSize > 100000) {
      suggestions.push('• CSS bundle is large (>100KB). Remove unused styles.');
    }
    
    if (this.metrics.imageSize > 1000000) {
      suggestions.push('• Images are heavy (>1MB). Optimize and use WebP format.');
    }
    
    if (this.metrics.loadTime > 3000) {
      suggestions.push('• Page load time is slow (>3s). Optimize critical resources.');
    }
    
    // Check for large chunks
    this.metrics.chunkSizes.forEach((size, name) => {
      if (size > 250000) {
        suggestions.push(`• Chunk "${name}" is large (${Math.round(size/1024)}KB). Consider splitting.`);
      }
    });

    if (suggestions.length > 0 || this.metrics.healthScore < 80) {
      console.group('📊 Bundle Performance Report');
      console.log(`Health Score: ${this.metrics.healthScore}/100`);
      console.log(`Total Bundle Size: ${this.formatSize(this.metrics.totalSize)}`);
      console.log(`JavaScript: ${this.formatSize(this.metrics.jsSize)}`);
      console.log(`CSS: ${this.formatSize(this.metrics.cssSize)}`);
      console.log(`Images: ${this.formatSize(this.metrics.imageSize)}`);
      console.log(`Load Time: ${Math.round(this.metrics.loadTime)}ms`);
      
      if (suggestions.length > 0) {
        console.group('⚠️ Optimization Recommendations');
        suggestions.forEach(s => console.log(s));
        console.groupEnd();
      }
      
      console.groupEnd();
    } else {
      console.info('Bundle optimization active');
    }
  }

  private formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  public getMetrics(): BundleMetrics {
    return { ...this.metrics };
  }

  public clearCache() {
    // Clear module cache for fresh load
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => caches.delete(name));
      });
    }
  }

  public prefetchRoute(route: string) {
    // Prefetch resources for a route
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = route;
    document.head.appendChild(link);
  }
}

// Export singleton instance
export const bundleOptimizer = new BundleOptimizer();