// Pricing constants for all nursing exam products
export const PRICING = {
  HESI: {
    '1-month': 56,
    '3-month': 92
  },
  TEAS: {
    '1-month': 64,
    '3-month': 98
  },
  NCLEX: {
    '1-month': 59,
    '3-month': 96
  }
} as const;

export type ProductType = keyof typeof PRICING;
export type SubscriptionType = '1-month' | '3-month';

export interface PricingInfo {
  price: number;
  currency: string;
}

export function getPricing(product: string, subscriptionType: string): PricingInfo {
  const normalizedProduct = product.toUpperCase() as ProductType;
  const normalizedType = subscriptionType as SubscriptionType;
  
  if (PRICING[normalizedProduct] && PRICING[normalizedProduct][normalizedType]) {
    return {
      price: PRICING[normalizedProduct][normalizedType],
      currency: 'USD'
    };
  }
  
  // Fallback for invalid combinations
  return {
    price: 0,
    currency: 'USD'
  };
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return `$${price} ${currency}`;
}

export function getAllProducts(): ProductType[] {
  return Object.keys(PRICING) as ProductType[];
}

export function getSubscriptionTypes(): SubscriptionType[] {
  return ['1-month', '3-month'];
}