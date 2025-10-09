"use client"

import {motion} from "framer-motion"

interface ParticleProps {
  x: number
  y: number
  size: number
  color: string
}

export function Particle({x, y, size, color}: ParticleProps) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        backgroundColor: color,
        x: "-50%",
        y: "-50%",
        boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}40`,
        filter: "brightness(1.8)",
        zIndex: 9999
      }}
      initial={{scale: 0.5, opacity: 1}}
      animate={{
        x: ["-50%", `${x * 0.2}px`, `${x * 0.6}px`, `${x}px`],
        y: ["-50%", `${y * 0.2}px`, `${y * 0.6}px`, `${y}px`],
        scale: [0.5, 1.8, 1.2, 0.1],
        opacity: [1, 1, 0.6, 0],
        rotate: [0, 90, 270, 360]
      }}
      transition={{
        duration: 1.2, 
        ease: "easeOut",
        times: [0, 0.2, 0.6, 1]
      }}
    />
  )
}