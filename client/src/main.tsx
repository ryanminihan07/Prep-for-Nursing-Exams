import { createRoot } from "react-dom/client";
import App from "./App";
import { initPerformanceOptimizations } from "./utils/performanceOptimizer";
import { initializeOptimizations } from "./utils/bundleOptimizer";
import { initRenderBlockingFixes } from "./utils/renderBlockingFix";
import { initMobileOptimizations } from "./utils/mobileOptimizer";
import { initMobileCriticalPath } from "./utils/mobileCriticalPath";
import { loadNonCriticalCSS } from "./utils/criticalCSS";
import { initErrorHandling } from "./utils/errorHandler";
import { initDeprecationFixes } from "./utils/deprecationFixes";
import { initSourceMapFix } from "./utils/sourceMapFix";

// Initialize error handling and deprecation fixes first to prevent console spam
initErrorHandling();
initDeprecationFixes();
initSourceMapFix();

// Fix render-blocking resources immediately for mobile
initMobileCriticalPath();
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
