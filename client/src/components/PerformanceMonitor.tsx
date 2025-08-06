import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  fcp: number; // First Contentful Paint
  ttfb: number; // Time to First Byte
  loadTime: number;
  memoryUsage: number;
  connectionType: string;
}

interface PerformanceMonitorProps {
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
  enableConsoleLogging?: boolean;
}

export const PerformanceMonitor = ({ 
  onMetricsUpdate, 
  enableConsoleLogging = false 
}: PerformanceMonitorProps) => {
  const [metrics, setMetrics] = useState<Partial<PerformanceMetrics>>({});

  useEffect(() => {
    let observer: PerformanceObserver | null = null;

    const initializePerformanceMonitoring = () => {
      // Basic navigation timing
      if (performance.timing) {
        const navigation = performance.timing;
        const loadTime = navigation.loadEventEnd - navigation.navigationStart;
        const ttfb = navigation.responseStart - navigation.navigationStart;

        setMetrics(prev => ({
          ...prev,
          loadTime: loadTime / 1000, // Convert to seconds
          ttfb: ttfb / 1000
        }));
      }

      // Memory usage (if available)
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        setMetrics(prev => ({
          ...prev,
          memoryUsage: memory.usedJSHeapSize / 1024 / 1024 // Convert to MB
        }));
      }

      // Connection type
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        setMetrics(prev => ({
          ...prev,
          connectionType: connection.effectiveType || 'unknown'
        }));
      }

      // Web Vitals using PerformanceObserver
      if ('PerformanceObserver' in window) {
        try {
          // Largest Contentful Paint
          observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            if (lastEntry) {
              setMetrics(prev => ({
                ...prev,
                lcp: lastEntry.startTime / 1000
              }));
            }
          });
          observer.observe({ entryTypes: ['largest-contentful-paint'] });

          // First Contentful Paint
          const fcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const fcpEntry = entries.find(entry => entry.name === 'first-contentful-paint');
            if (fcpEntry) {
              setMetrics(prev => ({
                ...prev,
                fcp: fcpEntry.startTime / 1000
              }));
            }
          });
          fcpObserver.observe({ entryTypes: ['paint'] });

          // Cumulative Layout Shift
          const clsObserver = new PerformanceObserver((list) => {
            let clsScore = 0;
            const entries = list.getEntries();
            entries.forEach((entry: any) => {
              if (!entry.hadRecentInput) {
                clsScore += entry.value;
              }
            });
            setMetrics(prev => ({
              ...prev,
              cls: clsScore
            }));
          });
          clsObserver.observe({ entryTypes: ['layout-shift'] });

          // First Input Delay
          const fidObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const fidEntry = entries[0];
            if (fidEntry) {
              setMetrics(prev => ({
                ...prev,
                fid: (fidEntry as any).processingStart - fidEntry.startTime
              }));
            }
          });
          fidObserver.observe({ entryTypes: ['first-input'] });

        } catch (error) {
          if (enableConsoleLogging) {
            console.warn('Performance monitoring not fully supported:', error);
          }
        }
      }
    };

    // Initialize after DOM is ready
    if (document.readyState === 'complete') {
      initializePerformanceMonitoring();
    } else {
      window.addEventListener('load', initializePerformanceMonitoring);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
      window.removeEventListener('load', initializePerformanceMonitoring);
    };
  }, [enableConsoleLogging]);

  useEffect(() => {
    // Update parent component with metrics
    if (onMetricsUpdate && Object.keys(metrics).length > 0) {
      onMetricsUpdate(metrics as PerformanceMetrics);
    }

    // Console logging for debugging
    if (enableConsoleLogging && Object.keys(metrics).length > 0) {
      console.group('🚀 Performance Metrics');
      if (metrics.lcp) console.log(`LCP: ${metrics.lcp.toFixed(3)}s (Target: <2.5s)`);
      if (metrics.fid) console.log(`FID: ${metrics.fid.toFixed(3)}ms (Target: <100ms)`);
      if (metrics.cls) console.log(`CLS: ${metrics.cls.toFixed(3)} (Target: <0.1)`);
      if (metrics.fcp) console.log(`FCP: ${metrics.fcp.toFixed(3)}s (Target: <1.8s)`);
      if (metrics.ttfb) console.log(`TTFB: ${metrics.ttfb.toFixed(3)}s (Target: <0.8s)`);
      if (metrics.loadTime) console.log(`Load Time: ${metrics.loadTime.toFixed(3)}s`);
      if (metrics.memoryUsage) console.log(`Memory: ${metrics.memoryUsage.toFixed(1)}MB`);
      if (metrics.connectionType) console.log(`Connection: ${metrics.connectionType}`);
      console.groupEnd();
    }
  }, [metrics, onMetricsUpdate, enableConsoleLogging]);

  return null; // This component doesn't render anything
};

// Hook for using performance metrics in components
export const usePerformanceMetrics = () => {
  const [metrics, setMetrics] = useState<Partial<PerformanceMetrics>>({});
  const [isGoodPerformance, setIsGoodPerformance] = useState(false);

  const handleMetricsUpdate = (newMetrics: PerformanceMetrics) => {
    setMetrics(newMetrics);
    
    // Determine if performance is good based on Core Web Vitals
    const goodLCP = !newMetrics.lcp || newMetrics.lcp < 2.5;
    const goodFID = !newMetrics.fid || newMetrics.fid < 100;
    const goodCLS = !newMetrics.cls || newMetrics.cls < 0.1;
    
    setIsGoodPerformance(goodLCP && goodFID && goodCLS);
  };

  return {
    metrics,
    isGoodPerformance,
    PerformanceMonitorComponent: () => (
      <PerformanceMonitor onMetricsUpdate={handleMetricsUpdate} />
    )
  };
};

export default PerformanceMonitor;