import { ReactNode } from 'react';
import { useMobileOptimization, useMobilePerformance } from '@/hooks/useMobileOptimization';
import { useNetworkSpeed } from '@/hooks/useNetworkSpeed';

interface MobileOptimizedProps {
  children: ReactNode;
  className?: string;
}

export const MobileOptimized = ({ children, className = '' }: MobileOptimizedProps) => {
  const { isMobile, isTablet, touchDevice, screenSize } = useMobileOptimization();
  const { isSlowConnection } = useNetworkSpeed();
  useMobilePerformance();

  const mobileClasses = [
    // Touch optimization
    touchDevice ? 'touch-manipulation' : '',
    // Screen size optimization
    isMobile ? 'mobile-optimized' : '',
    isTablet ? 'tablet-optimized' : '',
    // Performance optimization based on network
    isSlowConnection ? 'reduced-motion' : 'will-change-auto',
    // Additional mobile classes
    isMobile ? 'scroll-smooth' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={mobileClasses}
      style={{
        WebkitTapHighlightColor: 'rgba(34, 197, 94, 0.2)',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none',
        touchAction: 'manipulation',
        WebkitOverflowScrolling: 'touch',
        transform: isMobile ? 'translateZ(0)' : 'none',
        willChange: isSlowConnection ? 'auto' : 'transform'
      }}
      data-screen-size={screenSize}
      data-network-speed={isSlowConnection ? 'slow' : 'fast'}
    >
      {children}
    </div>
  );
};

// Mobile-specific button component
interface MobileButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'outline';
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export const MobileButton = ({ 
  children, 
  onClick, 
  className = '', 
  disabled = false,
  type = 'button',
  variant = 'primary',
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy
}: MobileButtonProps) => {
  const { touchDevice, isMobile } = useMobileOptimization();
  
  const baseClasses = [
    // Minimum touch target size (44px)
    'min-h-[44px] min-w-[44px]',
    // Touch optimization
    'touch-manipulation',
    // Visual feedback
    'active:scale-95 transition-transform duration-100',
    // Accessibility
    'focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2',
    // Mobile spacing
    isMobile ? 'px-6 py-3 text-base' : 'px-4 py-2',
    // Variant styles
    variant === 'primary' ? 'bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium' :
    variant === 'secondary' ? 'bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-medium' :
    'border-2 border-green-600 text-green-600 hover:bg-green-50 rounded-lg font-medium',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      style={{
        WebkitTapHighlightColor: 'rgba(34, 197, 94, 0.2)',
        touchAction: 'manipulation'
      }}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
    >
      {children}
    </button>
  );
};

// Mobile-optimized input component
interface MobileInputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  inputMode?: 'text' | 'email' | 'tel' | 'numeric';
}

export const MobileInput = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  disabled = false,
  required = false,
  autoComplete,
  inputMode = 'text'
}: MobileInputProps) => {
  const { isMobile } = useMobileOptimization();

  const baseClasses = [
    // Mobile-optimized sizing
    isMobile ? 'min-h-[44px] text-base px-4' : 'h-10 px-3',
    // Visual styling
    'w-full rounded-lg border border-gray-300 bg-white',
    'focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:ring-offset-0',
    'disabled:bg-gray-50 disabled:text-gray-500',
    // Touch optimization
    'touch-manipulation',
    className
  ].filter(Boolean).join(' ');

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className={baseClasses}
      disabled={disabled}
      required={required}
      autoComplete={autoComplete}
      inputMode={inputMode}
      style={{
        WebkitAppearance: 'none',
        fontSize: isMobile ? '16px' : '14px' // Prevent zoom on iOS
      }}
    />
  );
};

export default MobileOptimized;