"use client"

import {useEffect, useState} from "react"
import {ButtonConfig} from "@/types/button"
import {BackToTopButton} from "./BackToTopButton"

interface GlobalBackToTopProps {
  config: ButtonConfig
}

export function GlobalBackToTop({config}: GlobalBackToTopProps) {
  const [scrollY, setScrollY] = useState(0)


  useEffect(() => {
    if (typeof window === "undefined") return
    
    const onScroll = () => {
      // Get page scroll position
      const y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
      
      setScrollY(y)
    }
    
    // Execute once immediately to set initial state
    onScroll()
    
    // Add scroll listener with minimal throttling for better responsiveness
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        // Use immediate execution for better responsiveness
        onScroll()
        requestAnimationFrame(() => {
          ticking = false
        })
        ticking = true
      }
    }
    
    window.addEventListener("scroll", throttledScroll, {passive: true})
    
    return () => {
      window.removeEventListener("scroll", throttledScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: config.animationType === "smoothScroll" ? "smooth" : "auto"})
  }

  const scrollToBottom = () => {
    const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 0)
    window.scrollTo({top: maxScroll, behavior: config.animationType === "smoothScroll" ? "smooth" : "auto"})
  }

  const showButton = scrollY > config.showAfterScroll;

  return (
    <BackToTopButton
      config={config}
      onScrollToTop={scrollToTop}
      onScrollToBottom={scrollToBottom}
      scrollY={scrollY}
      isVisible={showButton}
    />
  )
}