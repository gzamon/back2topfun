"use client"

import React, { useEffect, useState } from 'react';
import { Suspense } from 'react';
import Image from 'next/image';

interface PerformanceOptimizerProps {
  enableImageOptimization?: boolean;
  enableLazyLoading?: boolean;
  enablePreloading?: boolean;
  enableCriticalCSS?: boolean;
  children?: React.ReactNode;
}

// Lazy loading image component
const LazyImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}> = ({ src, alt, className, width, height }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const imgElement = document.getElementById(`lazy-img-${src}`);
    if (imgElement) {
      observer.observe(imgElement);
    }

    return () => observer.disconnect();
  }, [src]);

  return (
    <div 
      id={`lazy-img-${src}`}
      className={`${className} ${!isLoaded ? 'bg-gray-200 animate-pulse' : ''}`}
      style={{ width, height }}
    >
      {isInView && (
        <Image
          src={src}
          alt={alt}
          className={className}
          width={width || 0}
          height={height || 0}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
      )}
    </div>
  );
};

// Code splitting component
const CodeSplitWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  }>
    {children}
  </Suspense>
);

// Resource preloader Hook
const useResourcePreloader = (resources: string[]) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const preloadedResources: HTMLLinkElement[] = [];

    resources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      
      if (resource.endsWith('.css')) {
        link.as = 'style';
      } else if (resource.endsWith('.js')) {
        link.as = 'script';
      } else if (resource.match(/\.(jpg|jpeg|png|webp|svg)$/)) {
        link.as = 'image';
      } else {
        link.as = 'fetch';
        link.crossOrigin = 'anonymous';
      }
      
      link.href = resource;
      document.head.appendChild(link);
      preloadedResources.push(link);
    });

    return () => {
      preloadedResources.forEach(link => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      });
    };
  }, [resources]);
};

// Critical CSS inline component
const CriticalCSS: React.FC = () => {
  // Render inline critical CSS only during SSR to avoid client-side
  // re-render diffs that can trigger hydration warnings.
  if (typeof window !== 'undefined') return null;

  return (
    <style suppressHydrationWarning dangerouslySetInnerHTML={{
      __html: `
      /* Critical CSS - Essential styles for above-the-fold rendering */
      .critical-above-fold {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }
      
      .critical-header {
        position: sticky;
        top: 0;
        z-index: 50;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
      }
      
      .critical-hero {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      

      
      /* Optimize font loading */
      /* Google Fonts are handled by Next.js font optimization */
      `
    }} />
  );
};

// Performance monitoring Hook
const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState<{
    fcp?: number;
    lcp?: number;
    cls?: number;
    fid?: number;
  }>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // First Contentful Paint
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
        }
      }
    });
    observer.observe({ entryTypes: ['paint'] });

    // Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      setMetrics(prev => ({ ...prev, lcp: lastEntry.startTime }));
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Cumulative Layout Shift
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const layoutShiftEntry = entry as PerformanceEntry & { 
          hadRecentInput?: boolean; 
          value?: number; 
        };
        if (!layoutShiftEntry.hadRecentInput && layoutShiftEntry.value) {
          clsValue += layoutShiftEntry.value;
          setMetrics(prev => ({ ...prev, cls: clsValue }));
        }
      }
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });

    return () => {
      observer.disconnect();
      lcpObserver.disconnect();
      clsObserver.disconnect();
    };
  }, []);

  return metrics;
};

const PerformanceOptimizer: React.FC<PerformanceOptimizerProps> = ({
  enableImageOptimization = true,
  enableLazyLoading = true,
  enablePreloading = true,
  enableCriticalCSS = true,
  children
}) => {
  // Preload critical resources
  useResourcePreloader([
    'https://cdn.jsdelivr.net/npm/framer-motion@latest/dist/framer-motion.min.js'
  ]);

  useEffect(() => {
    // Optimize image loading
    if (enableImageOptimization && typeof window !== 'undefined') {
      // Add loading="lazy" to all images
      const images = document.querySelectorAll('img:not([loading])');
      images.forEach(img => {
        img.setAttribute('loading', 'lazy');
      });
    }

    // Preconnect to external domains
    const preconnectDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://cdn.jsdelivr.net'
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      document.head.appendChild(link);
    });

    // Lazy load non-critical JavaScript
    const loadNonCriticalJS = () => {
      const scripts = [
        'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID'
      ];

      scripts.forEach(src => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      });
    };

    // Delay loading after page load completion
    if (document.readyState === 'complete') {
      setTimeout(loadNonCriticalJS, 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(loadNonCriticalJS, 1000);
      });
    }

    // Service Worker registration (temporarily disabled to fix disk space issues)
    // TODO: Re-enable after fixing cache management
    if (false && process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service Worker registration failed, handle silently
      });
    } else if ('serviceWorker' in navigator) {
      // Ensure environment stays fresh by removing any existing SW
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((r) => r.unregister());
      }).catch(() => {
        // Ignore errors while unregistering
      });
    }
  }, [enableImageOptimization]);

  return (
    <>
      {enableCriticalCSS && <CriticalCSS />}

      {enableLazyLoading ? (
        <CodeSplitWrapper>
          {children}
        </CodeSplitWrapper>
      ) : (
        children
      )}

      {/* Resource hints */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//cdn.jsdelivr.net" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      
      {/* Preload critical resources */}
      {enablePreloading && (
        <>
          {/* Google Fonts are already optimized and preloaded by Next.js */}
        </>
      )}
    </>
  );
};

export { LazyImage, CodeSplitWrapper, useResourcePreloader, usePerformanceMonitor };
export default PerformanceOptimizer;