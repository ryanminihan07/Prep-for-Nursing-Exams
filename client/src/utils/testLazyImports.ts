// Test to verify lazy imports work correctly
import { lazy } from 'react';

// Test direct imports
export const TestBanks = lazy(() => import('@/pages/test-banks'));
export const Packages = lazy(() => import('@/pages/packages'));

// Export for debugging
export const testImports = {
  TestBanks,
  Packages
};