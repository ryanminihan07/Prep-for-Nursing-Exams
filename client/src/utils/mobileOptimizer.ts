// Mobile-specific performance optimizations

interface MobileOptimizations {
  touchTargetSize: boolean;
  viewportOptimization: boolean;
  mobileImageOptimization: boolean;
  tapDelayReduction: boolean;
  mobileNetworkOptimization: boolean;
}

class MobileOptimizer {
  private optimizations: MobileOptimizations = {
    touchTargetSize: false,
    viewportOptimization: false,
    mobileImageOptimization: false,
    tapDelayReduction: false,
    mobileNetworkOptimization: false
  };

  // Ensure all touch targets are at least 44px for accessibility
  optimizeTouchTargets() {
    const touchElements = document.querySelectorAll('button, a, input, [role="button"]');
    
    touchElements.forEach(element => {
      const el = element as HTMLElement;
      const rect = el.getBoundingClientRect();
      
      // Ensure minimum 44px touch targets
      if (rect.width < 44 || rect.height < 44) {
        el.style.minWidth = '44px';
        el.style.minHeight = '44px';
        el.style.display = 'inline-flex';
        el.style.alignItems = 'center';
        el.style.justifyContent = 'center';
      }
      
      // Add touch-friendly padding for mobile
      if (window.innerWidth < 768) {
        el.style.padding = '12px 16px';
      }
    });
    
    this.optimizations.touchTargetSize = true;
  }

  // Optimize viewport and scrolling behavior
  optimizeViewport() {
    // Prevent zoom on input focus (mobile)
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    if (viewportMeta) {
      viewportMeta.setAttribute('content', 
        'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
      );
    }

    // Enable smooth scrolling with performance optimization
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Optimize scroll performance on mobile
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    // Add momentum scrolling for iOS - check support to avoid deprecation warnings
    if ('CSS' in window && 'supports' in window.CSS) {
      if (window.CSS.supports('-webkit-overflow-scrolling', 'touch')) {
        document.body.style.setProperty('-webkit-overflow-scrolling', 'touch');
      }
    }
    
    this.optimizations.viewportOptimization = true;
  }

  // Mobile-specific image optimizations
  optimizeMobileImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
      // Set appropriate sizes for mobile-first loading
      if (!img.sizes) {
        img.sizes = '(max-width: 480px) 480px, (max-width: 768px) 768px, 1200px';
      }
      
      // Add loading optimization for mobile
      img.loading = 'lazy';
      img.decoding = 'async';
      
      // Prevent layout shift on mobile
      if (!img.style.aspectRatio && img.naturalWidth && img.naturalHeight) {
        img.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
      }
    });
    
    this.optimizations.mobileImageOptimization = true;
  }

  // Reduce tap delay on mobile
  reduceTapDelay() {
    // Remove 300ms tap delay on mobile
    const css = `
      * {
        touch-action: manipulation;
      }
      
      a, button, [role="button"] {
        touch-action: manipulation;
        -webkit-tap-highlight-color: rgba(22, 163, 74, 0.2);
      }
      
      input, textarea, select {
        touch-action: manipulation;
      }
    `;
    
    const style = document.createElement('style');
    style.textContent = css;
    style.setAttribute('data-mobile-optimization', 'tap-delay');
    document.head.appendChild(style);
    
    this.optimizations.tapDelayReduction = true;
  }

  // Optimize for mobile network conditions
  optimizeMobileNetwork() {
    // Detect connection speed and adapt loading
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      const isSlow = connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
      
      if (isSlow) {
        // Defer non-critical resources on slow connections
        this.deferNonCriticalResources();
        
        // Reduce image quality on slow connections
        this.adaptImageQuality('low');
      }
    }
    
    // Preload critical mobile resources
    this.preloadMobileCriticalResources();
    
    this.optimizations.mobileNetworkOptimization = true;
  }

  // Defer non-critical resources on mobile
  private deferNonCriticalResources() {
    // Defer analytics and tracking scripts
    const scripts = document.querySelectorAll('script[src*="analytics"], script[src*="gtag"]');
    scripts.forEach(script => {
      script.setAttribute('defer', '');
    });
    
    // Defer non-visible images
    const belowFoldImages = Array.from(document.querySelectorAll('img')).filter(img => {
      const rect = img.getBoundingClientRect();
      return rect.top > window.innerHeight;
    });
    
    belowFoldImages.forEach(img => {
      img.loading = 'lazy';
    });
  }

  // Adapt image quality based on connection
  private adaptImageQuality(quality: 'low' | 'high') {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
      if (quality === 'low') {
        // Use smaller, compressed versions for slow connections
        const lowQualitySrc = img.src.replace(/\.(jpg|jpeg|png)$/i, '_compressed$1');
        if (img.src !== lowQualitySrc) {
          img.src = lowQualitySrc;
        }
      }
    });
  }

  // Preload critical mobile resources
  private preloadMobileCriticalResources() {
    const criticalResources = [
      // Critical fonts
      'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.woff2',
      // Critical mobile CSS
      '/src/index.css'
    ];
    
    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource;
      link.as = resource.includes('.woff2') ? 'font' : 'style';
      if (resource.includes('.woff2')) {
        link.crossOrigin = 'anonymous';
      }
      document.head.appendChild(link);
    });
  }

  // Mobile-specific performance monitoring
  measureMobilePerformance() {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      const mobileMetrics = {
        // Core Web Vitals for mobile
        fcp: 0,
        lcp: 0,
        fid: 0,
        cls: 0,
        // Mobile-specific metrics
        touchTargetCompliance: this.checkTouchTargetCompliance(),
        viewportConfigured: this.optimizations.viewportOptimization,
        tapDelayOptimized: this.optimizations.tapDelayReduction,
        networkOptimized: this.optimizations.mobileNetworkOptimization
      };
      
      // Measure FCP
      const fcpEntry = performance.getEntriesByName('first-contentful-paint')[0];
      if (fcpEntry) {
        mobileMetrics.fcp = fcpEntry.startTime;
      }
      
      return mobileMetrics;
    }
    
    return null;
  }

  // Check touch target compliance (44px minimum)
  private checkTouchTargetCompliance(): boolean {
    const touchElements = document.querySelectorAll('button, a, input, [role="button"]');
    let compliant = 0;
    
    touchElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.width >= 44 && rect.height >= 44) {
        compliant++;
      }
    });
    
    return touchElements.length > 0 ? (compliant / touchElements.length) >= 0.95 : true;
  }

  // Initialize all mobile optimizations
  initializeMobileOptimizations() {
    // Only run on mobile devices
    if (window.innerWidth <= 768) {
      this.optimizeTouchTargets();
      this.optimizeViewport();
      this.optimizeMobileImages();
      this.reduceTapDelay();
      this.optimizeMobileNetwork();
      
      // Monitor performance
      setTimeout(() => {
        this.measureMobilePerformance();
      }, 2000);
      
      return true;
    }
    
    return false;
  }
}

export const mobileOptimizer = new MobileOptimizer();

// Initialize mobile optimizations
export const initMobileOptimizations = () => {
  return mobileOptimizer.initializeMobileOptimizations();
};