// Global error handler to prevent console spam and improve user experience

export class ErrorHandler {
  private suppressedErrors = new Set<string>();
  
  // Suppress common 401 errors that are expected for non-authenticated routes
  suppressError(errorMessage: string) {
    this.suppressedErrors.add(errorMessage);
  }
  
  // Check if error should be suppressed
  shouldSuppress(error: Error): boolean {
    const message = error.message.toLowerCase();
    
    // Common patterns to suppress
    const suppressPatterns = [
      '401: {"message":"not authenticated"}',
      '401: unauthorized',
      'not authenticated',
      'failed to load resource: the server responded with a status of 401',
      'failed to load resource: the server responded with a status of 404 (not found)'
    ];
    
    return suppressPatterns.some(pattern => 
      message.includes(pattern.toLowerCase())
    );
  }
  
  // Handle and filter errors
  handleError(error: Error, context?: string) {
    if (this.shouldSuppress(error)) {
      // Suppress expected authentication errors
      return;
    }
    
    // Log only unexpected errors
    console.error(`${context ? `[${context}] ` : ''}`, error);
  }
  
  // Initialize global error handlers
  init() {
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      const error = event.reason;
      if (error instanceof Error && this.shouldSuppress(error)) {
        event.preventDefault(); // Prevent console spam
        return;
      }
    });
    
    // Handle global errors
    window.addEventListener('error', (event) => {
      const error = event.error;
      if (error instanceof Error && this.shouldSuppress(error)) {
        event.preventDefault(); // Prevent console spam
        return;
      }
    });
    
    // Override console.error and console.warn to filter out known issues
    const originalError = console.error;
    const originalWarn = console.warn;
    
    console.error = function(...args) {
      const message = args.join(' ').toLowerCase();
      
      // Filter out specific console errors we don't want to show
      if (
        message.includes('401') && message.includes('not authenticated') ||
        message.includes('failed to load resource') && message.includes('404') ||
        message.includes('fonts.gstatic.com')
      ) {
        return; // Suppress these specific errors
      }
      
      // Allow other errors through
      originalError.apply(console, args);
    };
    
    console.warn = function(...args) {
      const message = args.join(' ').toLowerCase();
      
      // Filter out source map and deprecation warnings
      if (
        message.includes('missing source maps') ||
        message.includes('source maps translate minified code') ||
        message.includes('consider deploying source maps') ||
        message.includes('deprecated') && message.includes('webkit')
      ) {
        return; // Suppress these warnings
      }
      
      // Allow other warnings through
      originalWarn.apply(console, args);
    };
  }
}

export const errorHandler = new ErrorHandler();

// Auto-initialize error handling
export const initErrorHandling = () => {
  errorHandler.init();
  return true;
};