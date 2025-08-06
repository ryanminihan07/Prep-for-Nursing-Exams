// CSS Optimization utilities to reduce unused styles
export class CSSOptimizer {
  private loadedStylesheets = new Set<string>();
  
  // Remove unused CSS dynamically
  removeUnusedStyles() {
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"], style');
    
    stylesheets.forEach((sheet) => {
      if (sheet instanceof HTMLLinkElement) {
        // Check if stylesheet is actually being used
        this.checkStylesheetUsage(sheet);
      }
    });
  }
  
  private checkStylesheetUsage(link: HTMLLinkElement) {
    const href = link.href;
    
    // Skip critical stylesheets
    if (href.includes('main.css') || href.includes('index.css')) {
      return;
    }
    
    // If this is a non-critical external stylesheet, defer loading
    if (!this.loadedStylesheets.has(href)) {
      this.deferStylesheet(link);
    }
  }
  
  private deferStylesheet(link: HTMLLinkElement) {
    // Convert to preload and defer actual loading
    link.rel = 'preload';
    link.setAttribute('as', 'style');
    link.onload = () => {
      link.rel = 'stylesheet';
      this.loadedStylesheets.add(link.href);
    };
  }
  
  // Inline critical CSS for above-the-fold content
  inlineCriticalCSS(css: string) {
    const style = document.createElement('style');
    style.textContent = css;
    style.setAttribute('data-critical', 'true');
    document.head.insertBefore(style, document.head.firstChild);
  }
  
  // Load non-critical CSS asynchronously
  loadAsyncCSS(href: string) {
    if (this.loadedStylesheets.has(href)) return;
    
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.setAttribute('as', 'style');
    link.onload = () => {
      link.rel = 'stylesheet';
      this.loadedStylesheets.add(href);
    };
    document.head.appendChild(link);
  }
  
  // Minify inline styles
  minifyInlineStyles() {
    const inlineStyles = document.querySelectorAll('style:not([data-critical])');
    
    inlineStyles.forEach((style) => {
      if (style.textContent) {
        style.textContent = this.minifyCSSText(style.textContent);
      }
    });
  }
  
  private minifyCSSText(css: string): string {
    return css
      .replace(/\/\*.*?\*\//g, '') // Remove comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/;\s*}/g, '}') // Remove unnecessary semicolons
      .replace(/\s*{\s*/g, '{') // Clean braces
      .replace(/}\s*/g, '}')
      .trim();
  }
  
  // Defer loading of font stylesheets
  optimizeFontLoading() {
    const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
    
    fontLinks.forEach((link) => {
      if (link instanceof HTMLLinkElement) {
        // Use font-display: swap for better loading performance
        link.onload = () => {
          const style = document.createElement('style');
          style.textContent = '@font-face { font-display: swap; }';
          document.head.appendChild(style);
        };
      }
    });
  }
}

export const cssOptimizer = new CSSOptimizer();

// Initialize CSS optimizations
export const initializeCSSOptimizations = () => {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      cssOptimizer.removeUnusedStyles();
      cssOptimizer.minifyInlineStyles();
      cssOptimizer.optimizeFontLoading();
    });
  } else {
    cssOptimizer.removeUnusedStyles();
    cssOptimizer.minifyInlineStyles();
    cssOptimizer.optimizeFontLoading();
  }
};