import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import "./globals.css";
import { GLOBAL_CONFIG } from '@/config/global';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Back2Top - Beautiful React Scroll-to-Top Button Component",
  description: "Create stunning, customizable scroll-to-top buttons for React apps with multiple animations, themes, and effects. Easy to integrate, TypeScript support, and mobile-friendly.",
  keywords: [
    "react scroll to top",
    "scroll button component",
    "react animation",
    "framer motion",
    "typescript component",
    "ui component",
    "scroll animation",
    "back to top button",
    "react library",
    "npm package"
  ],
  authors: [{ name: "Back2Top Team" }],
  creator: "Back2Top",
  publisher: "Back2Top",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(GLOBAL_CONFIG.baseUrl),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
  
    },
  },
  openGraph: {
    title: GLOBAL_CONFIG.share.title,
    description: GLOBAL_CONFIG.share.description,
    url: GLOBAL_CONFIG.baseUrl,
    siteName: 'Back2Top',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Back2Top - React Scroll-to-Top Component',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: GLOBAL_CONFIG.share.title,
    description: GLOBAL_CONFIG.share.description,
    images: ['/twitter-image.png'],
    creator: '@back2top',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Back2Top",
    "description": "Beautiful React scroll-to-top button component with multiple animations and themes",
    "url": "https://back2top.fun",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Organization",
      "name": "Back2Top Team"
    },
    "programmingLanguage": ["TypeScript", "React", "JavaScript"],
    "runtimePlatform": "Web Browser",
    "downloadUrl": "https://www.npmjs.com/package/back2topfun",
    "codeRepository": "https://github.com/gzamon/back2topfun"
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#a855f7" />
        <meta name="msapplication-TileColor" content="#a855f7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Back2Top" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="Back2Top" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <PerformanceOptimizer
          enableImageOptimization={true}
          enableLazyLoading={true}
          enablePreloading={true}
          enableCriticalCSS={true}
        >
          {children}
        </PerformanceOptimizer>
        <Analytics 
          enableGoogleAnalytics={true}
          enableHotjar={false}
          enableClarity={false}
          debug={process.env.NODE_ENV === 'development'}
        />
      </body>
    </html>
  );
}
