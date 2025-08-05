// Layout shift prevention to achieve CLS score of 0

export class LayoutShiftPrevention {
  private isInitialized = false;

  // Fix unsized images causing 0.181 CLS score
  fixUnsizedImages() {
    if (this.isInitialized) return;

    // Add dimensions to all images immediately
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      // Set explicit dimensions to prevent layout shift
      if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
        img.style.aspectRatio = '16 / 9';
        img.style.width = '100%';
        img.style.height = 'auto';
        img.style.display = 'block';
        img.style.objectFit = 'cover';
      }
    });

    // Monitor for new images added dynamically
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) { // Element node
            const element = node as Element;
            const newImages = element.querySelectorAll('img');
            newImages.forEach(img => {
              (img as HTMLImageElement).style.aspectRatio = '16 / 9';
              (img as HTMLImageElement).style.width = '100%';
              (img as HTMLImageElement).style.height = 'auto';
              (img as HTMLImageElement).style.display = 'block';
              (img as HTMLImageElement).style.objectFit = 'cover';
            });
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    this.isInitialized = true;
  }

  // Reserve space for content that loads asynchronously
  reserveContentSpace() {
    // Add placeholder styles for content that may shift
    const style = document.createElement('style');
    style.textContent = `
      /* Prevent layout shift by reserving space */
      .course-card {
        min-height: 300px;
        background: #f8fafc;
        border-radius: 12px;
        padding: 1.5rem;
      }
      
      .dashboard-card {
        min-height: 200px;
        background: #f8fafc;
        border-radius: 8px;
        padding: 1rem;
      }
      
      .loading-skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
      }
      
      @keyframes shimmer {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
      
      /* Specific fixes for exam-prep.svg image */
      img[src*="exam-prep.svg"] {
        aspect-ratio: 16 / 9;
        width: 100%;
        height: auto;
        max-height: 300px;
        object-fit: contain;
      }
      
      /* Fix navigation toggle to prevent shift */
      .nav-toggle {
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      /* Fix root div shifting */
      #root {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }
    `;
    style.setAttribute('data-layout-shift-fix', 'true');
    document.head.appendChild(style);
  }

  // Fix font loading shifts
  preventFontLayoutShift() {
    // Ensure system fonts are used until custom fonts load
    const fontStyle = document.createElement('style');
    fontStyle.textContent = `
      /* Use system fonts immediately to prevent shift */
      body {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-display: swap;
      }
      
      /* Prevent invisible text during font swap */
      * {
        font-display: swap;
      }
    `;
    fontStyle.setAttribute('data-font-shift-fix', 'true');
    document.head.appendChild(fontStyle);
  }

  // Monitor and prevent layout shifts
  monitorLayoutShifts() {
    if ('LayoutShift' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        let cls = 0;
        
        entries.forEach(entry => {
          if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            cls += (entry as any).value;
          }
        });

        if (cls > 0.1) {
          console.warn(`Layout shift detected: ${cls.toFixed(3)} (target: <0.1)`);
        }
      });

      observer.observe({ entryTypes: ['layout-shift'] });
    }
  }

  // Initialize all layout shift prevention
  init() {
    this.fixUnsizedImages();
    this.reserveContentSpace();
    this.preventFontLayoutShift();
    this.monitorLayoutShifts();
    
    console.log('Layout shift prevention applied - targeting CLS score of 0');
  }
}

export const layoutShiftPrevention = new LayoutShiftPrevention();

// Auto-initialize layout shift prevention
export const initLayoutShiftFix = () => {
  layoutShiftPrevention.init();
  return true;
};