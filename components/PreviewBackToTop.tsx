"use client"

import { useEffect, useState, useRef } from "react"
import { useTranslations } from 'next-intl'
import { ButtonConfig } from "@/types/button"
import { BackToTopButton } from "./BackToTopButton"

interface PreviewBackToTopProps {
  config: ButtonConfig
}

export function PreviewBackToTop({ config }: PreviewBackToTopProps) {
  const t = useTranslations()
  const [scrollY, setScrollY] = useState(0)
  const [containerInfo, setContainerInfo] = useState<{scrollHeight: number, clientHeight: number} | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const onScroll = () => {
      setScrollY(container.scrollTop)
      setContainerInfo({
        scrollHeight: container.scrollHeight,
        clientHeight: container.clientHeight
      })
    }

    // Execute once immediately to set initial state
    onScroll()

    // Add scroll listener
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        onScroll()
        requestAnimationFrame(() => {
          ticking = false
        })
        ticking = true
      }
    }

    container.addEventListener("scroll", throttledScroll, { passive: true })

    return () => {
      container.removeEventListener("scroll", throttledScroll)
    }
  }, [])

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: config.animationType === "smoothScroll" ? "smooth" : "auto"
      })
    }
  }

  const scrollToBottom = () => {
    if (containerRef.current) {
      const maxScroll = Math.max(
        containerRef.current.scrollHeight - containerRef.current.clientHeight,
        0
      )
      containerRef.current.scrollTo({
        top: maxScroll,
        behavior: config.animationType === "smoothScroll" ? "smooth" : "auto"
      })
    }
  }

  const showButton = scrollY > config.showAfterScroll // Use config.showAfterScroll instead of fixed 50px

  return (
    <div ref={containerRef} className="space-y-6 max-h-96 overflow-y-auto relative">
      {/* Sample Content for Scrolling */}
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="bg-white/70 rounded-lg p-6 backdrop-blur-sm border border-white/50">
          <h4 className="font-semibold text-gray-900 mb-3">{t("app.sampleContent")} {i + 1}</h4>
          <p className="text-gray-600 leading-relaxed">
            {t("app.sampleContentDesc")}
          </p>
        </div>
      ))}
      
      {/* Preview Back to Top Button */}
      <div className="absolute bottom-4 right-4">
        <BackToTopButton
          config={config}
          onScrollToTop={scrollToTop}
          onScrollToBottom={scrollToBottom}
          scrollY={scrollY}
          isVisible={showButton}
          containerInfo={containerInfo || undefined}
        />
      </div>
    </div>
  )
}