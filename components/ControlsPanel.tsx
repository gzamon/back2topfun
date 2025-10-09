"use client"

import {useTranslations} from "next-intl"
import {ButtonConfig, AnimationType, ButtonShape, ButtonIcon, ButtonStyle, ButtonPosition} from "@/types/button"
import {Label} from "@/components/ui/label"
import * as Collapsible from "@radix-ui/react-collapsible";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronDoubleDownIcon,
  ChevronDoubleUpIcon,
} from "@heroicons/react/24/solid";
import { useState } from "react";

interface ControlsPanelProps {
  config: ButtonConfig
  onConfigChange: (config: ButtonConfig) => void
}

export function ControlsPanel({config, onConfigChange}: ControlsPanelProps) {
  const t = useTranslations('controls')
  const tAnimations = useTranslations('animations')
  const tShapes = useTranslations('shapes')
  const tIcons = useTranslations('icons')
  const tStyles = useTranslations('styles')
  const tPositions = useTranslations('positions')
  const [openSections, setOpenSections] = useState({
    animationTypes: true,
    buttonStyles: true,
    parameters: true,
    colors: true,
  });
  const [allOpen, setAllOpen] = useState(true);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({...prev, [section]: !prev[section]}));
  };

  const toggleAll = () => {
    const newState = !allOpen;
    setAllOpen(newState);
    setOpenSections({
      animationTypes: newState,
      buttonStyles: newState,
      parameters: newState,
      colors: newState,
    });
  };

  const updateConfig = (updates: Partial<ButtonConfig>) => {
    onConfigChange({...config, ...updates})
  }

  const animationTypes: {value: AnimationType; label: string}[] = [
    {value: "smoothScroll", label: tAnimations("smoothScroll")},
    {value: "bounce", label: tAnimations("bounce")},
    {value: "elasticSpring", label: tAnimations("elasticSpring")},
    {value: "fadeInOut", label: tAnimations("fadeInOut")},
    {value: "rotateIcon", label: tAnimations("rotateIcon")},
    {value: "morphShape", label: tAnimations("morphShape")},
    {value: "progressRing", label: tAnimations("progressRing")},
    {value: "rocketLaunch", label: tAnimations("rocketLaunch")},
    {value: "rocketBoost", label: tAnimations("rocketBoost")},
    {value: "rocketTrail", label: tAnimations("rocketTrail")},
    {value: "pulseWave", label: tAnimations("pulseWave")},
    {value: "fireworksClick", label: tAnimations("fireworksClick")},
    {value: "fireworksBurst", label: tAnimations("fireworksBurst")},
    {value: "starShower", label: tAnimations("starShower")},
    {value: "sparkleRain", label: tAnimations("sparkleRain")},
    {value: "flipCard", label: tAnimations("flipCard")},
    {value: "parallaxScroll", label: tAnimations("parallaxScroll")},
    {value: "magneticHover", label: tAnimations("magneticHover")},
    {value: "glitchEffect", label: tAnimations("glitchEffect")},
    {value: "neonGlow", label: tAnimations("neonGlow")},
    {value: "particleTrail", label: tAnimations("particleTrail")},
    {value: "liquidMorph", label: tAnimations("liquidMorph")},
    {value: "hologram", label: tAnimations("hologram")},
    {value: "quantumTeleport", label: tAnimations("quantumTeleport")},
    {value: "cosmicBlast", label: tAnimations("cosmicBlast")},
    {value: "meteorShower", label: tAnimations("meteorShower")},
    {value: "galaxySwirl", label: tAnimations("galaxySwirl")},
    {value: "supernovaExplosion", label: tAnimations("supernovaExplosion")},
    {value: "warpSpeed", label: tAnimations("warpSpeed")},
    {value: "typewriter", label: tAnimations("typewriter")},
    {value: "vortexSpin", label: tAnimations("vortexSpin")},
    {value: "rainbowShift", label: tAnimations("rainbowShift")},
  ]

  const buttonShapes: {value: ButtonShape; label: string}[] = [
    {value: "circle", label: tShapes("circle")},
    {value: "square", label: tShapes("square")},
    {value: "capsule", label: tShapes("capsule")},
    {value: "wavy", label: tShapes("wavy")}
  ]

  const buttonIcons: {value: ButtonIcon; label: string}[] = [
    {value: "chevronUp", label: tIcons("chevronUp")},
    {value: "hand", label: tIcons("hand")},
    {value: "rocket", label: tIcons("rocket")},
    {value: "zap", label: tIcons("zap")},
    {value: "catPaw", label: tIcons("catPaw")},
    {value: "star", label: tIcons("star")},
    {value: "heart", label: tIcons("heart")},
    {value: "diamond", label: tIcons("diamond")},
    {value: "crown", label: tIcons("crown")},
    {value: "lightning", label: tIcons("lightning")},
    {value: "fire", label: tIcons("fire")},
    {value: "magic", label: tIcons("magic")},
    {value: "sparkles", label: tIcons("sparkles")},
    {value: "moon", label: tIcons("moon")},
    {value: "sun", label: tIcons("sun")}
  ]

  const buttonStyles: {value: ButtonStyle; label: string}[] = [
    {value: "gradient", label: tStyles("gradient")},
    {value: "neon", label: tStyles("neon")},
    {value: "glassmorphism", label: tStyles("glassmorphism")}
  ]

  const buttonPositions: {value: ButtonPosition; label: string}[] = [
    {value: "bottom-right", label: tPositions("bottomRight")},
    {value: "top-right", label: tPositions("topRight")},
    {value: "bottom-left", label: tPositions("bottomLeft")},
    {value: "floating-middle", label: tPositions("floatingMiddle")}
  ]

  return (
    <div className="relative">
      <div 
        className="max-h-[calc(100vh-16rem)] overflow-y-auto space-y-4 pr-2 controls-panel-scroll"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#d1d5db #f3f4f6'
        }}
      >
       {/* Simulated scrollbar indicator - always visible */}
        <div className="fake-scrollbar">
          <div className="fake-scrollbar-thumb"></div>
        </div>
      <div className="flex justify-end">
        <button
          onClick={toggleAll}
          className="flex items-center px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100/60 rounded-md hover:bg-gray-200/60 transition-all"
        >
          {allOpen ? (
            <>
              <ChevronDoubleUpIcon className="w-3 h-3 mr-1" />
              {t("collapseAll")}
            </>
          ) : (
            <>
              <ChevronDoubleDownIcon className="w-3 h-3 mr-1" />
              {t("expandAll")}
            </>
          )}
        </button>
      </div>
      {/* Animation Types */}
      <Collapsible.Root open={openSections.animationTypes} onOpenChange={() => toggleSection("animationTypes")} className="bg-gray-50/60 rounded-lg border border-gray-200/50 p-3 hover:bg-gray-100/60 transition-all">
        <Collapsible.Trigger asChild>
          <h3 className="mb-3 text-sm font-semibold text-gray-900 flex items-center cursor-pointer">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
            {t("animationTypes")}
            {openSections.animationTypes ? <ChevronDownIcon className="w-4 h-4 ml-auto" /> : <ChevronRightIcon className="w-4 h-4 ml-auto" />}
          </h3>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className="grid grid-cols-2 gap-2">
            {animationTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => updateConfig({animationType: type.value})}
                className={`rounded-xl p-3 h-12 text-center text-sm transition-all font-semibold flex items-center justify-center ${
                  config.animationType === type.value
                    ? "btn-primary-selected"
                    : "btn-outline"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </Collapsible.Content>
      </Collapsible.Root>

      {/* Button Styles */}
      <Collapsible.Root open={openSections.buttonStyles} onOpenChange={() => toggleSection("buttonStyles")} className="bg-gray-50/60 rounded-lg border border-gray-200/50 p-3 hover:bg-gray-100/60 transition-all">
        <Collapsible.Trigger asChild>
          <h3 className="mb-3 text-sm font-semibold text-gray-900 flex items-center cursor-pointer">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
            {t("buttonStyles")}
            {openSections.buttonStyles ? <ChevronDownIcon className="w-4 h-4 ml-auto" /> : <ChevronRightIcon className="w-4 h-4 ml-auto" />}
          </h3>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className="space-y-3">
            {/* Shapes */}
            <div>
              <Label className="text-xs text-gray-700 font-medium">{t("shape")}</Label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {buttonShapes.map((shape) => (
                  <button
                    key={shape.value}
                    onClick={() => updateConfig({shape: shape.value})}
                    className={`rounded-xl p-3 h-12 text-sm font-semibold transition-all flex items-center justify-center ${
                      config.shape === shape.value
                        ? "btn-primary-selected"
                        : "btn-outline"
                    }`}
                  >
                    {shape.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Icons */}
            <div>
              <Label className="text-gray-700 font-medium">{t("icon")}</Label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {buttonIcons.map((icon) => (
                  <button
                    key={icon.value}
                    onClick={() => updateConfig({icon: icon.value})}
                    className={`rounded-xl p-3 h-12 text-sm font-semibold transition-all flex items-center justify-center ${
                      config.icon === icon.value
                        ? "btn-primary-selected"
                        : "btn-outline"
                    }`}
                  >
                    {icon.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Styles */}
            <div>
              <Label className="text-gray-700 font-medium">{t("style")}</Label>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {buttonStyles.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => updateConfig({style: style.value})}
                    className={`rounded-xl p-3 h-12 text-sm font-semibold transition-all flex items-center justify-center ${
                      config.style === style.value
                        ? "btn-primary-selected"
                        : "btn-outline"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Collapsible.Content>
      </Collapsible.Root>

      {/* Parameters */}
      <Collapsible.Root open={openSections.parameters} onOpenChange={() => toggleSection("parameters")} className="bg-white/40 rounded-xl border border-white/30 p-4 hover:bg-white/50 transition-all">
        <Collapsible.Trigger asChild>
          <h3 className="mb-4 text-lg font-semibold text-gray-900 flex items-center cursor-pointer">
            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
            {t("parameters")}
            {openSections.parameters ? <ChevronDownIcon className="w-5 h-5 ml-auto" /> : <ChevronRightIcon className="w-5 h-5 ml-auto" />}
          </h3>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className="space-y-6">
            {/* Speed */}
            <div>
              <Label className="text-gray-700 font-medium">
                {t("speed")}: {config.speed.toFixed(1)}s
              </Label>
              <div className="mt-3 relative">
                <input
                  type="range"
                  min="0.1"
                  max="3.0"
                  step="0.1"
                  value={config.speed}
                  onChange={(e) => updateConfig({speed: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                  style={{
                    background: `linear-gradient(to right, #10b981 0%, #10b981 ${((config.speed - 0.1) / (3.0 - 0.1)) * 100}%, #e5e7eb ${((config.speed - 0.1) / (3.0 - 0.1)) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>

            {/* Size */}
            <div>
              <Label className="text-gray-700 font-medium">
                {t("size")}: {config.size}px
              </Label>
              <div className="mt-3 relative">
                <input
                  type="range"
                  min="40"
                  max="100"
                  step="5"
                  value={config.size}
                  onChange={(e) => updateConfig({size: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                  style={{
                    background: `linear-gradient(to right, #10b981 0%, #10b981 ${((config.size - 40) / (100 - 40)) * 100}%, #e5e7eb ${((config.size - 40) / (100 - 40)) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>

            {/* Show After Scroll */}
            <div>
              <Label className="text-gray-700 font-medium">
                {t("showAfterScroll")}: {config.showAfterScroll}px
              </Label>
              <div className="mt-3 relative">
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={config.showAfterScroll}
                  onChange={(e) => updateConfig({showAfterScroll: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                  style={{
                    background: `linear-gradient(to right, #10b981 0%, #10b981 ${((config.showAfterScroll - 100) / (1000 - 100)) * 100}%, #e5e7eb ${((config.showAfterScroll - 100) / (1000 - 100)) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>

            {/* Position */}
            <div>
              <Label className="text-gray-700 font-medium">{t("position")}</Label>
              <div className="mt-2 grid gap-2">
                {buttonPositions.map((position) => (
                  <button
                    key={position.value}
                    onClick={() => updateConfig({position: position.value})}
                    className={`rounded-xl p-3 h-12 text-sm font-semibold transition-all flex items-center justify-center ${
                      config.position === position.value
                        ? "bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg transform scale-105 border-2 border-white/20"
                        : "bg-white/90 text-gray-700 hover:bg-gradient-to-br hover:from-purple-100 hover:to-purple-200 hover:shadow-md border border-gray-200/50"
                    }`}
                  >
                    {position.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dual Mode */}
            {/* <div className="flex items-center space-x-3 p-3 bg-gray-100/50 rounded-xl">
              <div className="relative">
                <input
                  type="checkbox"
                  id="dualMode"
                  checked={config.dualMode}
                  onChange={(e) => updateConfig({dualMode: e.target.checked})}
                  className="sr-only"
                />
                <div
                  onClick={() => updateConfig({dualMode: !config.dualMode})}
                  className={`w-12 h-6 rounded-full cursor-pointer transition-all duration-300 ${
                    config.dualMode
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                      : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 mt-0.5 ${
                      config.dualMode ? "translate-x-6" : "translate-x-0.5"
                    }`}
                  />
                </div>
              </div>
              <Label htmlFor="dualMode" className="text-gray-700 font-medium cursor-pointer">
                {t("dualMode")}
              </Label>
            </div> */}
          </div>
        </Collapsible.Content>
      </Collapsible.Root>

      {/* Colors */}
      <Collapsible.Root open={openSections.colors} onOpenChange={() => toggleSection("colors")} className="bg-white/40 rounded-xl border border-white/30 p-4 hover:bg-white/50 transition-all">
        <Collapsible.Trigger asChild>
          <h3 className="mb-4 text-lg font-semibold text-gray-900 flex items-center cursor-pointer">
            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
            {t("colors")}
            {openSections.colors ? <ChevronDownIcon className="w-5 h-5 ml-auto" /> : <ChevronRightIcon className="w-5 h-5 ml-auto" />}
          </h3>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className="space-y-4">
            {/* Background Color */}
            <div>
              <Label className="text-gray-700 font-medium">{t("backgroundColor")}</Label>
              <div className="mt-2 flex items-center space-x-3">
                <input
                  type="color"
                  value={config.colors.background}
                  onChange={(e) => updateConfig({colors: {...config.colors, background: e.target.value}})}
                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.colors.background}
                  onChange={(e) => updateConfig({colors: {...config.colors, background: e.target.value}})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="#8b5cf6"
                />
              </div>
            </div>

            {/* Icon Color */}
            <div>
              <Label className="text-gray-700 font-medium">{t("iconColor")}</Label>
              <div className="mt-2 flex items-center space-x-3">
                <input
                  type="color"
                  value={config.colors.icon}
                  onChange={(e) => updateConfig({colors: {...config.colors, icon: e.target.value}})}
                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.colors.icon}
                  onChange={(e) => updateConfig({colors: {...config.colors, icon: e.target.value}})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="#ffffff"
                />
              </div>
            </div>

            {/* Effect Color */}
            <div>
              <Label className="text-gray-700 font-medium">{t("effectColor")}</Label>
              <div className="mt-2 flex items-center space-x-3">
                <input
                  type="color"
                  value={config.colors.effect}
                  onChange={(e) => updateConfig({colors: {...config.colors, effect: e.target.value}})}
                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.colors.effect}
                  onChange={(e) => updateConfig({colors: {...config.colors, effect: e.target.value}})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="#ec4899"
                />
              </div>
            </div>

            {/* Hover Color */}
            <div>
              <Label className="text-gray-700 font-medium">{t("hoverColor")}</Label>
              <div className="mt-2 flex items-center space-x-3">
                <input
                  type="color"
                  value={config.colors.hover}
                  onChange={(e) => updateConfig({colors: {...config.colors, hover: e.target.value}})}
                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.colors.hover}
                  onChange={(e) => updateConfig({colors: {...config.colors, hover: e.target.value}})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="#7c3aed"
                />
              </div>
            </div>
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
      </div>
    </div>
  )
}