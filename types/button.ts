export type AnimationType = 
  | 'smoothScroll' 
  | 'bounce' 
  | 'elasticSpring' 
  | 'fadeInOut' 
  | 'rotateIcon' 
  | 'morphShape' 
  | 'progressRing'
  | 'rocketLaunch'
  | 'rocketBoost'
  | 'rocketTrail'
  | 'pulseWave'
  | 'fireworksClick'
  | 'fireworksBurst'
  | 'starShower'
  | 'sparkleRain'
  | 'flipCard'
  | 'parallaxScroll'
  | 'magneticHover'
  | 'glitchEffect'
  | 'neonGlow'
  | 'particleTrail'
  | 'liquidMorph'
  | 'hologram'
  | 'quantumTeleport'
  | 'cosmicBlast'
  | 'meteorShower'
  | 'galaxySwirl'
  | 'supernovaExplosion'
  | 'warpSpeed'
  | 'typewriter'
  | 'vortexSpin'
  | 'rainbowShift';

export type ButtonShape = 'circle' | 'square' | 'capsule' | 'wavy';

export type ButtonIcon = 'chevronUp' | 'hand' | 'rocket' | 'zap' | 'catPaw' | 'star' | 'heart' | 'diamond' | 'crown' | 'lightning' | 'fire' | 'magic' | 'sparkles' | 'moon' | 'sun';

export type ButtonStyle = 'gradient' | 'neon' | 'glassmorphism';

export type ButtonPosition = 'bottom-right' | 'top-right' | 'bottom-left' | 'floating-middle';

export interface ButtonConfig {
  animationType: AnimationType;
  shape: ButtonShape;
  icon: ButtonIcon;
  style: ButtonStyle;
  position: ButtonPosition;
  size: number;
  speed: number;
  showAfterScroll: number;
  dualMode: boolean;
  effectCombo: AnimationType[];
  colors: {
    background: string;
    icon: string;
    effect: string;
    hover: string;
  };
}