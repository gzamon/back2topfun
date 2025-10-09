// Global configuration for the application
export const GLOBAL_CONFIG = {
  // Domain configuration
  domain: 'back2top.fun',
  baseUrl: 'https://back2top.fun',
  
  // Share content configuration (English only)
  share: {
    title: 'Back2Top - Beautiful Scroll-to-Top Component',
    description: 'Create stunning, customizable scroll-to-top buttons with CSS3 animations, multiple themes, and responsive design. Perfect for any website!',
    hashtags: ['ScrollToTop', 'CSS3', 'Animation', 'WebDevelopment', 'UI'],
    
    // Social media share messages
    messages: {
      twitter: 'Check out this amazing scroll-to-top component with CSS3 animations! 🚀 #ScrollToTop #CSS3 #WebDev',
      facebook: 'Beautiful and customizable scroll-to-top buttons with pure CSS3 animations - no dependencies required!',
      linkedin: 'Professional scroll-to-top component with smooth CSS3 animations and responsive design',
      whatsapp: 'Found this cool scroll-to-top component with amazing CSS3 effects!',
      copy: 'Link copied to clipboard!',
      share: 'Share this configuration',
      helpSpread: 'Help spread the word! 🚀'
    },
    
    // UI labels
    labels: {
      share: 'Share',
      copyLink: 'Copy Link',
      copied: 'Copied!',
      shareConfig: 'Share Configuration',
      onlineReference: 'Online Reference',
      configLink: 'Configuration Link',
      usage: 'How to Use',
      usageSteps: [
        'Copy the configuration link above and share it with others',
        'Others can open the link to automatically load your button configuration',
        'Configuration is saved in the URL parameters, no server storage needed',
        'All CSS3 animations and styles are included in the exported code'
      ]
    }
  },
  
  // App metadata
  metadata: {
    title: 'Back2Top.fun',
    tagline: 'Beautiful scroll-to-top buttons',
    description: 'Create beautiful, customizable scroll-to-top buttons with smooth animations and modern design. Perfect for any website!',
    badge: 'Modern scroll-to-top button generator'
  }
} as const;

export type GlobalConfig = typeof GLOBAL_CONFIG;