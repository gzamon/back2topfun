"use client"

import { useTranslations } from 'next-intl';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ControlsPanel } from '@/components/ControlsPanel';
import { PreviewBackToTop } from '@/components/PreviewBackToTop';
import { WebsiteStructuredData, SoftwareStructuredData } from '@/components/StructuredData';


import ExportCode from '@/components/ExportCode';
// import QuickActions from '@/components/QuickActions';
import FloatingShareButton from '@/components/FloatingShareButton';
import FloatingBackToTopButton from '@/components/FloatingBackToTopButton';
import { ButtonConfig, ButtonPosition, ButtonShape, ButtonStyle, ButtonIcon, AnimationType } from '@/types/button';

const DEFAULT_CONFIG: ButtonConfig = {
  animationType: 'fireworksClick',
  shape: 'circle',
  icon: 'sparkles',
  style: 'gradient',
  position: 'bottom-right',
  size: 56,
  speed: 500,
  showAfterScroll: 100,
  dualMode: false,
  effectCombo: [],
  colors: {
    background: '#8b5cf6',
    icon: '#ffffff',
    effect: '#ec4899',
    hover: '#7c3aed'
  }
};

export default function Home() {
  const t = useTranslations()
  const [config, setConfig] = useState<ButtonConfig>(DEFAULT_CONFIG)
  const [mounted, setMounted] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const scrollToPreview = () => {
    if (previewRef.current) {
      previewRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
  }


  
  // Ensure client-only rendering to avoid hydration text mismatches in prod
  useEffect(() => {
    setMounted(true)
  }, [])

  // Load config from URL parameters
  useEffect(() => {
    // Only run on client side to avoid hydration mismatch
    if (typeof window === 'undefined') return;
    
    const urlParams = new URLSearchParams(window.location.search);
    
    // First try to load from base64 encoded config parameter (legacy support)
    const configParam = urlParams.get('config');
    let newConfig = { ...DEFAULT_CONFIG };
    
    if (configParam) {
      try {
        const decodedConfig = JSON.parse(atob(configParam));
        // Validate the config has required properties
        if (decodedConfig && typeof decodedConfig === 'object') {
          newConfig = { ...DEFAULT_CONFIG, ...decodedConfig };
        }
      } catch (error) {
        console.error('Failed to load config from URL:', error);
      }
    }
    
    // Then load individual parameters (these take priority over config param)
    const paramMapping: Record<string, (value: string) => string | number | boolean> = {
      size: (value) => parseInt(value) || DEFAULT_CONFIG.size,
      position: (value) => value || DEFAULT_CONFIG.position,
      shape: (value) => value || DEFAULT_CONFIG.shape,
      style: (value) => value || DEFAULT_CONFIG.style,
      icon: (value) => value || DEFAULT_CONFIG.icon,
      showAfterScroll: (value) => parseInt(value) || DEFAULT_CONFIG.showAfterScroll,
      dualMode: (value) => value === 'true',
      animationType: (value) => value || DEFAULT_CONFIG.animationType,
      speed: (value) => parseInt(value) || DEFAULT_CONFIG.speed,
      backgroundColor: (value) => value,
      iconColor: (value) => value,
      effectColor: (value) => value,
      hoverColor: (value) => value,
    };
    
    // Apply individual parameters
    Object.entries(paramMapping).forEach(([param, parser]) => {
      const value = urlParams.get(param);
      if (value !== null) {
        if (param.includes('Color')) {
          // Handle color parameters
          const colorKey = param.replace('Color', '').toLowerCase();
          if (colorKey === 'background') {
            newConfig.colors.background = parser(value) as string;
          } else if (colorKey === 'icon') {
            newConfig.colors.icon = parser(value) as string;
          } else if (colorKey === 'effect') {
            newConfig.colors.effect = parser(value) as string;
          } else if (colorKey === 'hover') {
            newConfig.colors.hover = parser(value) as string;
          }
        } else {
          // Handle non-color parameters
          const parsedValue = parser(value);
          if (param === 'size') {
            newConfig.size = parsedValue as number;
          } else if (param === 'showAfterScroll') {
            newConfig.showAfterScroll = parsedValue as number;
          } else if (param === 'speed') {
            newConfig.speed = parsedValue as number;
          } else if (param === 'dualMode') {
            newConfig.dualMode = parsedValue as boolean;
          } else if (param === 'position') {
            newConfig.position = parsedValue as ButtonPosition;
          } else if (param === 'shape') {
            newConfig.shape = parsedValue as ButtonShape;
          } else if (param === 'style') {
            newConfig.style = parsedValue as ButtonStyle;
          } else if (param === 'icon') {
            newConfig.icon = parsedValue as ButtonIcon;
          } else if (param === 'animationType') {
            newConfig.animationType = parsedValue as AnimationType;
          }
        }
      }
    });
    
    setConfig(newConfig);

    // Add keyboard shortcut for closing mobile sidebar
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const sidebar = document.getElementById('mobile-sidebar');
        if (sidebar && !sidebar.classList.contains('-translate-x-full')) {
          sidebar.classList.add('-translate-x-full');
          sidebar.classList.remove('translate-x-0');
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync config changes to URL
  useEffect(() => {
    // Only run on client side and skip initial load
    if (typeof window === 'undefined') return;
    
    // Create URL parameters from current config
    const urlParams = new URLSearchParams();
    
    // Add individual parameters
    if (config.size !== DEFAULT_CONFIG.size) {
      urlParams.set('size', config.size.toString());
    }
    if (config.position !== DEFAULT_CONFIG.position) {
      urlParams.set('position', config.position);
    }
    if (config.shape !== DEFAULT_CONFIG.shape) {
      urlParams.set('shape', config.shape);
    }
    if (config.style !== DEFAULT_CONFIG.style) {
      urlParams.set('style', config.style);
    }
    if (config.icon !== DEFAULT_CONFIG.icon) {
      urlParams.set('icon', config.icon);
    }
    if (config.showAfterScroll !== DEFAULT_CONFIG.showAfterScroll) {
      urlParams.set('showAfterScroll', config.showAfterScroll.toString());
    }
    if (config.dualMode !== DEFAULT_CONFIG.dualMode) {
      urlParams.set('dualMode', config.dualMode.toString());
    }
    if (config.animationType !== DEFAULT_CONFIG.animationType) {
      urlParams.set('animationType', config.animationType);
    }
    if (config.speed !== DEFAULT_CONFIG.speed) {
      urlParams.set('speed', config.speed.toString());
    }
    
    // Add color parameters if they differ from defaults
    if (config.colors.background !== DEFAULT_CONFIG.colors.background) {
      urlParams.set('backgroundColor', config.colors.background);
    }
    if (config.colors.icon !== DEFAULT_CONFIG.colors.icon) {
      urlParams.set('iconColor', config.colors.icon);
    }
    if (config.colors.effect !== DEFAULT_CONFIG.colors.effect) {
      urlParams.set('effectColor', config.colors.effect);
    }
    if (config.colors.hover !== DEFAULT_CONFIG.colors.hover) {
      urlParams.set('hoverColor', config.colors.hover);
    }
    
    // Update URL without page reload
    const newUrl = urlParams.toString() ? `${window.location.pathname}?${urlParams.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  }, [config]);

  // After mounting gate, render a minimal shell until client is ready
  if (!mounted) {
    return <div className="min-h-screen bg-white" suppressHydrationWarning />
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  {t("app.title")}
                </h1>
              </div>
            </div>
            
            {/* Right side functionality */}
            <div className="flex items-center">
              {/* GitHub Link */}
              <a 
                href="https://github.com/gzamon/back2topfun" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hidden sm:flex items-center justify-center w-10 h-10 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
                aria-label="GitHub"
              > 
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github h-5 w-5 sm:h-6 sm:w-6 transition-colors duration-300 text-neutral-800 hover:text-neutral-600 dark:text-neutral-200 dark:hover:text-neutral-400" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </a>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => {
                  const sidebar = document.getElementById('mobile-sidebar');
                  if (sidebar) {
                    sidebar.classList.toggle('-translate-x-full');
                    sidebar.classList.toggle('translate-x-0');
                  }
                }}
                className="sm:hidden flex items-center justify-center w-10 h-10 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative bg-white">
        <div className="absolute inset-0 custom-grid-background"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black text-white text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              {t("app.badge")}
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent sm:text-6xl mb-6">
              {t("app.tagline")}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
              {t("app.description")}
            </p>
            

            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">23+</div>
                <div className="text-sm text-gray-600 font-medium">{t("app.stats1")}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">100%</div>
                <div className="text-sm text-gray-600 font-medium">{t("app.stats2")}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">CSS</div>
                <div className="text-sm text-gray-600 font-medium">{t("app.stats3")}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={scrollToPreview}
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  {t("app.scrollToPreview") || "Live Preview"}
                  <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                <a
                  href="https://github.com/gzamon/back2topfun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                  </svg>
                  Contribute Here
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-24 bg-white">
        <div className="absolute inset-0"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
              {t("app.howToUse")}
            </h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {t("app.howToUseDesc")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8 bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">{t("app.features.animations")}</h4>
                <p className="text-gray-600 text-center leading-relaxed flex-grow">{t("app.step1Desc")}</p>
              </div>
            </div>
            <div className="group relative h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8 bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">{t("app.features.customizable")}</h4>
                <p className="text-gray-600 text-center leading-relaxed flex-grow">{t("app.step2Desc")}</p>
              </div>
            </div>
            <div className="group relative h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8 bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">{t("app.features.export")}</h4>
                <p className="text-gray-600 text-center leading-relaxed flex-grow">{t("app.step3Desc")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Left-Right Layout */}
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sidebar - Controls Panel */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 transition-all duration-300">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                      {t("app.controlPanel")}
                    </h2>
                  </div>
                  <ControlsPanel config={config} onConfigChange={setConfig} />
                </div>
              </div>
            </div>

            {/* Right Content Area */}
            <div className="lg:col-span-8 space-y-8">
              {/* Preview Section - Full Width with Live Effect */}
              <div ref={previewRef} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    {t("app.preview")}
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100 min-h-[500px] relative">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{t("app.livePreview")}</h3>
                    <p className="text-gray-600">{t("app.scrollToSeeEffect")}</p>
                  </div>
                  
                  {/* Live Preview with Dynamic Button */}
                  <PreviewBackToTop config={config} />
                </div>
              </div>

              {/* Export Code Section - Full Width */}
              <div className="w-full" id="export-section">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                      {t("app.exportCode")}
                    </h2>
                  </div>
                  <ExportCode config={config} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



        {/* Mobile Sidebar Toggle */}
        {/* <div className="lg:hidden fixed top-20 right-4 z-50">
          <button 
            onClick={() => {
              const sidebar = document.getElementById('mobile-sidebar');
              if (sidebar) {
                sidebar.classList.toggle('translate-x-0');
                sidebar.classList.toggle('-translate-x-full');
              }
            }}
            className="bg-white/95 backdrop-blur-lg border border-gray-200 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label={t("controls.openPanel")}
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
          </button>
        </div> */}

        {/* Mobile Sidebar Overlay */}
        <div id="mobile-sidebar" className="lg:hidden fixed inset-0 z-40 -translate-x-full sidebar-transition">
          <div className="absolute inset-0 bg-black bg-opacity-20 mobile-sidebar-overlay" onClick={() => {
            const sidebar = document.getElementById('mobile-sidebar');
            if (sidebar) {
              sidebar.classList.add('-translate-x-full');
              sidebar.classList.remove('translate-x-0');
            }
          }}></div>
          <div className="relative flex flex-col w-80 max-w-[85vw] h-full bg-white shadow-xl mobile-sidebar-panel">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900">{t("controls.title")}</h3>
              <button 
                onClick={() => {
                  const sidebar = document.getElementById('mobile-sidebar');
                  if (sidebar) {
                    sidebar.classList.add('-translate-x-full');
                    sidebar.classList.remove('translate-x-0');
                  }
                }}
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full p-1 transition-all duration-200"
              aria-label={t("controls.closePanel")}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
        <div id="page-scroll" className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* <QuickActions onConfigChange={(newConfig) => setConfig(prev => ({ ...prev, ...newConfig }))} /> */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center mb-4">
                  <svg className="w-4 h-4 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium text-gray-900">{t("controls.parameters")}</span>
                </div>
                <ControlsPanel config={config} onConfigChange={setConfig} />
              </div>
            </div>
          </div>
        </div>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
          <h3 className="text-xl font-bold mb-4">{t("app.title")}</h3>
          <p className="text-gray-400 mb-8">{t("app.description")}</p>
            <div className="flex justify-center space-x-6 mb-4">
               © 2025 BackToTopFun. All rights reserved.
            </div>
            <div className="flex justify-center space-x-6">
              <a href="https://www.producthunt.com/products/back2top-fun?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-back2top&#0045;fun" target="_blank">
                  <Image 
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1024578&theme=light&t=1759981490716" 
                    alt="Back2Top fun - Smooth Back to Top Buttons for Modern Sites | Product Hunt" 
                    width={250} 
                    height={54}
                    style={{width: '250px', height: '54px'}}
                  />
                </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <FloatingBackToTopButton />
      
      {/* Floating Share Button */}
      <FloatingShareButton config={config} />
      
      {/* Structured Data */}
      <WebsiteStructuredData />
      <SoftwareStructuredData />
    </div>
  )
}