"use client"

import React, { useEffect, useCallback, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface AnalyticsProps {
  trackingId?: string;
  enableGoogleAnalytics?: boolean;
  enableHotjar?: boolean;
  enableClarity?: boolean;
  debug?: boolean;
}

const Analytics: React.FC<AnalyticsProps> = ({
  trackingId = 'G-XXXXXXXXXX', // Replace with actual GA4 ID
  enableGoogleAnalytics = true,
  enableHotjar = false,
  enableClarity = false,
  debug = false
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Page view tracking
  useEffect(() => {
    if (enableGoogleAnalytics && typeof window !== 'undefined' && window.gtag) {
      const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
      
      window.gtag('config', trackingId, {
        page_location: window.location.href,
        page_path: url,
        page_title: document.title
      });

      if (debug) {
        console.log('GA4 Page View:', { url, title: document.title });
      }
    }
  }, [pathname, searchParams, trackingId, enableGoogleAnalytics, debug]);

  // Custom event tracking function
  const trackEvent = useCallback((eventName: string, parameters?: Record<string, string | number | boolean>) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, parameters);
      
      if (debug) {
        console.log('GA4 Event:', eventName, parameters);
      }
    }
  }, [debug]);

  // User interaction tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Scroll depth tracking
    let maxScrollDepth = 0;
    const trackScrollDepth = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      
      if (scrollPercent > maxScrollDepth && scrollPercent % 25 === 0) {
        maxScrollDepth = scrollPercent;
        trackEvent('scroll_depth', {
          scroll_depth: scrollPercent,
          page_location: window.location.href
        });
      }
    };

    // Page dwell time tracking
    const startTime = Date.now();
    const trackTimeOnPage = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      if (timeSpent > 10) { // Only track users who stay longer than 10 seconds
        trackEvent('time_on_page', {
          time_spent: timeSpent,
          page_location: window.location.href
        });
      }
    };

    // Click tracking
    const trackClicks = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A') {
        trackEvent('click', {
          element_type: target.tagName.toLowerCase(),
          element_text: target.textContent?.slice(0, 50) || '',
          element_class: target.className || '',
          page_location: window.location.href
        });
      }
    };

    // Error tracking
    const trackErrors = (event: ErrorEvent) => {
      trackEvent('javascript_error', {
        error_message: event.message,
        error_filename: event.filename,
        error_lineno: event.lineno,
        page_location: window.location.href
      });
    };

    // Add event listeners
    window.addEventListener('scroll', trackScrollDepth, { passive: true });
    window.addEventListener('beforeunload', trackTimeOnPage);
    document.addEventListener('click', trackClicks);
    window.addEventListener('error', trackErrors);

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', trackScrollDepth);
      window.removeEventListener('beforeunload', trackTimeOnPage);
      document.removeEventListener('click', trackClicks);
      window.removeEventListener('error', trackErrors);
    };
  }, [trackEvent]);

  // Performance tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const trackPerformance = () => {
      if ('performance' in window && 'getEntriesByType' in window.performance) {
        const navigation = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        
        if (navigation) {
          trackEvent('page_performance', {
            load_time: Math.round(navigation.loadEventEnd - navigation.fetchStart),
            dom_content_loaded: Math.round(navigation.domContentLoadedEventEnd - navigation.fetchStart),
            first_paint: Math.round(navigation.responseEnd - navigation.fetchStart),
            page_location: window.location.href
          });
        }
      }
    };

    // Track performance after page is fully loaded
    if (document.readyState === 'complete') {
      setTimeout(trackPerformance, 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(trackPerformance, 1000);
      });
    }
  }, [trackEvent]);

  return (
    <>
      {/* Google Analytics 4 */}
      {enableGoogleAnalytics && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${trackingId}', {
                  page_title: document.title,
                  page_location: window.location.href,
                  send_page_view: true,
                  anonymize_ip: true,
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
                });
              `
            }}
          />
        </>
      )}

      {/* Hotjar */}
      {enableHotjar && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:3000000,hjsv:6}; // Replace with actual Hotjar ID
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
              })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
            `
          }}
        />
      )}

      {/* Microsoft Clarity */}
      {enableClarity && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "xxxxxxxxx"); // Replace with actual Clarity ID
            `
          }}
        />
      )}

      {/* Custom event tracking script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Global event tracking function
            window.trackBack2TopEvent = function(eventName, parameters) {
              if (typeof gtag !== 'undefined') {
                gtag('event', eventName, {
                  event_category: 'Back2Top',
                  ...parameters
                });
              }
            };

            // Track Back2Top component usage
            window.trackBack2TopUsage = function(action, config) {
              window.trackBack2TopEvent('scroll_buddy_interaction', {
                action: action,
                animation_type: config?.animation?.type || 'unknown',
                button_style: config?.button?.style || 'unknown',
                position: config?.position || 'unknown'
              });
            };
          `
        }}
      />
    </>
  );
};

// Extend Window interface to support gtag
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
    trackBack2TopEvent: (eventName: string, parameters?: Record<string, string | number | boolean>) => void;
    trackBack2TopUsage: (action: string, config?: Record<string, unknown>) => void;
  }
}

// Wrapper component to handle Suspense
const AnalyticsWrapper: React.FC<AnalyticsProps> = (props) => {
  return (
    <Suspense fallback={null}>
      <Analytics {...props} />
    </Suspense>
  );
};

export default AnalyticsWrapper;