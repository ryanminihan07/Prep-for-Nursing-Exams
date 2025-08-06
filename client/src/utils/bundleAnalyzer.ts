// Bundle analysis and optimization reporting
interface BundleMetrics {
  totalSize: number;
  jsSize: number;
  cssSize: number;
  imageSize: number;
  compressionRatio: number;
  loadTime: number;
}

export class BundleAnalyzer {
  private metrics: BundleMetrics = {
    totalSize: 0,
    jsSize: 0,
    cssSize: 0,
    imageSize: 0,
    compressionRatio: 0,
    loadTime: 0
  };

  // Analyze current bundle performance
  analyzeBundleSize(): BundleMetrics {
    if (!('performance' in window)) {
      return this.metrics;
    }

    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    let totalSize = 0;
    let jsSize = 0;
    let cssSize = 0;
    let imageSize = 0;

    resources.forEach(resource => {
      const size = resource.transferSize || 0;
      totalSize += size;

      if (resource.name.includes('.js')) {
        jsSize += size;
      } else if (resource.name.includes('.css')) {
        cssSize += size;
      } else if (resource.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
        imageSize += size;
      }
    });

    const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const loadTime = navigationTiming.loadEventEnd - navigationTiming.fetchStart;

    this.metrics = {
      totalSize,
      jsSize,
      cssSize,
      imageSize,
      compressionRatio: this.calculateCompressionRatio(resources),
      loadTime
    };

    return this.metrics;
  }

  private calculateCompressionRatio(resources: PerformanceResourceTiming[]): number {
    let totalTransferred = 0;
    let totalDecompressed = 0;

    resources.forEach(resource => {
      totalTransferred += resource.transferSize || 0;
      totalDecompressed += resource.decodedBodySize || 0;
    });

    return totalDecompressed > 0 ? totalTransferred / totalDecompressed : 0;
  }

  // Get optimization recommendations
  getOptimizationRecommendations(): string[] {
    const recommendations: string[] = [];
    
    if (this.metrics.jsSize > 500000) { // 500KB
      recommendations.push('JavaScript bundle is large (>500KB). Consider code splitting.');
    }
    
    if (this.metrics.cssSize > 100000) { // 100KB
      recommendations.push('CSS bundle is large (>100KB). Remove unused styles.');
    }
    
    if (this.metrics.imageSize > 1000000) { // 1MB
      recommendations.push('Images are large (>1MB). Optimize image compression.');
    }
    
    if (this.metrics.loadTime > 3000) { // 3 seconds
      recommendations.push('Page load time is slow (>3s). Optimize critical resources.');
    }
    
    if (this.metrics.compressionRatio > 0.8) {
      recommendations.push('Poor compression ratio. Enable gzip/brotli compression.');
    }

    return recommendations;
  }

  // Report bundle health score (0-100)
  calculateHealthScore(): number {
    let score = 100;
    
    // Deduct points for large bundles
    if (this.metrics.jsSize > 300000) score -= 20;
    if (this.metrics.cssSize > 50000) score -= 15;
    if (this.metrics.imageSize > 500000) score -= 15;
    
    // Deduct points for slow loading
    if (this.metrics.loadTime > 2000) score -= 20;
    if (this.metrics.loadTime > 5000) score -= 30;
    
    // Deduct points for poor compression
    if (this.metrics.compressionRatio > 0.7) score -= 10;
    
    return Math.max(0, score);
  }

  // Format sizes for human reading
  formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  // Generate performance report
  generateReport(): void {
    const metrics = this.analyzeBundleSize();
    const recommendations = this.getOptimizationRecommendations();
    const healthScore = this.calculateHealthScore();

    if (import.meta.env.DEV) {
      console.group('📊 Bundle Performance Report');
      console.log(`Health Score: ${healthScore}/100`);
      console.log(`Total Bundle Size: ${this.formatSize(metrics.totalSize)}`);
      console.log(`JavaScript: ${this.formatSize(metrics.jsSize)}`);
      console.log(`CSS: ${this.formatSize(metrics.cssSize)}`);
      console.log(`Images: ${this.formatSize(metrics.imageSize)}`);
      console.log(`Load Time: ${metrics.loadTime.toFixed(0)}ms`);
      
      if (recommendations.length > 0) {
        console.group('⚠️ Optimization Recommendations');
        recommendations.forEach(rec => console.log(`• ${rec}`));
        console.groupEnd();
      }
      
      console.groupEnd();
    }
  }
}

export const bundleAnalyzer = new BundleAnalyzer();

// Initialize bundle analysis
export const initializeBundleAnalysis = () => {
  window.addEventListener('load', () => {
    setTimeout(() => {
      bundleAnalyzer.generateReport();
    }, 1000); // Wait 1 second after load to capture all resources
  });
};