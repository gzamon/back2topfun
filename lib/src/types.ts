export type AnimationType = 
  | 'smooth' 
  | 'bounce' 
  | 'elastic' 
  | 'spring' 
  | 'fade';

export type ButtonStyle = 
  | 'solid' 
  | 'outline' 
  | 'gradient' 
  | 'neon' 
  | 'glassmorphism';

export type ButtonShape = 
  | 'circle' 
  | 'square' 
  | 'rounded' 
  | 'capsule';

export type Position = 
  | 'bottom-right' 
  | 'bottom-left' 
  | 'top-right' 
  | 'top-left' 
  | 'bottom-center' 
  | 'top-center';

export interface Back2TopConfig {
  // Animation configuration
  animationType: AnimationType;
  animationSpeed: number;
  
  // Button styles
  buttonStyle: ButtonStyle;
  buttonShape: ButtonShape;
  buttonSize: number;
  
  // Position configuration
  position: Position;
  showAfterScroll: number;
  
  // Color configuration
  colors: {
    background: string;
    icon: string;
    hover: string;
  };
  
  // Feature configuration
  showScrollProgress: boolean;
  enableKeyboardShortcut: boolean;
  smoothScrollDuration: number;
  
  // Effects configuration
  enableParticles: boolean;
  enableSoundEffects: boolean;
  enableHapticFeedback: boolean;
}

export interface Back2TopProps {
  config?: Partial<Back2TopConfig>;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  onShow?: () => void;
  onHide?: () => void;
}