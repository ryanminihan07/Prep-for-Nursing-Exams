// Performance monitoring and optimization utilities

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Record<string, number> = {};

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Measure Core Web Vitals
  measureWebVitals() {
    // First Contentful Paint (FCP)
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const fcp = entries[0];
      this.metrics.fcp = fcp.startTime;
      console.table({ FCP: `${fcp.startTime.toFixed(2)}ms` });
    });
    fcpObserver.observe({ entryTypes: ['paint'] });

    // Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.lcp = lastEntry.startTime;
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value;
        }
      }
      this.metrics.cls = clsValue;
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });

    // Time to Interactive (TTI)
    if (typeof performance !== 'undefined' && 'navigation' in performance) {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      this.metrics.tti = navigationEntry.domInteractive;
    }
  }

  // Bundle size monitoring
  measureBundleSize() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      this.metrics.heapUsed = memory.usedJSHeapSize;
      this.metrics.heapTotal = memory.totalJSHeapSize;
    }

    // Resource timing for bundle analysis
    const resources = performance.getEntriesByType('resource');
    const jsResources = resources.filter(r => r.name.includes('.js'));
    const cssResources = resources.filter(r => r.name.includes('.css'));
    
    const totalJSSize = jsResources.reduce((sum, r) => sum + (r as any).transferSize || 0, 0);
    const totalCSSSize = cssResources.reduce((sum, r) => sum + (r as any).transferSize || 0, 0);

    this.metrics.jsSize = totalJSSize;
    this.metrics.cssSize = totalCSSSize;
  }

  // Network-aware loading
  getConnectionType(): string {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      return connection.effectiveType || 'unknown';
    }
    return 'unknown';
  }

  // Optimize based on connection speed
  shouldReduceAnimations(): boolean {
    const connection = this.getConnectionType();
    return connection === 'slow-2g' || connection === '2g';
  }

  // Report performance metrics
  getMetrics() {
    this.measureBundleSize();
    
    const report = {
      fcp: this.metrics.fcp || 0,
      lcp: this.metrics.lcp || 0,
      cls: this.metrics.cls || 0,
      tti: this.metrics.tti || 0,
      heapUsed: Math.round((this.metrics.heapUsed || 0) / 1024 / 1024), // MB
      jsSize: Math.round((this.metrics.jsSize || 0) / 1024), // KB
      cssSize: Math.round((this.metrics.cssSize || 0) / 1024), // KB
      connection: this.getConnectionType()
    };

    return report;
  }

  // Performance scoring
  calculateScore(): number {
    const metrics = this.getMetrics();
    let score = 100;

    // FCP scoring (target: < 1.8s)
    if (metrics.fcp > 1800) score -= 20;
    else if (metrics.fcp > 3000) score -= 40;

    // LCP scoring (target: < 2.5s)
    if (metrics.lcp > 2500) score -= 20;
    else if (metrics.lcp > 4000) score -= 40;

    // CLS scoring (target: < 0.1)
    if (metrics.cls > 0.1) score -= 15;
    else if (metrics.cls > 0.25) score -= 30;

    // Bundle size scoring
    if (metrics.jsSize > 500) score -= 10; // > 500KB JS
    if (metrics.cssSize > 100) score -= 10; // > 100KB CSS

    return Math.max(0, score);
  }
}

// Critical resource hints
export function addResourceHints() {
  const head = document.head;

  // Preconnect to critical domains
  const preconnects = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
  ];

  preconnects.forEach(href => {
    if (!document.querySelector(`link[href="${href}"]`)) {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = href;
      link.crossOrigin = 'anonymous';
      head.appendChild(link);
    }
  });
}

// Memory management
export function optimizeMemory() {
  // Force garbage collection hint (if available)
  if ('gc' in window && typeof (window as any).gc === 'function') {
    setTimeout(() => (window as any).gc(), 1000);
  }

  // Clear unused timers
  const highestTimeoutId = setTimeout(() => {}, 0);
  clearTimeout(highestTimeoutId);
  for (let i = 1; i < 1000; i++) { // Clear first 1000 potential timer IDs
    clearTimeout(i);
  }
}

// Initialize performance monitoring
export function initPerformanceMonitoring() {
  const monitor = PerformanceMonitor.getInstance();
  
  // Start monitoring immediately
  monitor.measureWebVitals();
  
  // Report metrics after page load
  if (document.readyState === 'complete') {
    setTimeout(() => reportMetrics(), 100);
  } else {
    window.addEventListener('load', () => {
      setTimeout(() => reportMetrics(), 100);
    });
  }
}

function reportMetrics() {
  const monitor = PerformanceMonitor.getInstance();
  const metrics = monitor.getMetrics();
  const score = monitor.calculateScore();
  
  console.group('📊 Performance Report');
  console.log(`Performance Score: ${score}/100`);
  console.table(metrics);
  
  if (score < 70) {
    console.group('⚠️ Optimization Recommendations');
    if (metrics.fcp > 1800) console.log('• FCP is slow (>1.8s). Optimize critical rendering path.');
    if (metrics.lcp > 2500) console.log('• LCP is slow (>2.5s). Optimize largest contentful element.');
    if (metrics.cls > 0.1) console.log('• CLS is high (>0.1). Prevent layout shifts.');
    if (metrics.jsSize > 500) console.log('• JS bundle is large (>500KB). Implement code splitting.');
    if (metrics.cssSize > 100) console.log('• CSS bundle is large (>100KB). Remove unused styles.');
    console.groupEnd();
  }
  
  console.groupEnd();
}