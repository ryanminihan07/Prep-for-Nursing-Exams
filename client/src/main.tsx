import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initPerformanceOptimizations } from "./utils/performanceOptimizer";
import { initializeOptimizations } from "./utils/bundleOptimizer";
import { injectCriticalCSS, loadNonCriticalCSS } from "./utils/criticalCSS";

// Inject critical CSS immediately to prevent FOUC
injectCriticalCSS();

// Initialize performance optimizations
initPerformanceOptimizations();
initializeOptimizations();

// Load non-critical CSS after initial render
setTimeout(loadNonCriticalCSS, 100);

createRoot(document.getElementById("root")!).render(<App />);
