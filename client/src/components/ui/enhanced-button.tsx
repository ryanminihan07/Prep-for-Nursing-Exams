import { Button } from "@/components/ui/button";
import { ButtonProps } from "@/components/ui/button";
import { forwardRef } from "react";

interface EnhancedButtonProps extends ButtonProps {
  perfectDisplay?: boolean;
}

export const EnhancedButton = forwardRef<HTMLButtonElement, EnhancedButtonProps>(
  ({ perfectDisplay = true, className = "", children, ...props }, ref) => {
    const enhancedClassName = perfectDisplay 
      ? `touch-target transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${className}`
      : className;

    return (
      <Button
        ref={ref}
        className={enhancedClassName}
        {...props}
        style={{
          minHeight: '44px',
          minWidth: '44px',
          touchAction: 'manipulation',
          ...props.style
        }}
      >
        {children}
      </Button>
    );
  }
);

EnhancedButton.displayName = "EnhancedButton";