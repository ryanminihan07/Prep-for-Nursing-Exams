import { useQuery } from "@tanstack/react-query";

export interface ProductAccess {
  hesi: boolean;
  teas: boolean;
  nclex: boolean;
  isAdmin: boolean;
  subscriptions: {
    hesi: { type: string; endDate: string | null } | null;
    teas: { type: string; endDate: string | null } | null;
    nclex: { type: string; endDate: string | null } | null;
    trial: { type: string; endDate: string | null } | null;
  };
}

export function useProductAccess() {
  const { data: productAccess, isLoading, error } = useQuery({
    queryKey: ["/api/auth/product-access"],
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    productAccess: productAccess as ProductAccess | undefined,
    isLoading,
    error,
    hasHesiAccess: (productAccess as ProductAccess)?.hesi || false,
    hasTeasAccess: (productAccess as ProductAccess)?.teas || false,
    hasNclexAccess: (productAccess as ProductAccess)?.nclex || false,
    hasAnyAccess: (productAccess as ProductAccess)?.hesi || (productAccess as ProductAccess)?.teas || (productAccess as ProductAccess)?.nclex || false,
    isAdmin: (productAccess as ProductAccess)?.isAdmin || false,
  };
}

export type ProductType = 'hesi' | 'teas' | 'nclex';

export function getProductFromTopicId(topicId: string): ProductType | null {
  if (topicId.includes('hesi')) return 'hesi';
  if (topicId.includes('teas') || topicId.includes('ati-teas')) return 'teas';
  if (topicId.includes('nclex')) return 'nclex';
  return null;
}

export function hasAccessToTopic(topicId: string, productAccess: ProductAccess | undefined): boolean {
  if (!productAccess) return false;
  if (productAccess.isAdmin) return true;
  
  const product = getProductFromTopicId(topicId);
  if (!product) return false;
  
  return productAccess[product];
}