import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Simple app initialization without FOUC prevention
const root = document.getElementById("root")!;
const reactRoot = createRoot(root);
reactRoot.render(<App />);

// Remove loader after app mounts
setTimeout(() => {
  const loader = document.getElementById('initial-loader');
  if (loader) {
    loader.style.display = 'none';
  }
}, 100);
