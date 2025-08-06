import { createRoot } from "react-dom/client";
import "./index.css";

// Super simple test to verify React is working
const root = document.getElementById("root");

if (root) {
  // Direct HTML injection to test if anything shows up
  root.innerHTML = `
    <div style="padding: 20px; background: white; color: black;">
      <h1 style="color: #16a34a; font-size: 32px; margin-bottom: 20px;">
        Prep for Nursing Exams - Test Mode
      </h1>
      <p style="font-size: 18px; margin-bottom: 10px;">
        ✓ HTML is rendering
      </p>
      <p style="font-size: 18px; margin-bottom: 10px;">
        ✓ JavaScript is executing
      </p>
      <p style="font-size: 18px; color: #666;">
        Time: ${new Date().toLocaleTimeString()}
      </p>
      <div style="margin-top: 20px; padding: 10px; background: #f0f0f0; border-radius: 5px;">
        <p>If you can see this, the basic app structure is working.</p>
        <p>React will load below in 2 seconds...</p>
      </div>
    </div>
  `;
  
  // Try to load React after a delay
  setTimeout(() => {
    try {
      const SimpleApp = () => {
        return (
          <div style={{ padding: '20px' }}>
            <h2 style={{ color: '#16a34a' }}>React Component Loaded!</h2>
            <p>The app is working. Restoring full functionality...</p>
          </div>
        );
      };
      
      const reactRoot = createRoot(root);
      reactRoot.render(<SimpleApp />);
    } catch (error) {
      root.innerHTML += `<p style="color: red;">React Error: ${error}</p>`;
    }
  }, 2000);
} else {
  document.body.innerHTML = '<h1>ERROR: Root element not found!</h1>';
}
