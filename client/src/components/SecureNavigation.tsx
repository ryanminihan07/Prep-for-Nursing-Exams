import { useProductAccess } from "@/hooks/useProductAccess";
import { Link } from "wouter";

interface SecureNavigationProps {
  children: React.ReactNode;
  className?: string;
}

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  requiredProduct?: 'hesi' | 'teas' | 'nclex';
  className?: string;
  onClick?: () => void;
}

export function SecureNavigation({ children, className }: SecureNavigationProps) {
  return (
    <nav className={className}>
      {children}
    </nav>
  );
}

export function SecureNavLink({ to, children, requiredProduct, className, onClick }: NavLinkProps) {
  const { productAccess } = useProductAccess();
  
  // If no specific product required, allow navigation
  if (!requiredProduct) {
    return (
      <Link href={to} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  
  // Check if user has access to required product
  const hasAccess = productAccess && (
    productAccess.isAdmin || 
    productAccess[requiredProduct]
  );
  
  if (!hasAccess) {
    return (
      <span 
        className={`${className} opacity-50 cursor-not-allowed`}
        title={`Requires ${requiredProduct.toUpperCase()} subscription`}
      >
        {children}
      </span>
    );
  }
  
  return (
    <Link href={to} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default SecureNavigation;