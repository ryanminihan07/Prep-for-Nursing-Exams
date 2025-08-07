// Minimal utility classes for critical path rendering
// Only include classes actually used in the application

export const criticalClasses = [
  // Layout
  'min-h-screen',
  'h-screen', 
  'bg-white',
  'flex',
  'flex-col',
  'items-center',
  'justify-center',
  'justify-between',
  'container',
  'mx-auto',
  'px-4',
  'py-2',
  'py-4',
  'py-8',
  'max-w-4xl',
  
  // Colors
  'text-green-600',
  'bg-green-600',
  'hover:bg-green-700',
  'text-white',
  'text-gray-600',
  'text-gray-900',
  
  // Typography
  'text-xl',
  'text-2xl',
  'text-3xl',
  'font-bold',
  'font-semibold',
  'text-center',
  
  // Spacing
  'space-x-2',
  'space-y-4',
  'mb-4',
  'mb-6',
  'mb-8',
  'mt-4',
  'gap-4',
  'gap-6',
  
  // Effects
  'rounded',
  'rounded-lg',
  'shadow-lg',
  'transition',
  'duration-200',
  'border',
  'border-gray-200',
  
  // Mobile
  'mobile-sticky',
  'safe-area-top',
  'safe-area-bottom',
  'touch-target'
];

// Generate minimal CSS for critical classes only
export const generateCriticalCSS = () => {
  return `
    .min-h-screen { min-height: 100vh; }
    .h-screen { height: 100vh; }
    .bg-white { background-color: #ffffff; }
    .flex { display: flex; }
    .flex-col { flex-direction: column; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .justify-between { justify-content: space-between; }
    .container { width: 100%; margin: 0 auto; padding: 0 1rem; max-width: 1200px; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
    .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
    .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
    .max-w-4xl { max-width: 56rem; }
    .text-green-600 { color: #16a34a; }
    .bg-green-600 { background-color: #16a34a; }
    .hover\\:bg-green-700:hover { background-color: #15803d; }
    .text-white { color: #ffffff; }
    .text-gray-600 { color: #4b5563; }
    .text-gray-900 { color: #111827; }
    .text-xl { font-size: 1.25rem; }
    .text-2xl { font-size: 1.5rem; }
    .text-3xl { font-size: 1.875rem; }
    .font-bold { font-weight: 700; }
    .font-semibold { font-weight: 600; }
    .text-center { text-align: center; }
    .space-x-2 > * + * { margin-left: 0.5rem; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .mb-4 { margin-bottom: 1rem; }
    .mb-6 { margin-bottom: 1.5rem; }
    .mb-8 { margin-bottom: 2rem; }
    .mt-4 { margin-top: 1rem; }
    .gap-4 { gap: 1rem; }
    .gap-6 { gap: 1.5rem; }
    .rounded { border-radius: 0.25rem; }
    .rounded-lg { border-radius: 0.5rem; }
    .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
    .transition { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .duration-200 { transition-duration: 200ms; }
    .border { border-width: 1px; }
    .border-gray-200 { border-color: #e5e7eb; }
    .mobile-sticky { position: sticky; position: -webkit-sticky; }
    .safe-area-top { padding-top: env(safe-area-inset-top); }
    .safe-area-bottom { padding-bottom: env(safe-area-inset-bottom); }
    .touch-target { min-height: 44px; min-width: 44px; }
  `;
};