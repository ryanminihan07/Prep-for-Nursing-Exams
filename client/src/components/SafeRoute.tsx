import { Suspense, startTransition, ReactNode } from "react";
import { LoadingScreen } from "./LoadingScreen";

interface SafeRouteProps {
  children: ReactNode;
}

export function SafeRoute({ children }: SafeRouteProps) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      {children}
    </Suspense>
  );
}

// Wrapper for navigation that uses startTransition
export function SafeNavigation({ to, children }: { to: string; children: ReactNode }) {
  const handleNavigation = () => {
    startTransition(() => {
      window.location.href = to;
    });
  };

  return (
    <div onClick={handleNavigation} style={{ cursor: 'pointer' }}>
      {children}
    </div>
  );
}