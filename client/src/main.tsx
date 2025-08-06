import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Simplified approach - let content render immediately with critical styles
const root = document.getElementById("root")!;

// Apply critical styles immediately before React mounts
root.style.backgroundColor = '#ffffff';
root.style.minHeight = '100vh';
root.style.fontFamily = 'system-ui, -apple-system, sans-serif';

// Create and render React app
const reactRoot = createRoot(root);
reactRoot.render(<App />);
