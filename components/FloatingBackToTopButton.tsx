"use client"

import { useState, useEffect } from 'react'
import { BackToTopButton } from './BackToTopButton'
import { ButtonConfig } from '@/types/button'

const DEMO_CONFIG: ButtonConfig = {
  animationType: 'rocketLaunch',
  shape: 'circle',
  icon: 'sparkles',
  style: 'gradient',
  position: 'bottom-right',
  size: 56,
  speed: 500,
  showAfterScroll: 200,
  dualMode: false,
  effectCombo: [],
  colors: {
    background: '#8b5cf6',
    icon: '#ffffff',
    effect: '#ec4899',
    hover: '#7c3aed'
  }
};

export default function FloatingBackToTopButton() {
  const [scrollY, setScrollY] = useState(0)
  const [isClient, setIsClient] = useState(false)
  const [containerInfo, setContainerInfo] = useState<{scrollHeight: number, clientHeight: number, scrollTop: number} | null>(null)

  useEffect(() => {
    setIsClient(true)
    
    const handleScroll = () => {
      // Always use window scroll for main page
      setScrollY(window.scrollY)
      setContainerInfo({
        scrollHeight: document.documentElement.scrollHeight,
        clientHeight: window.innerHeight,
        scrollTop: window.scrollY
      })
    }

    // Initial scroll position
    handleScroll()

    // Add scroll listener to window
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })
  };

  const showButton = isClient && scrollY > DEMO_CONFIG.showAfterScroll

  return (
    <BackToTopButton
      config={DEMO_CONFIG}
      onScrollToTop={scrollToTop}
      onScrollToBottom={scrollToBottom}
      scrollY={scrollY}
      isVisible={showButton}
      containerInfo={containerInfo || undefined}
    />
  )
}