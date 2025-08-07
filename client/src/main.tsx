import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initPerformanceMonitoring, addResourceHints } from "./utils/performance";

// FOUC Prevention: Wait for styles to load before showing content
const root = document.getElementById("root")!;

// Add performance optimizations
addResourceHints();
initPerformanceMonitoring();

// Ensure Tailwind CSS is loaded before showing content
const waitForStyles = () => {
  // Check if computed styles are applied (Tailwind classes work)
  const testEl = document.createElement('div');
  testEl.className = 'bg-green-600';
  document.body.appendChild(testEl);
  const computedColor = window.getComputedStyle(testEl).backgroundColor;
  document.body.removeChild(testEl);
  
  // If green color is applied, styles are loaded
  if (computedColor && computedColor !== 'rgba(0, 0, 0, 0)') {
    // Remove initial loader and show app
    setTimeout(() => {
      document.documentElement.classList.add('app-ready');
      document.documentElement.style.visibility = 'visible';
      document.documentElement.style.opacity = '1';
      const loader = document.getElementById('initial-loader');
      if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => loader.remove(), 300);
      }
    }, 100);
  } else {
    // Check again in a moment
    requestAnimationFrame(waitForStyles);
  }
};

// Create and render React app
const reactRoot = createRoot(root);
reactRoot.render(<App />);

// Start checking for styles
requestAnimationFrame(waitForStyles);
