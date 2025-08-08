// Pricing utility functions for consistent price formatting across the website

import { PRODUCT_PRICING, type ProductType, type SubscriptionType } from "@shared/pricing";

/**
 * Format price in cents to display format (e.g., 5600 -> "$56")
 */
export function formatPrice(priceInCents: number): string {
  const dollars = (priceInCents / 100).toFixed(0);
  return `$${dollars}`;
}

/**
 * Format price with monthly suffix (e.g., 5600 -> "$56/month")
 */
export function formatPriceWithSuffix(priceInCents: number, suffix: string = "/month"): string {
  return `${formatPrice(priceInCents)}${suffix}`;
}

/**
 * Get product price in cents from PRODUCT_PRICING
 */
export function getProductPriceCents(product: ProductType, subscriptionType: SubscriptionType): number {
  return PRODUCT_PRICING[product][subscriptionType].price;
}

/**
 * Get product price in dollars from PRODUCT_PRICING
 */
export function getProductPriceDollars(product: ProductType, subscriptionType: SubscriptionType): number {
  return PRODUCT_PRICING[product][subscriptionType].price / 100;
}

/**
 * Calculate savings between two price points
 */
export function calculateSavings(originalPriceCents: number, discountedPriceCents: number): number {
  return originalPriceCents - discountedPriceCents;
}

/**
 * Calculate savings percentage
 */
export function calculateSavingsPercentage(originalPriceCents: number, discountedPriceCents: number): number {
  return Math.round(((originalPriceCents - discountedPriceCents) / originalPriceCents) * 100);
}

/**
 * Format price range for display (e.g., "$56 - $92")
 */
export function formatPriceRange(minPriceCents: number, maxPriceCents: number): string {
  return `${formatPrice(minPriceCents)} - ${formatPrice(maxPriceCents)}`;
}