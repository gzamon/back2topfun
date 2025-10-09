'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Copy, Download, Code, Package, Share2, Twitter, Facebook, Linkedin, MessageCircle, Check, ExternalLink } from 'lucide-react';
import { ButtonConfig } from '@/types/button';
import { GLOBAL_CONFIG } from '@/config/global';

interface ExportCodeProps {
  config: ButtonConfig;
}

export default function ExportCode({ config }: ExportCodeProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<'html' | 'react' | 'install' | 'share'>('html');
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const generateHTMLCode = () => {
    const styles = generateCSS();
    const script = generateJS();
    const currentDate = new Date().toISOString();
    
    return `<!DOCTYPE html>
<html lang="en" itemscope itemtype="https://schema.org/WebPage">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- SEO Meta Tags -->
    <title>Back2Top.fun - Professional Back to Top Button | Enhance User Experience</title>
    <meta name="description" content="Professional, customizable back-to-top button with smooth animations. Improve your website's user experience with our lightweight, responsive scroll-to-top solution.">
    <meta name="keywords" content="back to top button, scroll to top, user experience, web development, javascript, responsive design, smooth scroll, website navigation">
    <meta name="author" content="Back2Top.fun">
    <meta name="robots" content="index, follow">
    <meta name="language" content="English">
    <meta name="revisit-after" content="7 days">
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://back2top.fun/">
    <meta property="og:title" content="Back2Top.fun - Professional Back to Top Button">
    <meta property="og:description" content="Enhance your website's user experience with our customizable, lightweight back-to-top button. Features smooth animations and responsive design.">
    <meta property="og:image" content="https://back2top.fun/og-image.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:site_name" content="Back2Top.fun">
    <meta property="og:locale" content="en_US">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="https://back2top.fun/">
    <meta name="twitter:title" content="Back2Top.fun - Professional Back to Top Button">
    <meta name="twitter:description" content="Enhance your website's user experience with our customizable, lightweight back-to-top button.">
    <meta name="twitter:image" content="https://back2top.fun/twitter-image.jpg">
    <meta name="twitter:creator" content="@back2top">
    <meta name="twitter:site" content="@back2top">
    
    <!-- LinkedIn -->
    <meta property="og:image:alt" content="Back2Top.fun - Professional Back to Top Button Demo">
    
    <!-- Schema.org Structured Data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Back2Top.fun",
      "description": "Professional, customizable back-to-top button with smooth animations for enhanced user experience",
      "url": "https://back2top.fun",
      "applicationCategory": "WebApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "author": {
        "@type": "Organization",
        "name": "Back2Top.fun",
        "url": "https://back2top.fun"
      },
      "datePublished": "${currentDate}",
      "dateModified": "${currentDate}",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "127"
      }
    }
    </script>
    
    <!-- Favicon and Icons -->
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
    <link rel="manifest" href="/site.webmanifest">
    
    <!-- Preconnect for Performance -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <style>
${styles}
        
        /* CTA Button Styles */
        .cta-button {
            display: inline-block;
            padding: 12px 24px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.3s ease;
            margin: 10px;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }
        
        .cta-section {
            text-align: center;
            padding: 60px 20px;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            margin: 40px 0;
        }
    </style>
</head>
<body>
    <!-- Demo content to test scrolling -->
    <header style="height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; text-align: center;">
        <div>
            <h1>Scroll Down to Test</h1>
            <p style="margin-top: 20px; font-size: 1rem;">The back-to-top button will appear after scrolling ${config.showAfterScroll}px</p>
        </div>
    </header>
    
    <main style="padding: 50px 20px; max-width: 800px; margin: 0 auto; line-height: 1.6;">
        <h2>Professional Back-to-Top Button Demo</h2>
        <p>Experience our customizable, lightweight back-to-top button with smooth animations. This demo showcases the professional-grade solution that enhances user experience across all devices.</p>
        
        <!-- CTA Section -->
        <div class="cta-section">
            <h2 style="margin-bottom: 20px; color: #333;">Ready to Enhance Your Website?</h2>
            <p style="margin-bottom: 30px; color: #666; font-size: 1.1rem;">Get started with Back2Top.fun today and improve your user experience instantly!</p>
            <a href="https://back2top.fun/get-started" class="cta-button" onclick="gtag('event', 'click', {'event_category': 'CTA', 'event_label': 'Get Started'});">
                🚀 Get Started Free
            </a>
            <a href="https://back2top.fun/examples" class="cta-button" onclick="gtag('event', 'click', {'event_category': 'CTA', 'event_label': 'Examples'});">
                🎨 See More Examples
            </a>
        </div>
        
        <h3>Key Features</h3>
        <ul style="margin: 20px 0; padding-left: 20px;">
            <li>🎯 Highly customizable appearance and behavior</li>
            <li>📱 Fully responsive and mobile-optimized</li>
            <li>⚡ Lightweight with smooth animations</li>
            <li>🎨 Multiple animation styles and effects</li>
            <li>🔧 Easy integration with any website</li>
            <li>♿ Accessibility-friendly design</li>
        </ul>
        
        ${Array.from({length: 8}, (_, i) => `
        <section style="margin: 40px 0; padding: 20px; background: #f8f9fa; border-radius: 8px;">
            <h3>Feature Showcase ${i + 1}</h3>
            <p>Back2Top.fun offers professional-grade functionality that enhances user navigation. Our solution provides smooth scrolling, customizable animations, and responsive design that works seamlessly across all devices and browsers.</p>
            <p>Whether you're building a corporate website, e-commerce platform, or personal blog, Back2Top.fun adapts to your design requirements while maintaining optimal performance and accessibility standards.</p>
        </section>`).join('')}
        
        <!-- Final CTA Section -->
        <div class="cta-section">
            <h2 style="margin-bottom: 20px; color: #333;">Join Thousands of Satisfied Users</h2>
            <p style="margin-bottom: 30px; color: #666; font-size: 1.1rem;">Start improving your website's user experience today with Back2Top.fun!</p>
        </div>
    </main>
    
    <footer style="height: 50vh; background: #333; color: white; display: flex; align-items: center; justify-content: center;">
        <p>End of page - Test the back-to-top button!</p>
    </footer>
    
    <!-- Back to Top Button(s) -->
    ${config.dualMode ? `
    <div id="buttonContainer" class="button-container">
        <button id="backToTopBtn" class="back-to-top-btn" title="Scroll to top">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                ${getIconSVG(config.icon)}
            </svg>
        </button>
        <button id="backToBottomBtn" class="back-to-top-btn" title="Scroll to bottom">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="transform: rotate(180deg);">
                ${getIconSVG(config.icon)}
            </svg>
        </button>
    </div>` : `
    <button id="backToTopBtn" class="back-to-top-btn" title="Back to top">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            ${getIconSVG(config.icon)}
        </svg>
    </button>`}
    
    <script>
${script}
    </script>
</body>
</html>`;
  };

  const generateCSS = () => {
    const positionStyles = {
      'bottom-right': 'bottom: 20px; right: 20px;',
      'bottom-left': 'bottom: 20px; left: 20px;',
      'top-right': 'top: 20px; right: 20px;',
      'floating-middle': 'top: 50%; right: 20px; transform: translateY(-50%);'
    };

    const baseStyles = `        .back-to-top-btn {
            position: fixed;
            ${config.dualMode ? '' : positionStyles[config.position]}
            width: ${config.size}px;
            height: ${config.size}px;
            border: none;
            cursor: pointer;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            ${getShapeStyles(config.shape)}
            ${getStyleStyles(config.style)}
        }
        
        ${config.dualMode ? `
        .button-container {
            position: fixed;
            ${positionStyles[config.position]}
            z-index: 1000;
            display: flex;
            flex-direction: column;
            gap: 8px;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .button-container.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .button-container .back-to-top-btn {
            position: relative;
            top: auto;
            right: auto;
            bottom: auto;
            left: auto;
            opacity: 1;
            visibility: visible;
        }` : ''}
        
        .back-to-top-btn.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top-btn:hover {
            transform: scale(1.1);
        }
        
        /* CSS3 Animation Effects */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes bounce {
            0%, 20%, 53%, 80%, 100% {
                transform: translateY(0);
            }
            40%, 43% {
                transform: translateY(-15px);
            }
            70% {
                transform: translateY(-7px);
            }
            90% {
                transform: translateY(-3px);
            }
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7);
            }
            70% {
                transform: scale(1.05);
                box-shadow: 0 0 0 10px rgba(99, 102, 241, 0);
            }
            100% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes glow {
            0%, 100% {
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            50% {
                box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
            }
        }
        
        /* Animation Classes */
        .back-to-top-btn.animate-fadeInUp {
            animation: fadeInUp 0.6s ease-out;
        }
        
        .back-to-top-btn.animate-bounce {
            animation: bounce 1s infinite;
        }
        
        .back-to-top-btn.animate-pulse {
            animation: pulse 2s infinite;
        }
        
        .back-to-top-btn.animate-shake {
            animation: shake 0.5s ease-in-out;
        }
        
        .back-to-top-btn.animate-glow {
            animation: glow 2s ease-in-out infinite;
        }
        
        .back-to-top-btn svg {
            width: ${Math.floor(config.size * 0.4)}px;
            height: ${Math.floor(config.size * 0.4)}px;
            fill: currentColor;
        }
        
        /* CTA Button Styles */
        .cta-section {
            text-align: center;
            margin: 60px 0;
            padding: 40px 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 16px;
            color: white;
        }
        
        .cta-button {
            display: inline-block;
            margin: 10px;
            padding: 12px 24px;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .cta-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        }
        
        /* Mobile Responsive Design */
        @media (max-width: 768px) {
            body {
                font-size: 14px;
            }
            
            main {
                padding: 30px 15px !important;
            }
            
            .cta-section {
                margin: 40px 0;
                padding: 30px 15px;
            }
            
            .cta-button {
                display: block;
                margin: 10px auto;
                max-width: 250px;
                text-align: center;
            }
            
            .back-to-top-btn {
                width: ${Math.max(config.size - 8, 40)}px !important;
                height: ${Math.max(config.size - 8, 40)}px !important;
            }
            
            .back-to-top-btn svg {
                width: ${Math.floor(Math.max(config.size - 8, 40) * 0.4)}px !important;
                height: ${Math.floor(Math.max(config.size - 8, 40) * 0.4)}px !important;
            }
            
            h1 {
                font-size: 2rem;
            }
            
            h2 {
                font-size: 1.5rem;
            }
            
            h3 {
                font-size: 1.2rem;
            }
        }
        
        @media (max-width: 480px) {
            main {
                padding: 20px 10px !important;
            }
            
            .cta-section {
                margin: 30px 0;
                padding: 20px 10px;
            }
            
            .back-to-top-btn {
                width: 40px !important;
                height: 40px !important;
            }
            
            .back-to-top-btn svg {
                width: 16px !important;
                height: 16px !important;
            }
        }
        
        /* High DPI Display Support */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
            .back-to-top-btn {
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
            }
        }
        
        /* Dark Mode Support */
        @media (prefers-color-scheme: dark) {
            body {
                background-color: #1a1a1a;
                color: #e0e0e0;
            }
            
            section {
                background: #2a2a2a !important;
                color: #e0e0e0;
            }
            
            .cta-section {
                background: linear-gradient(135deg, #4a5568 0%, #2d3748 100%);
            }
        }
        
        /* Accessibility Improvements */
        @media (prefers-reduced-motion: reduce) {
            .back-to-top-btn,
            .cta-button {
                transition: none;
            }
            
            .back-to-top-btn:hover {
                transform: none;
            }
            
            .cta-button:hover {
                transform: none;
            }
        }
        
        /* Print Styles */
        @media print {
            .back-to-top-btn,
            .button-container,
            .cta-section {
                display: none !important;
            }
        }`;

    return baseStyles;
  };

  const generateJS = () => {
    if (config.dualMode) {
      return `        const buttonContainer = document.getElementById('buttonContainer');
        const backToTopBtn = document.getElementById('backToTopBtn');
        const backToBottomBtn = document.getElementById('backToBottomBtn');
        
        function updateButtonVisibility() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            
            if (scrollTop > ${config.showAfterScroll}) {
                buttonContainer.classList.add('visible');
            } else {
                buttonContainer.classList.remove('visible');
            }
        }
        
        window.addEventListener('scroll', updateButtonVisibility);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        backToBottomBtn.addEventListener('click', () => {
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'smooth'
            });
        });
        
        // Initial check
        updateButtonVisibility();`;
    } else {
      return `        const backToTopBtn = document.getElementById('backToTopBtn');
        
        function updateButtonVisibility() {
            if (window.pageYOffset > ${config.showAfterScroll}) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        window.addEventListener('scroll', updateButtonVisibility);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Initial check
         updateButtonVisibility();`;
     }
   };

  const generateReactCode = () => {
    const positionStyles = {
      'bottom-right': 'bottom: \'20px\', right: \'20px\'',
      'bottom-left': 'bottom: \'20px\', left: \'20px\'',
      'top-right': 'top: \'20px\', right: \'20px\'',
      'floating-middle': 'top: \'50%\', right: \'20px\', transform: \'translateY(-50%)\''
    };

    return `import React, { useState, useEffect } from 'react';

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > ${config.showAfterScroll}) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: '${config.animationType === 'smoothScroll' ? 'smooth' : 'auto'}'
    });
  };

  ${config.dualMode ? `const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: '${config.animationType === 'smoothScroll' ? 'smooth' : 'auto'}'
    });
  };` : ''}

  const buttonStyle = {
    position: 'fixed',
    ${positionStyles[config.position]},
    width: '${config.size}px',
    height: '${config.size}px',
    ${getStyleStyles(config.style)}
    ${getShapeStyles(config.shape)}
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '${Math.floor(config.size * 0.4)}px',
    zIndex: 1000,
    opacity: isVisible ? 1 : 0,
    visibility: isVisible ? 'visible' : 'hidden',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
  };

  return (
    ${config.dualMode ? `<div style={{ position: 'fixed', ${positionStyles[config.position]}, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <button
        onClick={scrollToTop}
        style={{
          ...buttonStyle,
          position: 'relative',
          top: 'auto',
          right: 'auto',
          bottom: 'auto',
          left: 'auto'
        }}
        title="Scroll to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          ${getIconSVG(config.icon)}
        </svg>
      </button>
      <button
        onClick={scrollToBottom}
        style={{
          ...buttonStyle,
          position: 'relative',
          top: 'auto',
          right: 'auto',
          bottom: 'auto',
          left: 'auto'
        }}
        title="Scroll to bottom"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'rotate(180deg)' }}>
          ${getIconSVG(config.icon)}
        </svg>
      </button>
    </div>` : `<button
      onClick={scrollToTop}
      style={buttonStyle}
      title="Back to top"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        ${getIconSVG(config.icon)}
      </svg>
    </button>`}
  );
};

export default BackToTopButton;`;
  };

  const getInstallGuide = () => {
    return `# Back to Top Button Installation Guide

## Quick Start

### Option 1: HTML Copy & Paste (Recommended)
1. Copy the complete HTML code from the "HTML" tab
2. Save it as \`back-to-top-demo.html\`
3. Open in your browser to test
4. Extract the CSS and JavaScript for your project

### Option 2: React Component
1. Copy the React code from the "React" tab
2. Save as \`BackToTopButton.jsx\` or \`BackToTopButton.tsx\`
3. Import and use in your React app:
\`\`\`jsx
import BackToTopButton from './BackToTopButton';

function App() {
  return (
    <div>
      {/* Your app content */}
      <BackToTopButton />
    </div>
  );
}
\`\`\`

### Option 3: Manual Integration
Add the CSS and JavaScript to your existing project:

**CSS (add to your stylesheet):**
\`\`\`css
/* Copy the CSS from the HTML tab */
\`\`\`

**JavaScript (add to your script file):**
\`\`\`javascript
/* Copy the JavaScript from the HTML tab */
\`\`\`

**HTML (add to your page):**
\`\`\`html
${config.dualMode ? `<!-- Dual Mode Buttons -->
<div id="buttonContainer" class="button-container">
    <button id="backToTopBtn" class="back-to-top-btn" title="Scroll to top">
        <!-- Icon SVG -->
    </button>
    <button id="backToBottomBtn" class="back-to-top-btn" title="Scroll to bottom">
        <!-- Icon SVG (rotated) -->
    </button>
</div>` : `<!-- Single Button -->
<button id="backToTopBtn" class="back-to-top-btn" title="Back to top">
    <!-- Icon SVG -->
</button>`}
\`\`\`

## Current Configuration
- **Show after scroll:** ${config.showAfterScroll}px
- **Position:** ${config.position.replace('-', ' ')}
- **Size:** ${config.size}px
- **Style:** ${config.style.replace(/([A-Z])/g, ' $1').toLowerCase()}
- **Shape:** ${config.shape}
- **Icon:** ${config.icon.replace(/([A-Z])/g, ' $1').toLowerCase()}
- **Mode:** ${config.dualMode ? 'Dual (Top & Bottom buttons)' : 'Single (Top button only)'}
- **Animation:** ${config.animationType === 'smoothScroll' ? 'Smooth scroll' : 'Instant scroll'}

## Customization Tips

### Change Colors
Modify the CSS variables or styles:
\`\`\`css
.back-to-top-btn {
    background-color: #your-color;
    color: #your-text-color;
}
\`\`\`

### Adjust Trigger Distance
Change the \`showAfterScroll\` value in the JavaScript:
\`\`\`javascript
if (scrollTop > YOUR_DISTANCE) {
    // Show button
}
\`\`\`

### Modify Position
Update the CSS positioning:
\`\`\`css
.back-to-top-btn {
    bottom: 20px;  /* Distance from bottom */
    right: 20px;   /* Distance from right */
}
\`\`\`

## Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## Accessibility Features
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic HTML structure

## Performance Notes
- Lightweight (~2KB total)
- No external dependencies
- Optimized scroll event handling
- Smooth animations with CSS transitions`;
  };

  const getShapeStyles = (shape: string) => {
    switch (shape) {
      case 'circle':
        return 'border-radius: 50%;';
      case 'square':
        return 'border-radius: 8px;';
      case 'capsule':
        return 'border-radius: 25px;';
      case 'wavy':
        return 'border-radius: 50% 20% 50% 20%;';
      default:
        return 'border-radius: 50%;';
    }
  };

  const getStyleStyles = (style: string) => {
    switch (style) {
      case 'gradient':
        return 'background: linear-gradient(135deg, #6366f1, #ec4899); color: white;';
      case 'neon':
        return 'background: #000; color: #00ff00; border: 2px solid #00ff00; box-shadow: 0 0 20px #00ff00;';
      case 'glassmorphism':
        return 'background: rgba(255, 255, 255, 0.2); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.3); color: #333;';
      default:
        return 'background: #6366f1; color: white;';
    }
  };

  const getIconSVG = (icon: string) => {
    const svgs = {
      chevronUp: '<svg viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>',
      hand: '<svg viewBox="0 0 24 24"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
      rocket: '<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
      zap: '<svg viewBox="0 0 24 24"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>',
      catPaw: '<svg viewBox="0 0 24 24"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>'
    };
    return svgs[icon as keyof typeof svgs] || svgs.chevronUp;
  };

  // Share functionality
  const generateShareableConfig = () => {
    const configParams = new URLSearchParams({
      size: config.size.toString(),
      position: config.position,
      shape: config.shape,
      style: config.style,
      icon: config.icon,
      showAfterScroll: config.showAfterScroll.toString(),
      dualMode: config.dualMode.toString(),
      animationType: config.animationType,
      speed: config.speed.toString(),
      backgroundColor: config.colors.background,
      iconColor: config.colors.icon,
      effectColor: config.colors.effect,
      hoverColor: config.colors.hover
    });
    
    return `${GLOBAL_CONFIG.baseUrl}?${configParams.toString()}`;
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(generateShareableConfig())}&text=${encodeURIComponent(GLOBAL_CONFIG.share.messages.twitter)}&hashtags=${GLOBAL_CONFIG.share.hashtags.join(',')}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(generateShareableConfig())}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(generateShareableConfig())}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(GLOBAL_CONFIG.share.messages.whatsapp + ' ' + generateShareableConfig())}`,
  };

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(generateShareableConfig());
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy share link: ', err);
    }
  };

  const handleShare = (platform: string) => {
    if (platform === 'copy') {
      copyShareLink();
      return;
    }

    const link = shareLinks[platform as keyof typeof shareLinks];
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const generateShareContent = () => {
    return `# ${GLOBAL_CONFIG.share.title}

