import { Back2TopConfig } from './types';

export const defaultConfig: Back2TopConfig = {
  // Animation configuration
  animationType: 'smooth',
  animationSpeed: 500,
  
  // Button styles
  buttonStyle: 'gradient',
  buttonShape: 'circle',
  buttonSize: 56,
  
  // Position configuration
  position: 'bottom-right',
  showAfterScroll: 100,
  
  // Color configuration
  colors: {
    background: '#a855f7', // purple-500
    icon: '#ffffff',
    hover: '#9333ea', // purple-600
  },
  
  // Feature configuration
  showScrollProgress: true,
  enableKeyboardShortcut: true,
  smoothScrollDuration: 800,
  
  // Effects configuration
  enableParticles: false,
  enableSoundEffects: false,
  enableHapticFeedback: false,
};