import React, { createContext, useContext, useEffect, useState } from 'react';

interface AccessibilityContextType {
  announceToScreenReader: (message: string) => void;
  highContrast: boolean;
  reducedMotion: boolean;
  setHighContrast: (enabled: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

// Global accessibility provider for the entire application
export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Create screen reader announcement area
  useEffect(() => {
    const ariaLiveRegion = document.createElement('div');
    ariaLiveRegion.id = 'aria-live-region';
    ariaLiveRegion.setAttribute('aria-live', 'polite');
    ariaLiveRegion.setAttribute('aria-atomic', 'true');
    ariaLiveRegion.style.position = 'absolute';
    ariaLiveRegion.style.left = '-10000px';
    ariaLiveRegion.style.width = '1px';
    ariaLiveRegion.style.height = '1px';
    ariaLiveRegion.style.overflow = 'hidden';
    document.body.appendChild(ariaLiveRegion);

    return () => {
      const existingRegion = document.getElementById('aria-live-region');
      if (existingRegion) {
        document.body.removeChild(existingRegion);
      }
    };
  }, []);

  // Detect user preferences
  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(prefersReducedMotion.matches);

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    prefersReducedMotion.addEventListener('change', handleReducedMotionChange);

    // Check for high contrast preference
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)');
    setHighContrast(prefersHighContrast.matches);

    const handleHighContrastChange = (e: MediaQueryListEvent) => {
      setHighContrast(e.matches);
    };

    prefersHighContrast.addEventListener('change', handleHighContrastChange);

    return () => {
      prefersReducedMotion.removeEventListener('change', handleReducedMotionChange);
      prefersHighContrast.removeEventListener('change', handleHighContrastChange);
    };
  }, []);

  // Apply accessibility classes to body
  useEffect(() => {
    const body = document.body;
    
    if (highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.remove('high-contrast');
    }

    if (reducedMotion) {
      body.classList.add('reduced-motion');
    } else {
      body.classList.remove('reduced-motion');
    }

    return () => {
      body.classList.remove('high-contrast', 'reduced-motion');
    };
  }, [highContrast, reducedMotion]);

  const announceToScreenReader = (message: string) => {
    const ariaLiveRegion = document.getElementById('aria-live-region');
    if (ariaLiveRegion) {
      ariaLiveRegion.textContent = message;
      // Clear after announcement
      setTimeout(() => {
        ariaLiveRegion.textContent = '';
      }, 1000);
    }
  };

  const contextValue: AccessibilityContextType = {
    announceToScreenReader,
    highContrast,
    reducedMotion,
    setHighContrast,
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      {children}
    </AccessibilityContext.Provider>
  );
};

// Hook to use accessibility context
export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

// Enhanced button component with accessibility features
export const AccessibleButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    'aria-label'?: string;
    'aria-describedby'?: string;
  }
> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  loading = false, 
  className = '', 
  disabled,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  onClick,
  ...props 
}) => {
  const { announceToScreenReader, reducedMotion } = useAccessibility();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) {
      e.preventDefault();
      return;
    }

    // Announce action to screen readers if needed
    if (ariaLabel && onClick) {
      announceToScreenReader(`Activating ${ariaLabel}`);
    }

    onClick?.(e);
  };

  const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  
  const variantClasses = {
    primary: 'bg-green-600 text-white hover:bg-green-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    outline: 'border border-green-600 text-green-600 hover:bg-green-600 hover:text-white',
    ghost: 'text-green-600 hover:bg-green-100'
  };

  const sizeClasses = {
    sm: 'h-9 px-3 text-sm rounded-md',
    md: 'h-10 px-4 py-2 rounded-md', 
    lg: 'h-12 px-8 text-lg rounded-lg'
  };

  const motionClasses = reducedMotion ? '' : 'transform hover:scale-105 active:scale-95';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${motionClasses} ${className}`}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      aria-disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {loading && (
        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
};

export default AccessibilityProvider;