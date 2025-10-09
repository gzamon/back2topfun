'use client';

import { ButtonConfig } from '@/types/button';
import { Sparkles, Zap, Heart, Star } from 'lucide-react';

interface QuickActionsProps {
  onConfigChange: (config: Partial<ButtonConfig>) => void;
}

export default function QuickActions({ onConfigChange }: QuickActionsProps) {
  const presets = [
    {
      name: 'Smooth Scroll',
      icon: <Sparkles className="w-4 h-4" />,
      config: {
        animationType: 'smoothScroll' as const,
        shape: 'circle' as const,
        icon: 'chevronUp' as const,
        style: 'gradient' as const,
        position: 'bottom-right' as const,
        size: 60,
        speed: 1000
      }
    },
    {
      name: 'Bounce Effect',
      icon: <Zap className="w-4 h-4" />,
      config: {
        animationType: 'bounce' as const,
        shape: 'square' as const,
        icon: 'rocket' as const,
        style: 'neon' as const,
        position: 'bottom-right' as const,
        size: 70,
        speed: 800
      }
    },
    {
      name: 'Elastic Animation',
      icon: <Heart className="w-4 h-4" />,
      config: {
        animationType: 'elasticSpring' as const,
        shape: 'capsule' as const,
        icon: 'hand' as const,
        style: 'glassmorphism' as const,
        position: 'bottom-left' as const,
        size: 65,
        speed: 1200
      }
    },
    {
      name: 'Rocket Launch',
      icon: <Star className="w-4 h-4" />,
      config: {
        animationType: 'rocketLaunch' as const,
        shape: 'circle' as const,
        icon: 'rocket' as const,
        style: 'gradient' as const,
        position: 'bottom-right' as const,
        size: 55,
        speed: 600
      }
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
        Quick Experience
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        Click the preset styles below to instantly experience different button effects
      </p>
      
      <div className="grid grid-cols-2 gap-3">
        {presets.map((preset, index) => (
          <button
            key={index}
            onClick={() => onConfigChange(preset.config)}
            className="flex items-center justify-center p-4 btn-outline hover:btn-primary-hover transition-all duration-200 group"
          >
            <div className="flex flex-col items-center space-y-2">
              <div className="text-purple-600 group-hover:text-purple-700 transition-colors">
                {preset.icon}
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-700 transition-colors">
                {preset.name}
              </span>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-blue-800">
          💡 Tip: After clicking a preset, the preview area on the right will immediately show the effect. You can also further customize in the left panel
        </p>
      </div>
    </div>
  );
}