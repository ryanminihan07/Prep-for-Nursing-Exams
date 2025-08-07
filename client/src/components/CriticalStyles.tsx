// Critical inline styles to prevent FOUC and improve initial paint
export const criticalStyles = `
/* Critical rendering styles */
.min-h-screen { min-height: 100vh; }
.bg-white { background-color: #ffffff; }
.text-green-600 { color: #16a34a; }
.bg-green-600 { background-color: #16a34a; }
.text-white { color: #ffffff; }
.flex { display: flex; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.text-xl { font-size: 1.25rem; }
.font-bold { font-weight: 700; }
.rounded { border-radius: 0.25rem; }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
.transition { transition-property: color, background-color, border-color; }
.duration-200 { transition-duration: 200ms; }
.hover\\:bg-green-700:hover { background-color: #15803d; }
.container { width: 100%; margin-left: auto; margin-right: auto; padding-left: 1rem; padding-right: 1rem; }
.max-w-4xl { max-width: 56rem; }
.mx-auto { margin-left: auto; margin-right: auto; }
`;

export function CriticalStylesInjector() {
  return (
    <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />
  );
}