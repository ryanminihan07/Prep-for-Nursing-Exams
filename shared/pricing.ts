// Product-specific pricing structure

export const PRODUCT_PRICING = {
  HESI: {
    "1-month": {
      price: 5600, // $56.00 in cents
      duration: 30, // days
    },
    "3-month": {
      price: 9200, // $92.00 in cents
      duration: 90, // days
    }
  },
  TEAS: {
    "1-month": {
      price: 6400, // $64.00 in cents
      duration: 30, // days
    },
    "3-month": {
      price: 9800, // $98.00 in cents
      duration: 90, // days
    }
  },
  NCLEX: {
    "1-month": {
      price: 5900, // $59.00 in cents
      duration: 30, // days
    },
    "3-month": {
      price: 9600, // $96.00 in cents
      duration: 90, // days
    }
  }
} as const;

export type ProductType = keyof typeof PRODUCT_PRICING;
export type SubscriptionType = keyof typeof PRODUCT_PRICING[ProductType];

export const PRODUCT_NAMES = {
  HESI: "HESI A2",
  TEAS: "ATI TEAS 7", 
  NCLEX: "NCLEX-RN"
} as const;

export const PRODUCT_DESCRIPTIONS = {
  HESI: "Health Education Systems Incorporated Admission Assessment",
  TEAS: "Test of Essential Academic Skills", 
  NCLEX: "National Council Licensure Examination for Registered Nurses"
} as const;

// Helper function to get pricing for a product and subscription type
export function getProductPrice(product: ProductType, subscriptionType: SubscriptionType): number {
  return PRODUCT_PRICING[product][subscriptionType].price;
}

// Helper function to get subscription duration
export function getSubscriptionDuration(product: ProductType, subscriptionType: SubscriptionType): number {
  return PRODUCT_PRICING[product][subscriptionType].duration;
}

// Helper function to check if user has access to a specific product
export function hasProductAccess(user: any, product: ProductType): boolean {
  // Admin bypass - allows admins to access all products for testing
  if (user.role === 'admin' && user.adminBypass) {
    return true;
  }
  
  const now = new Date();
  
  // Check trial access first (gives access to all products)
  if (user.trialEndDate && new Date(user.trialEndDate) > now) {
    return true;
  }
  
  // Check product-specific subscriptions
  switch (product) {
    case 'HESI':
      return user.hesiSubscriptionEndDate && new Date(user.hesiSubscriptionEndDate) > now;
    case 'TEAS':
      return user.teasSubscriptionEndDate && new Date(user.teasSubscriptionEndDate) > now;
    case 'NCLEX':
      return user.nclexSubscriptionEndDate && new Date(user.nclexSubscriptionEndDate) > now;
    default:
      return false;
  }
}

// Get all active products for a user
export function getUserActiveProducts(user: any): ProductType[] {
  const activeProducts: ProductType[] = [];
  
  if (hasProductAccess(user, 'HESI')) activeProducts.push('HESI');
  if (hasProductAccess(user, 'TEAS')) activeProducts.push('TEAS');
  if (hasProductAccess(user, 'NCLEX')) activeProducts.push('NCLEX');
  
  return activeProducts;
}

// Helper function to check if user has any product access (including trial)
export function hasAnyProductAccess(user: any): boolean {
  // Admin bypass
  if (user.role === 'admin' && user.adminBypass) {
    return true;
  }
  
  const now = new Date();
  
  // Check trial access
  if (user.trialEndDate && new Date(user.trialEndDate) > now) {
    return true;
  }
  
  // Check any active subscription
  return (user.hesiSubscriptionEndDate && new Date(user.hesiSubscriptionEndDate) > now) ||
         (user.teasSubscriptionEndDate && new Date(user.teasSubscriptionEndDate) > now) ||
         (user.nclexSubscriptionEndDate && new Date(user.nclexSubscriptionEndDate) > now);
}