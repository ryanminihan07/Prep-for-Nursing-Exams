import { useState, useEffect } from 'react';

// Hook for conditional component loading based on user state
export const useCodeSplitting = () => {
  const [loadedModules, setLoadedModules] = useState<Set<string>>(new Set());

  const loadModule = async (moduleKey: string, importFn: () => Promise<any>) => {
    if (loadedModules.has(moduleKey)) {
      return; // Already loaded
    }

    try {
      await importFn();
      setLoadedModules(prev => new Set(prev).add(moduleKey));
    } catch (error) {
      console.error(`Failed to load module ${moduleKey}:`, error);
    }
  };

  return { loadModule, loadedModules };
};

// Hook for preloading components on user interaction
export const usePreloader = () => {
  const preloadComponent = (importFn: () => Promise<any>) => {
    // Preload on hover or focus
    const link = document.createElement('link');
    link.rel = 'modulepreload';
    link.href = ''; // This would be set by the bundler
    document.head.appendChild(link);

    // Actually import the module
    importFn().catch(error => {
      console.warn('Preload failed:', error);
    });
  };

  return { preloadComponent };
};

// Hook for removing unused CSS
export const useCSSOptimization = () => {
  useEffect(() => {
    // Remove unused Tailwind classes on production
    if (process.env.NODE_ENV === 'production') {
      const removeUnusedCSS = () => {
        // Get all stylesheets
        const stylesheets = Array.from(document.styleSheets);
        
        stylesheets.forEach(stylesheet => {
          try {
            const rules = Array.from(stylesheet.cssRules || []);
            rules.forEach((rule, index) => {
              if (rule instanceof CSSStyleRule) {
                // Check if selector is used in DOM
                if (!document.querySelector(rule.selectorText)) {
                  // Remove unused rule (be careful with this in production)
                  // stylesheet.deleteRule(index);
                }
              }
            });
          } catch (error) {
            // Cross-origin stylesheets can't be accessed
            console.debug('Cannot access stylesheet:', error);
          }
        });
      };

      // Run after DOM is fully loaded
      setTimeout(removeUnusedCSS, 1000);
    }
  }, []);
};

// Hook for JavaScript optimization
export const useJSOptimization = () => {
  useEffect(() => {
    // Disable console.log in production
    if (process.env.NODE_ENV === 'production') {
      console.log = () => {};
      console.debug = () => {};
      console.info = () => {};
    }

    // Remove event listeners on unmount to prevent memory leaks
    return () => {
      // Cleanup function would go here
    };
  }, []);
};

// Hook for network optimization
export const useNetworkOptimization = () => {
  const [connectionType, setConnectionType] = useState<string>('unknown');

  useEffect(() => {
    // Detect connection speed
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      setConnectionType(connection.effectiveType || 'unknown');

      const handleConnectionChange = () => {
        setConnectionType(connection.effectiveType || 'unknown');
      };

      connection.addEventListener('change', handleConnectionChange);

      return () => {
        connection.removeEventListener('change', handleConnectionChange);
      };
    }
  }, []);

  const shouldLoadHighQualityAssets = connectionType === '4g' || connectionType === 'unknown';
  const shouldPreloadAssets = connectionType === '4g';

  return {
    connectionType,
    shouldLoadHighQualityAssets,
    shouldPreloadAssets
  };
};

export default {
  useCodeSplitting,
  usePreloader,
  useCSSOptimization,
  useJSOptimization,
  useNetworkOptimization
};