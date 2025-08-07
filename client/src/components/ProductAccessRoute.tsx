import { useEffect } from "react";
import { useLocation } from "wouter";
import { useProductAccess, type ProductType } from "@/hooks/useProductAccess";
import { useToast } from "@/hooks/use-toast";

interface ProductAccessRouteProps {
  children: React.ReactNode;
  requiredProduct: ProductType;
  fallbackPath?: string;
}

export function ProductAccessRoute({ 
  children, 
  requiredProduct, 
  fallbackPath = "/register" 
}: ProductAccessRouteProps) {
  const { productAccess, isLoading } = useProductAccess();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const hasAccess = productAccess && (
    productAccess.isAdmin || 
    productAccess[requiredProduct]
  );

  useEffect(() => {
    if (!isLoading && !hasAccess) {
      const productNames = {
        hesi: "HESI A2",
        teas: "ATI TEAS 7",
        nclex: "NCLEX-RN"
      };

      toast({
        title: "Access Restricted",
        description: `This content requires a ${productNames[requiredProduct]} subscription. Please upgrade to access this content.`,
        variant: "destructive",
      });

      setTimeout(() => {
        setLocation(`${fallbackPath}?exam=${requiredProduct.toUpperCase()}`);
      }, 1000);
    }
  }, [isLoading, hasAccess, requiredProduct, setLocation, toast, fallbackPath]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full mx-auto mb-4" aria-label="Loading"/>
          <p className="text-gray-600">Verifying product access...</p>
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    return null; // Will redirect via useEffect
  }

  return <>{children}</>;
}

export default ProductAccessRoute;