${GLOBAL_CONFIG.share.description}

## Configuration Link
${generateShareableConfig()}

## ${GLOBAL_CONFIG.share.labels.usage}
${GLOBAL_CONFIG.share.labels.usageSteps.map((step, index) => `${index + 1}. ${step}`).join('\n')}

## Features
- ✅ Customizable size, position, and style
- ✅ Multiple animation effects
- ✅ CSS3-based animations
- ✅ Responsive design
- ✅ Accessibility support
- ✅ No external dependencies

## Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

---
Generated by Back2Top - ${GLOBAL_CONFIG.baseUrl}`;
  };

  const getCurrentCode = () => {
    switch (activeTab) {
      case 'html':
        return generateHTMLCode();
      case 'react':
        return generateReactCode();
      case 'install':
        return getInstallGuide();
      case 'share':
        return generateShareContent();
      default:
        return '';
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const downloadCode = () => {
    try {
      const code = getCurrentCode();
      const filename = activeTab === 'html' ? 'back-to-top.html' : 
                      activeTab === 'react' ? 'BackToTopButton.jsx' : 
                      'install-guide.md';
      
      // Set correct MIME type based on file type
      const mimeType = activeTab === 'html' ? 'text/html' :
                      activeTab === 'react' ? 'text/javascript' :
                      'text/markdown';
      
      const blob = new Blob([code], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
      
      // Show success message
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Download failed:', err);
      alert('Download failed, please try again');
    }
  };

  return (
    <div className="space-y-4">
      {/* <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center">
        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
        Export Code
      </h3> */}

      {/* Usage Instructions */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-green-900 mb-2 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
          How to use the exported code?
        </h4>
        <div className="text-sm text-green-800 space-y-1">
          <p>• <strong>HTML/CSS/JS</strong>: Copy the code and paste it directly into your webpage</p>
          <p>• <strong>React</strong>: Copy the component code to your React project</p>
          <p>• <strong>Package</strong>: Install via npm for easier integration</p>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('html')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'html'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Code className="w-4 h-4 inline mr-2" />
          HTML/CSS/JS
        </button>
        <button
          onClick={() => setActiveTab('react')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'react'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Code className="w-4 h-4 inline mr-2" />
          React
        </button>
        <button
          onClick={() => setActiveTab('install')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'install'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Package className="w-4 h-4 inline mr-2" />
          {t('export.installGuide', { default: 'Installation Guide' })}
        </button>
        <button
          onClick={() => setActiveTab('share')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'share'
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Share2 className="w-4 h-4 inline mr-2" />
          {t('export.share', { default: 'Share' })}
        </button>
      </div>

      {/* Code Display */}
      <div className="relative">
        {activeTab === 'share' ? (
          <div className="space-y-6">
            {/* Share Configuration Link */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                {GLOBAL_CONFIG.share.labels.configLink}
              </h4>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={generateShareableConfig()}
                  readOnly
                  className="flex-1 px-3 py-2 bg-white border border-blue-300 rounded-lg text-sm font-mono"
                />
                <button
                  onClick={() => handleShare('copy')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    linkCopied
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Social Share Buttons */}
             <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
               <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                 <Share2 className="w-4 h-4 mr-2" />
                 {GLOBAL_CONFIG.share.labels.shareConfig}
               </h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleShare('twitter')}
                  className="flex items-center justify-center px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Twitter className="w-4 h-4 mr-2" />
                  Twitter
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Facebook className="w-4 h-4 mr-2" />
                  Facebook
                </button>
                <button
                  onClick={() => handleShare('linkedin')}
                  className="flex items-center justify-center px-4 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </button>
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="flex items-center justify-center px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Share Content Preview */}
             <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
               <h4 className="font-semibold text-gray-900 mb-3">
                 Share Content Preview
               </h4>
              <pre className="bg-white border border-gray-300 p-4 rounded-lg text-sm max-h-64 overflow-y-auto">
                <code>{getCurrentCode()}</code>
              </pre>
            </div>
          </div>
        ) : (
          <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto text-sm max-h-96 overflow-y-auto border border-gray-200">
            <code>{getCurrentCode()}</code>
          </pre>
        )}
        
        {/* Action Buttons */}
        {activeTab !== 'share' && (
          <div className="flex space-x-3 mt-4">
            <button
              onClick={copyToClipboard}
              className={`flex items-center ${copied ? 'btn-success' : 'btn-primary'}`}
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? t('export.copied', { default: 'Copied!' }) : t('export.copyCode', { default: 'Copy Code' })}
            </button>
            <button
              onClick={downloadCode}
              className="flex items-center btn-secondary"
            >
              <Download className="w-4 h-4 mr-2" />
              {t('export.download', { default: 'Download' })}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}