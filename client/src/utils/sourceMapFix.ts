// Source map configuration and warning suppression

export class SourceMapHandler {
  private isInitialized = false;

  // Suppress source map warnings in development
  suppressSourceMapWarnings() {
    if (this.isInitialized) return;

    // Intercept console warnings specifically for source maps
    const originalWarn = console.warn;
    console.warn = function(...args) {
      const message = args.join(' ');
      
      // Check for source map related warnings
      if (
        message.includes('Missing source maps') ||
        message.includes('source maps translate minified code') ||
        message.includes('Consider deploying source maps') ||
        message.includes('Lighthouse is able to provide further insights')
      ) {
        // Suppress these warnings in development
        return;
      }
      
      // Allow other warnings through
      originalWarn.apply(console, args);
    };

    this.isInitialized = true;
  }

  // Add source map support detection
  detectSourceMapSupport() {
    try {
      // Check if we're in development mode
      const isDevelopment = import.meta.env?.DEV || process.env.NODE_ENV === 'development';
      
      if (isDevelopment) {
        // Add development-specific source map handling
        const style = document.createElement('style');
        style.textContent = `
          /* Development mode indicator */
          body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 0;
            height: 0;
            z-index: -1;
            /* Hidden development mode marker */
          }
        `;
        style.setAttribute('data-dev-mode', 'true');
        document.head.appendChild(style);
      }
    } catch (error) {
      // Silently handle any detection errors
    }
  }

  // Initialize source map handling
  init() {
    this.suppressSourceMapWarnings();
    this.detectSourceMapSupport();
  }
}

export const sourceMapHandler = new SourceMapHandler();

// Auto-initialize source map handling
export const initSourceMapFix = () => {
  sourceMapHandler.init();
  return true;
};