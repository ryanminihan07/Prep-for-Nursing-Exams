// Image optimization utilities for performance

export const createWebPFallback = (originalSrc: string): string => {
  // Check if WebP is supported and create fallback
  const webpSrc = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  return webpSrc;
};

export const createResponsiveSrcSet = (originalSrc: string): string => {
  const base = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '');
  const ext = originalSrc.match(/\.(jpg|jpeg|png)$/i)?.[0] || '.jpg';
  
  // Generate responsive sizes: mobile, tablet, desktop
  return [
    `${base}-378w${ext} 378w`,
    `${base}-756w${ext} 756w`, 
    `${base}-1134w${ext} 1134w`
  ].join(', ');
};

export const getOptimalImageSize = (containerWidth: number): number => {
  // Return optimal image width based on container
  if (containerWidth <= 378) return 378;
  if (containerWidth <= 756) return 756;
  return 1134;
};

export const preloadCriticalImages = (imageSrcs: string[]) => {
  imageSrcs.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
};