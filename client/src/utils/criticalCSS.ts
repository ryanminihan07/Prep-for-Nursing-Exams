// Critical CSS extraction and optimization
export const criticalCSS = `
/* Critical above-the-fold styles */
body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  margin: 0;
  line-height: 1.6;
  color: #0f172a;
  background: #ffffff;
}

/* Critical layout styles */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Critical button styles */
.btn-primary {
  background: #16a34a;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  min-height: 44px;
  min-width: 44px;
}

.btn-primary:hover {
  background: #15803d;
}

/* Critical header styles */
.header {
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e5e7eb;
  z-index: 50;
}

/* Critical hero styles */
.hero {
  min-height: 70vh;
  display: flex;
  align-items: center;
  text-align: center;
  padding: 3rem 1rem;
}

.hero h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.hero p {
  font-size: 1.25rem;
  color: #475569;
  margin-bottom: 2rem;
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
}

/* Critical loading state */
.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid #e5e7eb;
  border-top: 2px solid #16a34a;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Critical responsive styles */
@media (max-width: 768px) {
  .hero h1 { font-size: 2rem; }
  .hero p { font-size: 1.125rem; }
  .container { padding: 0 0.75rem; }
}
`;

export const injectCriticalCSS = () => {
  // Critical CSS is now inlined in HTML to prevent render blocking
  // This function ensures non-critical CSS loads properly
  const existingCritical = document.querySelector('[data-critical]');
  if (!existingCritical) {
    const style = document.createElement('style');
    style.textContent = criticalCSS;
    style.setAttribute('data-critical', 'true');
    document.head.insertBefore(style, document.head.firstChild);
  }
};

export const loadNonCriticalCSS = () => {
  const links = document.querySelectorAll('link[rel="preload"][as="style"]');
  links.forEach(link => {
    if (link instanceof HTMLLinkElement) {
      link.rel = 'stylesheet';
    }
  });
};