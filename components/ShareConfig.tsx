"use client"

import { useState, useEffect, useCallback } from 'react';
import { ButtonConfig } from '@/types/button';
import { Copy, Link, CheckCircle, AlertCircle } from 'lucide-react';
import { GLOBAL_CONFIG } from '@/config/global';

interface ShareConfigProps {
  config: ButtonConfig;
}

export function ShareConfig({ config }: ShareConfigProps) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const generateShareUrl = useCallback(() => {
    if (typeof window === 'undefined') return '';
    
    try {
      // Validate config before encoding
      if (!config || typeof config !== 'object') {
        setUrlError('Invalid configuration data');
        return '';
      }
      
      // Generate URL with all configuration parameters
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
      
      const baseUrl = GLOBAL_CONFIG.baseUrl;
      const currentPath = window.location.pathname;
      const url = `${baseUrl}${currentPath}?${configParams.toString()}`;
      
      setShareUrl(url);
      setUrlError('');
      return url;
    } catch (error) {
      console.error('Failed to generate share URL:', error);
      setUrlError('Failed to generate share URL');
      return '';
    }
  }, [config]);

  // Auto-generate URL when component mounts or config changes
  useEffect(() => {
    generateShareUrl();
  }, [generateShareUrl]);

  const copyShareUrl = async () => {
    if (!shareUrl) {
      const url = generateShareUrl();
      if (!url) return;
    }
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
      setUrlError('Failed to copy URL to clipboard');
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center">
        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
        {GLOBAL_CONFIG.share.labels.shareConfig}
      </h3>

      {/* Feature description */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200 p-4 mb-6">
        <div className="flex items-center mb-2">
          <Link className="w-5 h-5 text-emerald-600 mr-2" />
          <h4 className="text-lg font-semibold text-emerald-800">{GLOBAL_CONFIG.share.labels.onlineReference}</h4>
        </div>
        <p className="text-emerald-700 text-sm leading-relaxed">
          {GLOBAL_CONFIG.share.description}
        </p>
      </div>

      <div className="space-y-4">
        {/* Share URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {GLOBAL_CONFIG.share.labels.configLink}
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={shareUrl}
              readOnly
              className={`flex-1 px-3 py-2 border rounded-lg bg-gray-50 text-sm ${
                urlError ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
              placeholder="URL will be generated automatically"
            />
            <button
              onClick={copyShareUrl}
              disabled={!shareUrl || !!urlError || copied}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                copied
                  ? 'btn-success'
                  : !shareUrl || urlError
                    ? 'btn-disabled'
                    : 'btn-primary'
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {GLOBAL_CONFIG.share.labels.copied}
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  {GLOBAL_CONFIG.share.labels.copyLink}
                </>
              )}
            </button>
          </div>
          
          {/* Error Message */}
          {urlError && (
            <div className="mt-2 flex items-center text-red-600 text-sm">
              <AlertCircle className="w-4 h-4 mr-2" />
              {urlError}
            </div>
          )}
          
          {/* URL Info */}
          {shareUrl && !urlError && (
            <div className="mt-2 text-xs text-gray-500">
              URL length: {shareUrl.length} characters
            </div>
          )}
        </div>

        {/* Usage instructions */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2">💡 {GLOBAL_CONFIG.share.labels.usage}</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            {GLOBAL_CONFIG.share.labels.usageSteps.map((step, index) => (
              <li key={index}>• {step}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ShareConfig;