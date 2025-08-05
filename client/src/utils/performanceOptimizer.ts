// Performance optimization utilities

export const preloadCriticalResources = () => {
  // Preload critical fonts and resources
  const criticalResources = [
    { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', as: 'style' },
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource.href;
    link.as = resource.as;
    if (resource.as === 'style') {
      link.onload = () => {
        link.rel = 'stylesheet';
      };
    }
    document.head.appendChild(link);
  });
};

export const deferNonCriticalScripts = () => {
  // Defer loading of non-critical third-party scripts
  const scripts = document.querySelectorAll('script[data-defer]');
  scripts.forEach(script => {
    if (script instanceof HTMLScriptElement) {
      script.defer = true;
    }
  });
};

export const optimizeImages = () => {
  // Convert images to WebP format when supported
  const images = document.querySelectorAll('img[data-src]');
  const supportsWebP = (() => {
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  })();

  images.forEach(img => {
    if (img instanceof HTMLImageElement && img.dataset.src) {
      let src = img.dataset.src;
      if (supportsWebP && !src.includes('.webp')) {
        src = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
      }
      img.src = src;
      img.removeAttribute('data-src');
    }
  });
};

export const removeUnusedCSS = () => {
  // Remove unused CSS classes (simplified version)
  const styleSheets = Array.from(document.styleSheets);
  styleSheets.forEach(sheet => {
    try {
      const rules = Array.from(sheet.cssRules || []);
      rules.forEach(rule => {
        if (rule instanceof CSSStyleRule) {
          const selector = rule.selectorText;
          if (selector && !document.querySelector(selector)) {
            // In a real implementation, you'd remove unused rules
            // This is just for demonstration
          }
        }
      });
    } catch (e) {
      // Cross-origin stylesheets may throw errors
    }
  });
};

export const enableGZipCompression = () => {
  // This would typically be handled server-side
  // Client-side we can only hint at compression preferences
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration failed
    });
  }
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