// Critical CSS Management for Ultra-Fast Initial Render
// Inlines critical CSS and defers non-critical styles

export class CriticalCSSManager {
  private criticalStyles: Set<string> = new Set();
  private loadedStyles: Set<string> = new Set();
  private observer: MutationObserver | null = null;

  constructor() {
    this.extractCriticalCSS();
    this.deferNonCriticalCSS();
    this.observeStyleChanges();
  }

  private extractCriticalCSS() {
    // Critical CSS for above-the-fold content
    const criticalCSS = `
      /* Reset and base styles */
      *, ::before, ::after { box-sizing: border-box; border-width: 0; border-style: solid; }
      html { line-height: 1.5; -webkit-text-size-adjust: 100%; font-family: Inter, system-ui, sans-serif; }
      body { margin: 0; line-height: inherit; background: white; color: #111827; }
      h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; }
      a { color: inherit; text-decoration: inherit; }
      button { font-family: inherit; font-size: 100%; margin: 0; padding: 0; }
      
      /* Critical layout classes */
      .min-h-screen { min-height: 100vh; }
      .flex { display: flex; }
      .flex-col { flex-direction: column; }
      .items-center { align-items: center; }
      .justify-center { justify-content: center; }
      .space-y-4 > :not([hidden]) ~ :not([hidden]) { margin-top: 1rem; }
      .text-center { text-align: center; }
      .mx-auto { margin-left: auto; margin-right: auto; }
      
      /* Critical color classes */
      .bg-white { background-color: #ffffff; }
      .bg-green-600 { background-color: #16a34a; }
      .text-white { color: #ffffff; }
      .text-gray-600 { color: #4b5563; }
      .text-green-600 { color: #16a34a; }
      
      /* Critical animation */
      @keyframes spin { to { transform: rotate(360deg); } }
      .animate-spin { animation: spin 1s linear infinite; }
      
      /* Loading skeleton */
      @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
      }
      .skeleton {
        background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
        background-size: 1000px 100%;
        animation: shimmer 2s infinite;
      }
      
      /* Critical responsive */
      @media (min-width: 640px) {
        .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
      }
      @media (min-width: 768px) {
        .md\\:flex-row { flex-direction: row; }
      }
      @media (min-width: 1024px) {
        .lg\\:px-8 { padding-left: 2rem; padding-right: 2rem; }
      }
    `;

    // Inject critical CSS immediately
    if (!document.getElementById('critical-css')) {
      const style = document.createElement('style');
      style.id = 'critical-css';
      style.textContent = criticalCSS;
      document.head.insertBefore(style, document.head.firstChild);
    }
  }

  private deferNonCriticalCSS() {
    // Find all stylesheets
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
    
    stylesheets.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && !this.loadedStyles.has(href)) {
        // Mark as non-critical and load asynchronously
        link.setAttribute('media', 'print');
        link.setAttribute('onload', `this.media='all';this.onload=null;`);
        
        // Fallback for browsers that don't support onload for link elements
        const noscript = document.createElement('noscript');
        const fallbackLink = document.createElement('link');
        fallbackLink.rel = 'stylesheet';
        fallbackLink.href = href;
        noscript.appendChild(fallbackLink);
        link.parentNode?.insertBefore(noscript, link.nextSibling);
        
        this.loadedStyles.add(href);
      }
    });
  }

  private observeStyleChanges() {
    // Watch for dynamically added stylesheets
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLLinkElement && node.rel === 'stylesheet') {
            this.deferNonCriticalCSS();
          }
        });
      });
    });

    this.observer.observe(document.head, {
      childList: true,
      subtree: true
    });
  }

  public addCriticalStyles(css: string) {
    // Add additional critical styles dynamically
    if (!this.criticalStyles.has(css)) {
      this.criticalStyles.add(css);
      const style = document.createElement('style');
      style.textContent = css;
      document.head.appendChild(style);
    }
  }

  public preloadCSS(href: string) {
    // Preload CSS for faster loading
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    link.onload = function() {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = href;
      document.head.appendChild(stylesheet);
    };
    document.head.appendChild(link);
  }

  public cleanup() {
    // Clean up observer
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

// Export singleton instance
export const criticalCSSManager = new CriticalCSSManager();

// Utility to remove unused CSS
export function removeUnusedCSS() {
  const usedSelectors = new Set<string>();
  
  // Collect all used selectors
  document.querySelectorAll('*').forEach(element => {
    // Get element's classes
    element.classList.forEach(className => {
      usedSelectors.add(`.${className}`);
    });
    
    // Get element's ID
    if (element.id) {
      usedSelectors.add(`#${element.id}`);
    }
    
    // Get element's tag name
    usedSelectors.add(element.tagName.toLowerCase());
  });
  
  // Process stylesheets
  Array.from(document.styleSheets).forEach(sheet => {
    try {
      const rules = Array.from(sheet.cssRules || []);
      rules.forEach((rule, index) => {
        if (rule instanceof CSSStyleRule) {
          const selector = rule.selectorText;
          // Check if selector is used
          if (selector && !isSelektorUsed(selector, usedSelectors)) {
            try {
              sheet.deleteRule(index);
            } catch (e) {
              // Some rules can't be deleted
            }
          }
        }
      });
    } catch (e) {
      // Cross-origin stylesheets will throw
    }
  });
}

function isSelektorUsed(selector: string, usedSelectors: Set<string>): boolean {
  // Simple check - would need more sophisticated parsing for complex selectors
  return selector.split(/[\s,>+~]/).some(part => {
    part = part.trim();
    return part && (usedSelectors.has(part) || part === '*' || part.startsWith(':'));
  });
}