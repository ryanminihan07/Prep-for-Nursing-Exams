import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Enhanced FOUC fix with better timing
const root = document.getElementById("root")!;

// Create React root
const reactRoot = createRoot(root);

// Show content function
function showContent() {
  root.classList.remove('fouc-hidden');
  root.classList.add('fouc-visible');
}

// Render React app
reactRoot.render(<App />);

// Multiple fallbacks for showing content
document.readyState === 'loading' 
  ? document.addEventListener('DOMContentLoaded', showContent)
  : showContent();

// Additional fallback timer
setTimeout(showContent, 50);
