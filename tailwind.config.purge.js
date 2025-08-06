// Tailwind CSS Purge Configuration for Production
module.exports = {
  // Specify which files to scan for used classes
  content: [
    './client/src/**/*.{js,jsx,ts,tsx}',
    './client/index.html',
    './shared/**/*.{js,ts}',
    // Only include specific component files that are actually used
    '!./client/src/pages/test-*.{tsx,ts}',
    '!./client/src/components/Test*.{tsx,ts}'
  ],
  
  // Safelist critical classes that might be dynamically generated
  safelist: [
    // Color variants for the green theme
    'bg-green-50', 'bg-green-100', 'bg-green-600', 'bg-green-700',
    'text-green-600', 'text-green-700', 'text-green-800',
    'border-green-200', 'border-green-600',
    'hover:bg-green-50', 'hover:bg-green-700',
    'focus:ring-green-500',
    
    // Mobile optimization classes
    'mobile-optimized', 'tablet-optimized', 'touch-manipulation',
    'safe-area-top', 'safe-area-left', 'safe-area-right', 'safe-area-bottom',
    'mobile-sticky', 'scroll-smooth', 'reduced-motion',
    
    // Loading and animation classes
    'animate-pulse', 'animate-spin', 'loading-spinner',
    'app-ready', 'fade-out',
    
    // Grid and layout classes that might be computed
    /^grid-cols-/, /^gap-/, /^space-/,
    
    // Responsive classes for critical breakpoints
    /^(sm|md|lg|xl):/, 
    
    // Dynamic color classes that might be generated
    /^(bg|text|border)-(white|gray|green)-(50|100|200|300|400|500|600|700|800|900)$/
  ],
  
  // Enable CSS purging in production mode
  purge: {
    enabled: process.env.NODE_ENV === 'production',
    preserveHtmlElements: false,
    layers: ['base', 'components', 'utilities'],
    options: {
      safelist: {
        standard: [/^app-/, /^mobile-/, /^safe-area-/],
        deep: [/green/, /loading/],
        greedy: [/^animate-/]
      }
    }
  }
};