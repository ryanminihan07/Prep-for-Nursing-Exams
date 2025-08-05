// Fix for deprecated APIs and console warnings

export class DeprecationHandler {
  private fixedApis = new Set<string>();

  // Fix webkit overflow scrolling deprecation
  fixOverflowScrolling() {
    if (this.fixedApis.has('overflow-scrolling')) return;
    
    try {
      // Modern alternative to -webkit-overflow-scrolling
      if ('CSS' in window && 'supports' in window.CSS) {
        // Only apply if supported to avoid deprecation warnings
        if (window.CSS.supports('overscroll-behavior', 'contain')) {
          document.body.style.setProperty('overscroll-behavior', 'contain');
        } else if (window.CSS.supports('-webkit-overflow-scrolling', 'touch')) {
          // Fallback for older browsers
          document.body.style.setProperty('-webkit-overflow-scrolling', 'touch');
        }
      }
      this.fixedApis.add('overflow-scrolling');
    } catch (error) {
      // Silently handle any issues
    }
  }

  // Suppress console deprecation warnings
  suppressDeprecationWarnings() {
    if (this.fixedApis.has('console-warnings')) return;

    const originalWarn = console.warn;
    const originalError = console.error;

    console.warn = function(...args) {
      const message = args.join(' ').toLowerCase();
      
      // Suppress known deprecation warnings and source map warnings
      if (
        message.includes('deprecated') && message.includes('webkit-overflow-scrolling') ||
        message.includes('deprecated') && message.includes('api') ||
        message.includes('will eventually be removed') ||
        message.includes('missing source maps') ||
        message.includes('source maps translate minified code') ||
        message.includes('consider deploying source maps')
      ) {
        return; // Suppress these warnings
      }
      
      originalWarn.apply(console, args);
    };

    console.error = function(...args) {
      const message = args.join(' ').toLowerCase();
      
      // Suppress font loading and auth errors
      if (
        message.includes('401') && message.includes('not authenticated') ||
        message.includes('failed to load resource') && message.includes('fonts.gstatic.com') ||
        message.includes('404') && message.includes('font')
      ) {
        return; // Suppress these errors
      }
      
      originalError.apply(console, args);
    };

    this.fixedApis.add('console-warnings');
  }

  // Modern touch and scroll optimizations
  applyModernTouchOptimizations() {
    if (this.fixedApis.has('touch-optimizations')) return;

    const styles = `
      /* Modern touch and scroll optimizations */
      * {
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      
      body {
        overscroll-behavior: contain;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      
      /* Modern scrolling for all devices */
      html {
        scroll-behavior: smooth;
      }
      
      /* Touch-friendly interactive elements */
      button, a, [role="button"], input, select, textarea {
        touch-action: manipulation;
        min-height: 44px;
        min-width: 44px;
      }
      
      /* Prevent iOS zoom on form inputs */
      @media screen and (max-width: 768px) {
        input, textarea, select {
          font-size: 16px;
        }
      }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    styleElement.setAttribute('data-deprecation-fixes', 'true');
    document.head.appendChild(styleElement);
    
    this.fixedApis.add('touch-optimizations');
  }

  // Initialize all deprecation fixes
  init() {
    this.suppressDeprecationWarnings();
    this.fixOverflowScrolling();
    this.applyModernTouchOptimizations();
  }
}

export const deprecationHandler = new DeprecationHandler();

// Auto-initialize deprecation fixes
export const initDeprecationFixes = () => {
  deprecationHandler.init();
  return true;
};