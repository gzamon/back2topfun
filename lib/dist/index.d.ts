import React$1 from 'react';

type AnimationType = 'smooth' | 'bounce' | 'elastic' | 'spring' | 'fade';
type ButtonStyle = 'solid' | 'outline' | 'gradient' | 'neon' | 'glassmorphism';
type ButtonShape = 'circle' | 'square' | 'rounded' | 'capsule';
type Position = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'bottom-center' | 'top-center';
interface Back2TopConfig {
    animationType: AnimationType;
    animationSpeed: number;
    buttonStyle: ButtonStyle;
    buttonShape: ButtonShape;
    buttonSize: number;
    position: Position;
    showAfterScroll: number;
    colors: {
        background: string;
        icon: string;
        hover: string;
    };
    showScrollProgress: boolean;
    enableKeyboardShortcut: boolean;
    smoothScrollDuration: number;
    enableParticles: boolean;
    enableSoundEffects: boolean;
    enableHapticFeedback: boolean;
}
interface Back2TopProps {
    config?: Partial<Back2TopConfig>;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
    onShow?: () => void;
    onHide?: () => void;
}

declare const Back2Top: React$1.FC<Back2TopProps>;

declare const defaultConfig: Back2TopConfig;

export { Back2Top, defaultConfig };
export type { AnimationType, ButtonShape, ButtonStyle, Position, Back2TopConfig, Back2TopProps };
