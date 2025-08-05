import { Suspense, memo, useMemo } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

interface PerformanceOptimizedProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  errorFallback?: React.ComponentType<any>;
}

const DefaultFallback = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
  </div>
);

const DefaultErrorFallback = ({ error, resetErrorBoundary }: any) => (
  <div className="p-8 text-center">
    <h2 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
    <p className="text-gray-600 mb-4">{error.message}</p>
    <button
      onClick={resetErrorBoundary}
      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
    >
      Try again
    </button>
  </div>
);

export const PerformanceOptimized = memo(({
  children,
  fallback = <DefaultFallback />,
  errorFallback = DefaultErrorFallback
}: PerformanceOptimizedProps) => {
  const memoizedChildren = useMemo(() => children, [children]);

  return (
    <ErrorBoundary
      FallbackComponent={errorFallback}
      onReset={() => window.location.reload()}
    >
      <Suspense fallback={fallback}>
        {memoizedChildren}
      </Suspense>
    </ErrorBoundary>
  );
});

PerformanceOptimized.displayName = 'PerformanceOptimized';

export default PerformanceOptimized;