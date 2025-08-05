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
import { initMobilePerformanceFix } from "./utils/mobilePerformanceFix";
import { initCriticalPathOptimizer } from "./utils/criticalPathOptimizer";
import { initUltraMobileOptimizer } from "./utils/ultraMobileOptimizer";
import { initCSSOptimizer } from "./utils/cssOptimizer";
import { initLayoutShiftFix } from "./utils/layoutShiftFix";

// ULTRA-AGGRESSIVE MODE: Initialize only critical optimizations
initErrorHandling();
initDeprecationFixes();
initSourceMapFix();

// Apply CSS optimization FIRST to eliminate 2,100ms blocking
initCSSOptimizer();

// Fix layout shifts to achieve CLS score of 0
initLayoutShiftFix();

// Apply ULTRA mobile optimizations for 100/100 score
initUltraMobileOptimizer();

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
