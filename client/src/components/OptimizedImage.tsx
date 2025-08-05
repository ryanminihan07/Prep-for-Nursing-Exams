import { useState, useRef, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
}

export const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  width, 
  height, 
  sizes = '(max-width: 480px) 480px, (max-width: 768px) 768px, 1200px',
  priority = false 
}: OptimizedImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [imageSrc, setImageSrc] = useState('');
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Generate responsive image sources
  const generateSrcSet = (originalSrc: string) => {
    const base = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '');
    const ext = originalSrc.match(/\.(jpg|jpeg|png)$/i)?.[0] || '.jpg';
    
    // Generate WebP versions if available, fallback to original
    const webpBase = base.replace(/\.(jpg|jpeg|png)$/i, '');
    
    return [
      `${webpBase}-480w.webp 480w`,
      `${webpBase}-768w.webp 768w`,
      `${webpBase}-1200w.webp 1200w`
    ].join(', ');
  };

  // Check if WebP is supported
  const supportsWebP = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  };

  useEffect(() => {
    // Determine optimal image source
    let optimalSrc = src;
    
    // Use WebP if supported
    if (supportsWebP()) {
      optimalSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    
    setImageSrc(optimalSrc);
  }, [src]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
    // Fallback to original image if WebP fails
    if (imageSrc.includes('.webp')) {
      setImageSrc(src);
      setHasError(false);
    }
  };

  // Generate aspect ratio for layout stability
  const aspectRatio = width && height ? `${width} / ${height}` : undefined;

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {/* Loading skeleton */}
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-200 animate-pulse"
          style={{ aspectRatio }}
        />
      )}
      
      {/* Optimized image */}
      <img
        ref={imgRef}
        src={imageSrc}
        srcSet={generateSrcSet(src)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={handleLoad}
        onError={handleError}
        className={`
          ${isLoading ? 'opacity-0' : 'opacity-100'} 
          transition-opacity duration-300 
          w-full h-full object-cover
        `}
        style={{
          aspectRatio: aspectRatio,
          // Prevent layout shift
          minHeight: height ? `${height}px` : undefined
        }}
      />
      
      {/* Error fallback */}
      {hasError && (
        <div 
          className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-500"
          style={{ aspectRatio }}
        >
          <span className="text-sm">Image not available</span>
        </div>
      )}
    </div>
  );
};