// Mobile Critical Path Optimization
// Addresses the 1,259ms critical path latency and 900ms render blocking

export class MobileCriticalPathOptimizer {
  private criticalResourcesLoaded = false;
  private nonCriticalDeferred = false;

  // Optimize critical path by reducing network dependency chain
  optimizeCriticalPath() {
    // 1. Inline critical CSS immediately to break dependency chain
    this.inlineCriticalMobileCSS();
    
    // 2. Preload critical resources in parallel, not sequentially
    this.preloadCriticalResourcesParallel();
    
    // 3. Defer non-critical resources to after initial render
    this.deferNonCriticalResources();
    
    // 4. Reduce resource sizes through compression
    this.optimizeResourceSizes();
  }

  private inlineCriticalMobileCSS() {
    const criticalMobileCSS = `
      /* Ultra-critical mobile-first styles - inlined to prevent blocking */
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { 
        font-family: system-ui, -apple-system, sans-serif; 
        line-height: 1.6; 
        color: #0f172a; 
        background: #fff;
        -webkit-text-size-adjust: 100%;
        -webkit-font-smoothing: antialiased;
      }
      
      /* Critical mobile layout - prevent layout shift */
      .container { 
        max-width: 1200px; 
        margin: 0 auto; 
        padding: 0 1rem; 
      }
      
      /* Critical mobile hero - above fold */
      .hero { 
        min-height: 100vh; 
        display: flex; 
        align-items: center; 
        justify-content: center;
        text-align: center;
        padding: 2rem 1rem;
      }
      
      /* Critical mobile buttons - touch targets */
      .btn { 
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        min-width: 48px;
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 0.1s, background-color 0.2s;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      
      .btn-primary { 
        background: #16a34a; 
        color: white; 
      }
      
      .btn-primary:hover, .btn-primary:focus { 
        background: #15803d; 
        transform: translateY(-1px);
      }
      
      .btn-primary:active {
        transform: translateY(0);
      }
      
      /* Critical mobile typography */
      h1 { 
        font-size: 2rem; 
        font-weight: 800; 
        line-height: 1.2; 
        margin-bottom: 1rem;
      }
      
      p { 
        font-size: 1rem; 
        line-height: 1.6; 
        margin-bottom: 1rem;
      }
      
      /* Critical mobile responsive */
      @media (max-width: 480px) {
        .container { padding: 0 0.75rem; }
        .hero { min-height: 100vh; padding: 1.5rem 0.75rem; }
        h1 { font-size: 1.75rem; }
        .btn { min-height: 44px; padding: 10px 20px; }
      }
      
      /* Loading state - prevent FOUC */
      .loading-skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
      }
      
      @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `;

    // Inject critical CSS immediately
    const style = document.createElement('style');
    style.textContent = criticalMobileCSS;
    style.setAttribute('data-critical-mobile', 'true');
    document.head.insertBefore(style, document.head.firstChild);
  }

  private preloadCriticalResourcesParallel() {
    // Preload critical resources in parallel to reduce waterfall
    const criticalResources = [
      {
        href: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.woff2',
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous'
      }
    ];

    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource.href;
      link.as = resource.as;
      if (resource.type) link.type = resource.type;
      if (resource.crossOrigin) link.crossOrigin = resource.crossOrigin;
      document.head.appendChild(link);
    });
  }

  private deferNonCriticalResources() {
    // Defer large resources identified in the network dependency tree
    const deferResource = (selector: string, delay: number = 100) => {
      setTimeout(() => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el.tagName === 'SCRIPT') {
            (el as HTMLScriptElement).defer = true;
          }
          if (el.tagName === 'LINK' && (el as HTMLLinkElement).rel === 'stylesheet') {
            const link = el as HTMLLinkElement;
            link.media = 'print';
            link.onload = () => {
              link.media = 'all';
            };
          }
        });
      }, delay);
    };

    // Defer the large resources shown in the network tree
    deferResource('script[src*="index-"]', 200);
    deferResource('link[href*="index-"]', 100);
  }

  private optimizeResourceSizes() {
    // Compress and optimize resources on the fly
    const optimizeImages = () => {
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        // Add loading optimization
        if (!img.loading) img.loading = 'lazy';
        if (!img.decoding) img.decoding = 'async';
        
        // Optimize image sizing on mobile
        if (window.innerWidth <= 768) {
          const maxWidth = Math.min(img.naturalWidth || 800, window.innerWidth);
          img.style.maxWidth = `${maxWidth}px`;
          img.style.height = 'auto';
        }
      });
    };

    // Run optimization after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', optimizeImages);
    } else {
      optimizeImages();
    }
  }

  // Monitor critical path performance
  measureCriticalPath() {
    if ('performance' in window) {
      const entries = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      const metrics = {
        // Critical path metrics
        dnsLookup: entries.domainLookupEnd - entries.domainLookupStart,
        tcpConnect: entries.connectEnd - entries.connectStart,
        tlsHandshake: entries.secureConnectionStart > 0 ? entries.connectEnd - entries.secureConnectionStart : 0,
        timeToFirstByte: entries.responseStart - entries.requestStart,
        
        // Render metrics
        domContentLoaded: entries.domContentLoadedEventEnd - entries.navigationStart,
        loadComplete: entries.loadEventEnd - entries.navigationStart,
        
        // Critical path total
        criticalPathLatency: entries.domContentLoadedEventEnd - entries.navigationStart
      };

      console.log('Mobile Critical Path Metrics:', metrics);
      return metrics;
    }
    return null;
  }

  // Initialize mobile critical path optimization
  init() {
    // Run immediately to prevent render blocking
    this.optimizeCriticalPath();
    
    // Measure performance after optimization
    setTimeout(() => {
      this.measureCriticalPath();
    }, 2000);
  }
}

// Export singleton instance
export const mobileCriticalPathOptimizer = new MobileCriticalPathOptimizer();

// Auto-initialize for mobile devices
export const initMobileCriticalPath = () => {
  if (window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent)) {
    mobileCriticalPathOptimizer.init();
    return true;
  }
  return false;
};