import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Debug: Log when main.tsx runs
console.log("main.tsx: Starting app initialization");

const root = document.getElementById("root");
if (!root) {
  console.error("main.tsx: Root element not found!");
  document.body.innerHTML = '<h1 style="color: red;">Error: Root element not found</h1>';
} else {
  console.log("main.tsx: Root element found, creating React root");
  try {
    const reactRoot = createRoot(root);
    reactRoot.render(<App />);
    console.log("main.tsx: App rendered successfully");
  } catch (error) {
    console.error("main.tsx: Error rendering app:", error);
    document.body.innerHTML = `<h1 style="color: red;">Error rendering app: ${error}</h1>`;
  }
}

// Remove loader after app mounts
setTimeout(() => {
  const loader = document.getElementById('initial-loader');
  if (loader) {
    loader.style.display = 'none';
    console.log("main.tsx: Loader removed");
  }
}, 100);
