import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Fix FOUC by ensuring styles are loaded
const root = document.getElementById("root")!;

// Show content after React mounts
const reactRoot = createRoot(root);
reactRoot.render(<App />);

// Ensure content is visible after mounting
setTimeout(() => {
  root.classList.remove('fouc-hidden');
  root.classList.add('fouc-visible');
}, 100);
