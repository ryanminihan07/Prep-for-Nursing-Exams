import { useEffect } from "react";

export function FOUCPrevention() {
  useEffect(() => {
    // Ensure content is visible after React components mount
    const root = document.getElementById('root');
    if (root) {
      root.classList.remove('fouc-hidden');
      root.classList.add('fouc-visible');
    }
    
    // Add class to body to indicate React is loaded
    document.body.classList.add('react-loaded');
  }, []);

  return null; // This component doesn't render anything
}