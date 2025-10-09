import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Back2TopProps, Back2TopConfig } from './types';
import { defaultConfig } from './config';

const Back2Top: React.FC<Back2TopProps> = ({
  config: userConfig = {},
  className = '',
  style = {},
  onClick,
  onShow,
  onHide,
}) => {
  const config: Back2TopConfig = { ...defaultConfig, ...userConfig };
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      const shouldShow = currentScrollY > config.showAfterScroll;
      if (shouldShow !== isVisible) {
        setIsVisible(shouldShow);
        if (shouldShow && onShow) {
          onShow();
        } else if (!shouldShow && onHide) {
          onHide();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [config.showAfterScroll, isVisible, onShow, onHide]);

  // Scroll to top
  const scrollToTop = useCallback(() => {
    if (onClick) {
      onClick();
    }

    const startY = window.scrollY;
    const startTime = performance.now();

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / config.smoothScrollDuration, 1);
      
      // Easing function
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const easedProgress = easeOutCubic(progress);
      
      window.scrollTo(0, startY * (1 - easedProgress));
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  }, [config.smoothScrollDuration, onClick]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!config.enableKeyboardShortcut) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Home' || (e.ctrlKey && e.key === 'ArrowUp')) {
        e.preventDefault();
        scrollToTop();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [config.enableKeyboardShortcut, scrollToTop]);

  // Scroll progress calculation
  const scrollProgress = useMemo(() => {
    if (typeof window !== 'undefined') {
      const maxScroll = Math.max(
        document.body.scrollHeight - window.innerHeight,
        1
      );
      return Math.min(scrollY / maxScroll, 1);
    }
    return 0;
  }, [scrollY]);

  // Get position styles
  const getPositionStyles = () => {
    const baseStyles = {
      position: 'fixed' as const,
      zIndex: 1000,
    };

    switch (config.position) {
      case 'bottom-right':
        return { ...baseStyles, bottom: '2rem', right: '2rem' };
      case 'bottom-left':
        return { ...baseStyles, bottom: '2rem', left: '2rem' };
      case 'top-right':
        return { ...baseStyles, top: '2rem', right: '2rem' };
      case 'top-left':
        return { ...baseStyles, top: '2rem', left: '2rem' };
      case 'bottom-center':
        return { ...baseStyles, bottom: '2rem', left: '50%', transform: 'translateX(-50%)' };
      case 'top-center':
        return { ...baseStyles, top: '2rem', left: '50%', transform: 'translateX(-50%)' };
      default:
        return { ...baseStyles, bottom: '2rem', right: '2rem' };
    }
  };

  // Get button styles
  const getButtonStyles = () => {
    const baseStyles = {
      width: `${config.buttonSize}px`,
      height: `${config.buttonSize}px`,
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
    };

    // Shape styles
    const shapeStyles = {
      circle: { borderRadius: '50%' },
      square: { borderRadius: '0' },
      rounded: { borderRadius: '8px' },
      capsule: { borderRadius: `${config.buttonSize / 2}px` },
    };

    // Button style map
    const buttonStyleMap = {
      solid: {
        backgroundColor: config.colors.background,
        color: config.colors.icon,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
      outline: {
        backgroundColor: 'transparent',
        color: config.colors.background,
        border: `2px solid ${config.colors.background}`,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
      gradient: {
        background: `linear-gradient(135deg, ${config.colors.background}, ${config.colors.hover})`,
        color: config.colors.icon,
        boxShadow: `0 4px 15px ${config.colors.background}40`,
      },
      neon: {
        backgroundColor: 'transparent',
        color: config.colors.background,
        border: `2px solid ${config.colors.background}`,
        boxShadow: `0 0 20px ${config.colors.background}60, inset 0 0 20px ${config.colors.background}20`,
      },
      glassmorphism: {
        backgroundColor: `${config.colors.background}20`,
        color: config.colors.icon,
        backdropFilter: 'blur(10px)',
        border: `1px solid ${config.colors.background}30`,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      },
    };

    return {
      ...baseStyles,
      ...shapeStyles[config.buttonShape],
      ...buttonStyleMap[config.buttonStyle],
    };
  };

  // Animation configuration
  const getAnimationProps = () => {
    const baseAnimation = {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.8 },
      transition: { duration: config.animationSpeed / 1000 },
    };

    const animationMap = {
      smooth: baseAnimation,
      bounce: {
        ...baseAnimation,
        animate: { opacity: 1, scale: 1 },
        transition: { type: 'spring' as const, stiffness: 400, damping: 10 },
      },
      elastic: {
        ...baseAnimation,
        transition: { type: 'spring' as const, stiffness: 300, damping: 8 },
      },
      spring: {
        ...baseAnimation,
        transition: { type: 'spring' as const, stiffness: 200, damping: 12 },
      },
      fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: config.animationSpeed / 1000 },
      },
    };

    return animationMap[config.animationType] || baseAnimation;
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          {...getAnimationProps()}
          onClick={scrollToTop}
          style={{
            ...getPositionStyles(),
            ...getButtonStyles(),
            ...style,
          }}
          className={className}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          {config.showScrollProgress && (
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                borderRadius: 'inherit',
                background: `conic-gradient(${config.colors.hover} ${scrollProgress * 360}deg, transparent 0deg)`,
                padding: '2px',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 'inherit',
                  backgroundColor: 'transparent',
                }}
              />
            </motion.div>
          )}
          <svg 
            width={config.buttonSize * 0.4} 
            height={config.buttonSize * 0.4} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6"/>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default Back2Top;