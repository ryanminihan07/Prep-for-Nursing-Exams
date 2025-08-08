// Critical path optimization to fix 1,259ms latency issue

export class CriticalPathOptimizer {
  private startTime = performance.now();
  
  // Eliminate render blocking resources
  eliminateRenderBlocking() {
    // Remove blocking stylesheets after critical CSS is loaded
    const criticalCSSLoaded = () => {
      const nonCriticalLinks = document.querySelectorAll('link[rel="stylesheet"][href*="index"]');
      nonCriticalLinks.forEach(link => {
        if (link.getAttribute('href')?.includes('index')) {
          link.setAttribute('media', 'print');
          link.addEventListener('load', () => {
            link.setAttribute('media', 'all');
          });
        }
      });
    };

    // Execute after critical styles are applied
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', criticalCSSLoaded);
    } else {
      criticalCSSLoaded();
    }
  }

  // Reduce network dependency chain
  optimizeNetworkChain() {
    // Remove unnecessary preconnects that create dependency chains
    const unnecessaryPreconnects = [
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'region1.google-analytics.com'
    ];

    unnecessaryPreconnects.forEach(domain => {
      const links = document.querySelectorAll(`link[href*="${domain}"]`);
      links.forEach(link => link.remove());
    });

    // Defer Google Tag Manager to reduce critical path
    this.deferGoogleTagManager();
  }

  // Defer Google Tag Manager loading
  private deferGoogleTagManager() {
    const gtmScripts = document.querySelectorAll('script[src*="googletagmanager"]');
    gtmScripts.forEach(script => {
      script.remove();
    });

    // Load GTM after page is fully rendered
    setTimeout(() => {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${import.meta.env.VITE_GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }, 3000);
  }

  // Optimize JavaScript loading
  optimizeJavaScript() {
    // Move all non-critical scripts to load after main content
    const scripts = document.querySelectorAll('script[src]:not([data-critical])');
    scripts.forEach(script => {
      if (!script.hasAttribute('defer') && !script.hasAttribute('async')) {
        script.setAttribute('defer', '');
      }
    });

    // Preload critical JavaScript modules
    const criticalModules = ['/src/main.tsx'];
    criticalModules.forEach(module => {
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.href = module;
      document.head.appendChild(link);
    });
  }

  // Reduce CSS file size by inlining critical styles
  optimizeCSSDelivery() {
    const criticalCSS = `
      /* Ultra-minimal critical CSS - only above-the-fold */
      * { 
        box-sizing: border-box; 
        margin: 0; 
        padding: 0; 
      }
      
      body { 
        font-family: system-ui, sans-serif; 
        line-height: 1.6; 
        color: #0f172a; 
        background: #fff;
      }
      
      .container { 
        max-width: 1200px; 
        margin: 0 auto; 
        padding: 0 1rem; 
      }
      
      .btn-primary { 
        background: #16a34a; 
        color: white; 
        border: none; 
        padding: 12px 24px; 
        border-radius: 8px; 
        font-weight: 600; 
        min-height: 44px;
        min-width: 44px;
        touch-action: manipulation;
      }
      
      h1 { 
        font-size: 2rem; 
        font-weight: 800; 
        line-height: 1.2; 
        margin-bottom: 1rem; 
      }
      
      /* Loading states to prevent layout shift */
      .loading { 
        background: #f3f4f6; 
        border-radius: 4px; 
        animation: pulse 2s infinite; 
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
    `;

    // Insert critical CSS at the very top of head
    const style = document.createElement('style');
    style.textContent = criticalCSS;
    style.setAttribute('data-critical-path', 'true');
    document.head.insertBefore(style, document.head.firstChild);
  }

  // Monitor and report critical path metrics
  monitorPerformance() {
    // Track critical path timing
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        if (entry.entryType === 'navigation') {
          const nav = entry as PerformanceNavigationTiming;
          const criticalPath = nav.domContentLoadedEventEnd - nav.fetchStart;
          
          if (criticalPath > 500) { // Target: <500ms
            console.warn(`Critical path latency: ${criticalPath}ms (target: <500ms)`);
          }
        }
      });
    });

    observer.observe({ entryTypes: ['navigation'] });
  }

  // Initialize all critical path optimizations
  init() {
    // Execute optimizations immediately
    this.optimizeCSSDelivery();
    this.eliminateRenderBlocking();
    this.optimizeNetworkChain();
    this.optimizeJavaScript();
    this.monitorPerformance();

    const optimizationTime = performance.now() - this.startTime;
    console.log(`Critical path optimized in ${optimizationTime.toFixed(2)}ms`);
  }
}

export const criticalPathOptimizer = new CriticalPathOptimizer();

// Auto-initialize critical path optimization
export const initCriticalPathOptimizer = () => {
  criticalPathOptimizer.init();
  return true;
};