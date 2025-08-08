import { lazy, Suspense, ComponentType } from 'react';
import { Loader2 } from 'lucide-react';

// Component for lazy loading routes with performance optimization
interface LazyRouteProps {
  path: string;
  component: () => Promise<{ default: ComponentType<any> }>;
  fallback?: React.ReactNode;
}

// Loading component with skeleton
const RouteLoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <Loader2 className="w-8 h-8 animate-spin text-green-600 mx-auto" />
      <p className="text-gray-600">Loading content...</p>
    </div>
  </div>
);

// Preload cache for components
const componentCache = new Map<string, ComponentType<any>>();
const preloadQueue = new Set<string>();

export function LazyRoute({ path, component, fallback }: LazyRouteProps) {
  // Check if component is already cached
  if (!componentCache.has(path)) {
    const LazyComponent = lazy(() => {
      // Add artificial delay reduction by preloading
      return component().then(module => {
        componentCache.set(path, module.default);
        return module;
      });
    });
    componentCache.set(path, LazyComponent);
  }

  const Component = componentCache.get(path)!;

  return (
    <Suspense fallback={fallback || <RouteLoadingFallback />}>
      <Component />
    </Suspense>
  );
}

// Preload a route component
export function preloadRoute(path: string, component: () => Promise<{ default: ComponentType<any> }>) {
  if (!preloadQueue.has(path)) {
    preloadQueue.add(path);
    
    // Use requestIdleCallback for non-blocking preload
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        component().then(module => {
          componentCache.set(path, module.default);
          preloadQueue.delete(path);
        });
      });
    } else {
      // Fallback for browsers without requestIdleCallback
      setTimeout(() => {
        component().then(module => {
          componentCache.set(path, module.default);
          preloadQueue.delete(path);
        });
      }, 1);
    }
  }
}

// Hook for route prefetching on hover/focus
export function usePrefetchRoute(path: string, component: () => Promise<{ default: ComponentType<any> }>) {
  const handlePrefetch = () => preloadRoute(path, component);
  
  return {
    onMouseEnter: handlePrefetch,
    onFocus: handlePrefetch,
  };
}