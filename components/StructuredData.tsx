"use client"

import React from 'react';
import { GLOBAL_CONFIG } from '@/config/global';

interface StructuredDataProps {
  type?: 'website' | 'software' | 'article' | 'organization';
  data?: Record<string, string | number | boolean | object>;
}

const StructuredData: React.FC<StructuredDataProps> = ({ 
  type = 'website',
  data = {}
}) => {
  const getStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
      "@type": type === 'website' ? 'WebSite' : 
               type === 'software' ? 'SoftwareApplication' :
               type === 'article' ? 'Article' : 'Organization',
      ...data
    };

    switch (type) {
      case 'website':
        return {
          ...baseData,
          "@type": "WebSite",
          "name": "Back2Top",
          "description": GLOBAL_CONFIG.share.description,
          "url": GLOBAL_CONFIG.baseUrl,
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${GLOBAL_CONFIG.baseUrl}/search?q={search_term_string}`
            },
            "query-input": "required name=search_term_string"
          },
          "sameAs": [
            "https://github.com/gzamon/back2topfun",
            "https://www.npmjs.com/package/back2topfun"
          ],
          "publisher": {
            "@type": "Organization",
            "name": "Back2Top",
            "logo": {
              "@type": "ImageObject",
              "url": `${GLOBAL_CONFIG.baseUrl}/logo.png`
            }
          }
        };

      case 'software':
        return {
          ...baseData,
          "@type": "SoftwareApplication",
          "name": "Back2Top React Component",
          "description": GLOBAL_CONFIG.share.description,
          "url": GLOBAL_CONFIG.baseUrl,
          "downloadUrl": "https://www.npmjs.com/package/back2topfun",
          "softwareVersion": "1.0.0",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "Any",
          "programmingLanguage": ["TypeScript", "JavaScript", "React"],
          "runtimePlatform": "Node.js",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "author": {
            "@type": "Organization",
            "name": "Back2Top Team"
          },
          "softwareRequirements": "React 16.8+",
          "permissions": "No special permissions required",
          "screenshot": `${GLOBAL_CONFIG.baseUrl}/screenshot.png`,
          "featureList": [
            "Customizable animations",
            "Multiple button styles",
            "Responsive design",
            "TypeScript support",
            "Accessibility features",
            "Keyboard shortcuts"
          ]
        };

      case 'article':
        return {
          ...baseData,
          "@type": "Article",
          "headline": "Back2Top - Beautiful Scroll-to-Top Buttons for React",
          "description": "Learn how to create stunning scroll-to-top buttons for your React applications",
          "author": {
            "@type": "Organization",
            "name": "Back2Top Team"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Back2Top",
            "logo": {
              "@type": "ImageObject",
              "url": `${GLOBAL_CONFIG.baseUrl}/logo.png`
            }
          },
          "datePublished": "2024-01-01",
          "dateModified": new Date().toISOString().split('T')[0],
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": GLOBAL_CONFIG.baseUrl
          },
          "image": `${GLOBAL_CONFIG.baseUrl}/og-image.png`
        };

      case 'organization':
        return {
          ...baseData,
          "@type": "Organization",
          "name": "Back2Top",
          "description": "Creating beautiful UI components for React developers",
          "url": GLOBAL_CONFIG.baseUrl,
          "logo": `${GLOBAL_CONFIG.baseUrl}/logo.png`,
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "url": `${GLOBAL_CONFIG.baseUrl}/contact`
          },
          "sameAs": [
            "https://github.com/back2top",
            "https://www.npmjs.com/package/back2topfun"
          ]
        };

      default:
        return baseData;
    }
  };

  const structuredData = getStructuredData();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2)
      }}
    />
  );
};

// Predefined structured data components
export const WebsiteStructuredData = () => (
  <StructuredData type="website" />
);

export const SoftwareStructuredData = () => (
  <StructuredData type="software" />
);

export const ArticleStructuredData = (props: { 
  title?: string; 
  description?: string; 
  publishDate?: string;
  modifiedDate?: string;
}) => {
  const data: Record<string, string | number | boolean | object> = {};
  if (props.title) data.headline = props.title;
  if (props.description) data.description = props.description;
  if (props.publishDate) data.datePublished = props.publishDate;
  if (props.modifiedDate) data.dateModified = props.modifiedDate;
  
  return <StructuredData type="article" data={data} />;
};

export const OrganizationStructuredData = () => (
  <StructuredData type="organization" />
);

// FAQ structured data
export const FAQStructuredData = ({ faqs }: { 
  faqs: Array<{ question: string; answer: string }> 
}) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }, null, 2)
    }}
  />
);

// Breadcrumb navigation structured data
export const BreadcrumbStructuredData = ({ items }: {
  items: Array<{ name: string; url: string }>
}) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": item.name,
          "item": item.url
        }))
      }, null, 2)
    }}
  />
);

export default StructuredData;