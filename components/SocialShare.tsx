"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Twitter, Facebook, Linkedin, MessageCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { GLOBAL_CONFIG } from '@/config/global';

interface SocialShareProps {
  url?: string;
  title?: string;
  description?: string;
  hashtags?: string[];
  className?: string;
}

const SocialShare: React.FC<SocialShareProps> = ({
  url = typeof window !== 'undefined' ? `${GLOBAL_CONFIG.baseUrl}${window.location.pathname}` : GLOBAL_CONFIG.baseUrl,
  title = GLOBAL_CONFIG.share.title,
  hashtags = GLOBAL_CONFIG.share.hashtags,
  className = ''
}) => {
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&hashtags=${hashtags.join(',')}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle} ${encodedUrl}`,
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleShare = (platform: string) => {
    if (platform === 'copy') {
      copyToClipboard();
      return;
    }

    const link = shareLinks[platform as keyof typeof shareLinks];
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const shareButtons = [
    {
      id: 'twitter',
      icon: Twitter,
      label: 'Twitter',
      color: 'hover:bg-blue-500',
      textColor: 'hover:text-white'
    },
    {
      id: 'facebook',
      icon: Facebook,
      label: 'Facebook',
      color: 'hover:bg-blue-600',
      textColor: 'hover:text-white'
    },
    {
      id: 'linkedin',
      icon: Linkedin,
      label: 'LinkedIn',
      color: 'hover:bg-blue-700',
      textColor: 'hover:text-white'
    },
    {
      id: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      color: 'hover:bg-green-500',
      textColor: 'hover:text-white'
    },
    {
      id: 'copy',
      icon: copied ? Check : Copy,
      label: copied ? GLOBAL_CONFIG.share.labels.copied : GLOBAL_CONFIG.share.labels.copyLink,
      color: copied ? 'bg-green-500 text-white' : 'hover:bg-gray-500',
      textColor: copied ? 'text-white' : 'hover:text-white'
    }
  ];

  return (
    <div className={`relative ${className}`}>
      {/* Main Share Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Share2 size={18} />
        <span className="font-medium">{GLOBAL_CONFIG.share.labels.share}</span>
      </motion.button>

      {/* Share Options */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ 
          opacity: isOpen ? 1 : 0, 
          scale: isOpen ? 1 : 0.8,
          y: isOpen ? 0 : 10
        }}
        transition={{ duration: 0.2 }}
        className={`absolute top-full mt-2 right-0 bg-white rounded-xl shadow-2xl border border-gray-200 p-2 min-w-[200px] z-50 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="space-y-1">
          {shareButtons.map((button) => {
            const IconComponent = button.icon;
            return (
              <motion.button
                key={button.id}
                onClick={() => handleShare(button.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${button.color} ${button.textColor} text-gray-700`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <IconComponent size={18} />
                <span className="font-medium">{button.label}</span>
              </motion.button>
            );
          })}
        </div>
        
        {/* Share Stats */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-500 text-center">
            {GLOBAL_CONFIG.share.messages.helpSpread}
          </div>
        </div>
      </motion.div>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default SocialShare;