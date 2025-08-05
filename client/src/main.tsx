import { createRoot } from "react-dom/client";
import App from "./App";
import { initPerformanceOptimizations } from "./utils/performanceOptimizer";
import { initializeOptimizations } from "./utils/bundleOptimizer";
import { initRenderBlockingFixes } from "./utils/renderBlockingFix";
import { initMobileOptimizations } from "./utils/mobileOptimizer";
import { loadNonCriticalCSS } from "./utils/criticalCSS";

// Fix render-blocking resources immediately
initRenderBlockingFixes();

// Initialize performance optimizations
initPerformanceOptimizations();
initializeOptimizations();

// Initialize mobile-specific optimizations
initMobileOptimizations();

// Load non-critical CSS after critical render path
requestAnimationFrame(() => {
  loadNonCriticalCSS();
  // Import index.css only after critical path
  import("./index.css");
});

createRoot(document.getElementById("root")!).render(<App />);
