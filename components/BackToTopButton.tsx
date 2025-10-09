"use client"

import {motion, AnimatePresence, Transition, TargetAndTransition} from "framer-motion"
import {ButtonConfig} from "@/types/button"
import {ChevronUp, ChevronDown, Hand, Rocket, Zap, Star, Heart, Diamond, Crown, Flame, Sparkles, Moon, Sun} from "lucide-react"
import {Particle} from "./Particle"
import {useState, useCallback, useMemo} from "react"

interface ParticleState {
  x: number;
  y: number;
  size: number;
  color: string;
  id?: number;
}

interface CustomAnimationProps {
  initial?: TargetAndTransition;
  animate?: TargetAndTransition;
  exit?: TargetAndTransition;
  transition?: Transition;
  whileHover?: TargetAndTransition;
  whileTap?: TargetAndTransition;
}

interface BackToTopButtonProps {
  config: ButtonConfig
  onScrollToTop: () => void
  onScrollToBottom: () => void,
  scrollY: number
  isVisible: boolean
  containerInfo?: {
    scrollHeight: number
    clientHeight: number
    scrollTop?: number
  }
}

export function BackToTopButton({
  config,
  onScrollToTop,
  onScrollToBottom,
  scrollY,
  isVisible,
  containerInfo
}: BackToTopButtonProps) {
  const [particles, setParticles] = useState<ParticleState[]>([])

  // Calculate scroll progress with debouncing for better performance
  const scrollProgress = useMemo(() => {
    if (typeof window !== 'undefined') {
      let maxScroll: number
      
      if (containerInfo) {
        // Container-based scroll calculation
        maxScroll = Math.max(containerInfo.scrollHeight - containerInfo.clientHeight, 1)
      } else {
        // Global scroll calculation
        maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1)
      }
      
      return Math.min(scrollY / maxScroll, 1)
    }
    return 0
  }, [scrollY, containerInfo])

  const createParticles = useCallback(() => {
    // Clear existing particles first
    setParticles([])
    
    // Create firework particles immediately
    const fireworkColors = ['#ff0040', '#ff8000', '#ffff00', '#00ff80', '#0080ff', '#8000ff', '#ff0080', '#ffffff']
    const newParticles = Array.from({length: 40}).map((_, index) => {
      const angle = (index / 40) * 2 * Math.PI
      const distance = 100 + Math.random() * 60 // Increase explosion range
      return {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        size: Math.random() * 10 + 6, // Increase particle size
        color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
        id: Date.now() + index
      }
    })
    setParticles(newParticles)
    
    // Clean up particles
    const clearTimeoutId = setTimeout(() => {
      setParticles([])
    }, 1200) // Extend display time
    
    return () => clearTimeout(clearTimeoutId)
  }, [])

  const handleScrollToTop = () => {
    // Trigger firework effect immediately
    if (config.animationType === "fireworksClick") {
      createParticles()
    }
    onScrollToTop()
  }

  const getAnimatedIcon = (iconType: string, animationType: string, direction: "up" | "down" = "up") => {
    // Return special icons based on animation type
    switch (animationType) {
      case "rocketLaunch":
        return (
          <motion.div
            animate={{
              y: [0, -2, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Rocket size={20} />
          </motion.div>
        )
      case "fireworksClick":
        return (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Sparkles size={20} />
          </motion.div>
        )
      case "neonGlow":
        return (
          <motion.div
            animate={{
              filter: [
                `drop-shadow(0 0 3px ${config.colors.effect})`,
                `drop-shadow(0 0 12px ${config.colors.effect})`,
                `drop-shadow(0 0 20px ${config.colors.effect})`,
                `drop-shadow(0 0 12px ${config.colors.effect})`,
                `drop-shadow(0 0 3px ${config.colors.effect})`
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Zap size={20} />
          </motion.div>
        )
      case "typewriter":
        return (
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ChevronUp size={20} />
          </motion.div>
        )
      case "vortexSpin":
        return (
          <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Star size={20} />
          </motion.div>
        )
      case "rainbowShift":
        return (
          <motion.div
            animate={{
              filter: [
                "hue-rotate(0deg)",
                "hue-rotate(120deg)",
                "hue-rotate(240deg)",
                "hue-rotate(360deg)"
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Heart size={20} />
          </motion.div>
        )
      default:
        return getIcon(iconType, direction)
    }
  }

  const getIcon = (iconType: string, direction: "up" | "down" = "up") => {
    switch (iconType) {
      case "chevronUp":
        return direction === "up" ? <ChevronUp size={20} /> : <ChevronDown size={20} />
      case "hand":
        return <Hand size={20} />
      case "rocket":
        return <Rocket size={20} />
      case "zap":
        return <Zap size={20} />
      case "catPaw":
        return <div className="text-lg">🐾</div>
      case "star":
        return <Star size={20} />
      case "heart":
        return <Heart size={20} />
      case "diamond":
        return <Diamond size={20} />
      case "crown":
        return <Crown size={20} />
      case "lightning":
        return <Zap size={20} />
      case "fire":
        return <Flame size={20} />
      case "magic":
        return <div className="text-lg">✨</div>
      case "sparkles":
        return <Sparkles size={20} />
      case "moon":
        return <Moon size={20} />
      case "sun":
        return <Sun size={20} />
      default:
        return direction === "up" ? <ChevronUp size={20} /> : <ChevronDown size={20} />
    }
  }

  const getButtonStyle = () => {
    const baseClasses = "flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110"
    
    let shapeClasses = ""
    switch (config.shape) {
      case "circle":
        shapeClasses = "rounded-full"
        break
      case "square":
        shapeClasses = "rounded-lg"
        break
      case "capsule":
        shapeClasses = "rounded-full px-4"
        break
      case "wavy":
        shapeClasses = "rounded-2xl"
        break
    }

    return `${baseClasses} ${shapeClasses}`
  }

  const getButtonInlineStyle = () => {
    const { background, icon } = config.colors
    
    switch (config.style) {
      case "gradient":
        return {
          background: `linear-gradient(135deg, #a855f7, #9333ea)`,
          color: icon,
          boxShadow: `0 4px 15px #a855f740`
        }
      case "neon":
        return {
          backgroundColor: '#000000',
          border: `2px solid ${background}`,
          color: background,
          boxShadow: `0 0 20px ${background}80`
        }
      case "glassmorphism":
        return {
          backgroundColor: `${background}20`,
          backdropFilter: 'blur(12px)',
          border: `1px solid ${background}30`,
          color: icon,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }
      default:
        return {
          backgroundColor: background,
          color: icon,
          boxShadow: `0 4px 15px ${background}40`
        }
    }
  }

  const getPosition = () => {
    switch (config.position) {
      case "bottom-right":
        return "bottom-6 right-6"
      case "top-right":
        return "top-6 right-6"
      case "bottom-left":
        return "bottom-6 left-6"
      case "floating-middle":
        return "top-1/2 right-6 -translate-y-1/2"
      default:
        return "bottom-6 right-6"
    }
  }

  const getAnimationProps = (): CustomAnimationProps => {
    // Convert speed from milliseconds to seconds for framer-motion
    const speedInSeconds = config.speed / 1000;
    
    switch (config.animationType) {
      case "smoothScroll":
        return {
          initial: {opacity: 0, y: 20, scale: 0.8},
          animate: {opacity: 1, y: 0, scale: 1},
          exit: {opacity: 0, y: -20, scale: 0.8},
          transition: {duration: speedInSeconds, ease: "easeInOut"} as Transition,
          whileHover: {scale: 1.15, y: -5, transition: {duration: speedInSeconds * 0.5}},
          whileTap: {scale: 0.95, transition: {duration: speedInSeconds * 0.25}}
        }
      case "bounce":
        return {
          initial: {opacity: 0, scale: 0.3, y: 30},
          animate: {
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: {
              type: "spring" as const, 
              stiffness: 400, 
              damping: 15,
              bounce: 0.6
            }
          },
          exit: {opacity: 0, scale: 0.3, y: 30},
          transition: {type: "spring" as const, stiffness: 400, damping: 15} as Transition,
          whileHover: {
            scale: 1.2, 
            y: -8,
            transition: {
              type: "spring" as const, 
              stiffness: 600, 
              damping: 10,
              duration: speedInSeconds * 0.5
            }
          },
          whileTap: {
            scale: 0.85, 
            y: 5,
            transition: {
              type: "spring" as const, 
              stiffness: 800, 
              damping: 20,
              duration: speedInSeconds * 0.25
            }
          }
        }
      case "elasticSpring":
        return {
          initial: {opacity: 0, scale: 0.5, rotate: -180},
          animate: {
            opacity: 1, 
            scale: 1, 
            rotate: 0,
            transition: {
              type: "spring" as const, 
              stiffness: 300, 
              damping: 12,
              duration: speedInSeconds
            }
          },
          exit: {opacity: 0, scale: 0.5, rotate: 180},
          transition: {
            type: "spring" as const, 
            stiffness: 300, 
            damping: 12,
            duration: speedInSeconds
          } as Transition,
          whileHover: {
            scale: 1.25, 
            rotate: 15,
            transition: {
              type: "spring" as const, 
              stiffness: 400, 
              damping: 8,
              duration: speedInSeconds * 0.5
            }
          },
          whileTap: {
            scale: 0.8, 
            rotate: -15,
            transition: {
              type: "spring" as const, 
              stiffness: 600, 
              damping: 15,
              duration: speedInSeconds * 0.25
            }
          }
        }
      case "fadeInOut":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [0, 1, 0.8, 1],
            scale: [0.8, 1.1, 0.95, 1]
          },
          exit: {
            opacity: 0, 
            scale: 0.9, 
            filter: "blur(4px)",
            transition: {
              duration: speedInSeconds * 0.67,
              ease: "easeIn"
            }
          },
          transition: {duration: speedInSeconds} as Transition,
          whileHover: {
            opacity: 0.9,
            scale: 1.1,
            filter: "brightness(1.2)",
            transition: {duration: speedInSeconds * 0.5}
          },
          whileTap: {
            opacity: 0.7,
            scale: 0.95,
            filter: "brightness(0.8)"
          }
        }
      case "rotateIcon":
        return {
          initial: {rotate: 0},
          animate: {rotate: scrollY > 0 ? 360 : 0},
          exit: {rotate: 0},
          transition: {duration: speedInSeconds * 0.5} as Transition
        }
      case "morphShape":
        return {
          initial: {
            opacity: 0, 
            borderRadius: config.shape === "circle" ? "50%" : "8px",
            scale: 0.8
          },
          animate: {
            opacity: 1,
            scale: 1,
            borderRadius: config.shape === "circle" 
              ? ["50%", "10%", "30%", "50%"] 
              : ["8px", "50%", "20px", "8px"],
            rotate: [0, 5, -5, 0]
          },
          exit: {
            opacity: 0, 
            scale: 0.8,
            borderRadius: config.shape === "circle" ? "50%" : "8px"
          },
          transition: {
            borderRadius: {
              duration: speedInSeconds * 5, 
              repeat: Infinity, 
              ease: "easeInOut",
              times: [0, 0.3, 0.7, 1]
            },
            rotate: {
              duration: speedInSeconds * 5,
              repeat: Infinity,
              ease: "easeInOut"
            },
            opacity: {duration: speedInSeconds * 0.67},
            scale: {duration: speedInSeconds * 0.67, ease: "easeOut"}
          } as Transition,
          whileHover: {
            scale: 1.15,
            borderRadius: "25%",
            transition: {duration: speedInSeconds * 0.5}
          },
          whileTap: {
            scale: 0.9,
            borderRadius: config.shape === "circle" ? "20%" : "30px"
          }
        }

      case "progressRing":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {opacity: 1, scale: 1},
          exit: {opacity: 0, scale: 0.8},
          transition: {duration: speedInSeconds * 0.5} as Transition
        }
      case "rocketLaunch":
        return {
          initial: {opacity: 0, y: 20, scale: 0.8},
          animate: {opacity: 1, y: 0, scale: 1},
          exit: {opacity: 0, y: -50, scale: 1.2},
          transition: {type: "spring" as const, stiffness: 200, damping: 15, duration: speedInSeconds} as Transition,
          whileHover: {
            scale: 1.1,
            y: -5,
            transition: {duration: speedInSeconds * 0.33}
          },
          whileTap: {
            scale: 0.9,
            y: -100,
            transition: {
              duration: speedInSeconds * 1.33,
              ease: "easeOut"
            }
          }
        }
      case "rocketBoost":
        return {
          initial: {opacity: 0, y: 20, scale: 0.8},
          animate: {
            opacity: 1,
            y: [0, -20, 0], // Increase movement distance
            scale: [1, 1.3, 1], // Increase scale amplitude
            rotate: [0, 5, -5, 0], // Increase rotation amplitude
            filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"] // Add brightness change
          },
          exit: {opacity: 0, y: -50, scale: 1.5}, // Increase exit effect
          transition: {
            y: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"}, // Increase speed
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 0.5}
          } as Transition,
          whileHover: {
            scale: 1.25, // Increase hover scale
            y: -15, // Increase hover movement
            filter: "brightness(1.3)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.8,
            y: -80, // Increase click effect
            filter: "brightness(2)",
            transition: {duration: speedInSeconds * 0.3, ease: "easeOut"}
          }
        }
      case "rocketTrail":
        return {
          initial: {opacity: 0, y: 20, scale: 0.8},
          animate: {
            opacity: 1,
            y: [0, -5, 0], // Add slight floating
            scale: [1, 1.2, 1], // Add pulse effect
            rotate: [0, 10, -10, 0], // Increase rotation amplitude
            boxShadow: [
              "0 0 0px rgba(255,255,255,0)",
              "0 0 20px rgba(255,255,255,0.8)",
              "0 0 0px rgba(255,255,255,0)"
            ] // Add glow effect
          },
          exit: {opacity: 0, y: -60, scale: 1.5}, // Enhance exit effect
          transition: {
            y: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 0.8, repeat: Infinity, ease: "easeInOut"},
            boxShadow: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 0.5}
          } as Transition,
          whileHover: {
            scale: 1.3, // Increase hover effect
            y: -10,
            boxShadow: "0 0 30px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.8,
            y: -100, // Enhance click effect
            boxShadow: "0 0 50px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.6, ease: "easeOut"}
          }
        }
      case "starShower":
        return {
          initial: {opacity: 0, scale: 0.8, rotate: 0},
          animate: {
            opacity: [1, 0.7, 1], // Add flicker effect
            scale: [1, 1.5, 1.2, 1], // Enhance pulse effect
            rotate: 360,
            filter: [
              "brightness(1) drop-shadow(0 0 0px #fff)",
              "brightness(2) drop-shadow(0 0 10px #fff)",
              "brightness(1.5) drop-shadow(0 0 5px #fff)",
              "brightness(1) drop-shadow(0 0 0px #fff)"
            ] // Add starlight effect
          },
          exit: {opacity: 0, scale: 0.5, rotate: 720}, // Enhance exit effect
          transition: {
            opacity: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 3, repeat: Infinity, ease: "linear"},
            filter: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.3, // Increase hover effect
            filter: "brightness(2.5) drop-shadow(0 0 15px #fff)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.7,
            filter: "brightness(3) drop-shadow(0 0 20px #fff)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "sparkleRain":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [1, 0.5, 1, 0.8, 1], // More complex flicker
            scale: [1, 1.4, 1.1, 1.6, 1], // Stronger pulse
            filter: [
              "brightness(1) saturate(1)",
              "brightness(2) saturate(1.5)",
              "brightness(1.3) saturate(1.2)",
              "brightness(2.5) saturate(2)",
              "brightness(1) saturate(1)"
            ], // Enhance brightness and saturation changes
            rotate: [0, 5, -3, 8, 0] // Add slight rotation
          },
          exit: {opacity: 0, scale: 0.5, filter: "brightness(3)"},
          transition: {
            opacity: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.4, // Enhance hover effect
            filter: "brightness(2.5) saturate(2)",
            rotate: 15,
            transition: {duration: speedInSeconds * 0.2}
          },
          whileTap: {
            scale: 0.7,
            filter: "brightness(3) saturate(3)",
            rotate: -15,
            transition: {duration: speedInSeconds * 0.15}
          }
        }
      case "galaxySwirl":
        return {
          initial: {opacity: 0, scale: 0.8, rotate: 0},
          animate: {
            opacity: [1, 0.8, 1], // Add flicker
            scale: [1, 1.3, 1.1, 1], // Enhance pulse
            rotate: 360,
            filter: [
              "brightness(1) hue-rotate(0deg)",
              "brightness(1.5) hue-rotate(90deg)",
              "brightness(1.2) hue-rotate(180deg)",
              "brightness(1.8) hue-rotate(270deg)",
              "brightness(1) hue-rotate(360deg)"
            ] // Add color changes
          },
          exit: {opacity: 0, scale: 0.5, rotate: 720, filter: "brightness(2)"},
          transition: {
            opacity: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 4, repeat: Infinity, ease: "linear"},
            filter: {duration: speedInSeconds * 3, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.5, // Enhance hover effect
            filter: "brightness(2) hue-rotate(180deg)",
            boxShadow: "0 0 30px rgba(255,255,255,0.6)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.7,
            filter: "brightness(3) hue-rotate(90deg)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "pulseWave":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [1, 0.7, 1], // Add pulse flicker
            scale: [1, 1.4, 1.1, 1], // Enhance pulse effect
            filter: [
              "brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0.5))",
              "brightness(1.8) drop-shadow(0 0 15px rgba(255,255,255,0.8))",
              "brightness(1.3) drop-shadow(0 0 8px rgba(255,255,255,0.6))",
              "brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0.5))"
            ] // Add wave light effect
          },
          exit: {opacity: 0, scale: 0.5, filter: "brightness(2)"},
          transition: {
            opacity: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.5,
            filter: "brightness(2.5) drop-shadow(0 0 20px rgba(255,255,255,1))",
            transition: {duration: speedInSeconds * 0.2}
          },
          whileTap: {
            scale: 0.8,
            filter: "brightness(3) drop-shadow(0 0 25px rgba(255,255,255,1))",
            transition: {duration: speedInSeconds * 0.15}
          }
        }
      case "fireworksClick":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {opacity: 1, scale: 1},
          exit: {opacity: 0, scale: 0.8},
          transition: {duration: speedInSeconds * 0.33} as Transition,
          whileTap: {scale: 0.9}
        }
      case "flipCard":
        return {
          initial: {opacity: 0, rotateY: -90, scale: 0.8},
          animate: {
            opacity: 1, 
            rotateY: [0, 10, -5, 0], // Add slight sway
            scale: [1, 1.05, 1], // Add pulse
            filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"] // Add brightness change
          },
          exit: {opacity: 0, rotateY: 180, scale: 0.5, filter: "brightness(2)"},
          transition: {
            rotateY: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 0.5}
          } as Transition,
          whileHover: {
            rotateY: 25, // Enhance flip effect
            scale: 1.2,
            filter: "brightness(1.8)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            rotateY: -25,
            scale: 0.9,
            filter: "brightness(2.5)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "parallaxScroll":
        return {
          initial: {y: 0, opacity: 0, scale: 0.8},
          animate: {
            y: -scrollY * 0.08, // Enhance parallax effect
            opacity: [1, 0.8, 1], // Add flicker
            scale: [1, 1.1, 1], // Add pulse
            filter: [
              "brightness(1)",
              "brightness(1.4)",
              "brightness(1)"
            ] // Add brightness change
          },
          exit: {y: 0, opacity: 0, scale: 0.5, filter: "brightness(2)"},
          transition: {
            y: {type: "spring" as const, stiffness: 60, damping: 20},
            opacity: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.3,
            filter: "brightness(2)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.8,
            filter: "brightness(2.5)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "magneticHover":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: 1, 
            scale: [1, 1.05, 1], // Add slight pulse
            filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"] // Add brightness change
          },
          exit: {opacity: 0, scale: 0.8},
          transition: {
            scale: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 0.5}
          } as Transition,
          whileHover: {
            scale: 1.4, // Enhance magnetic effect
            filter: "brightness(1.5)",
            boxShadow: "0 0 25px rgba(255,255,255,0.8)",
            transition: {type: "spring", stiffness: 300, damping: 8, duration: speedInSeconds * 0.2}
          },
          whileTap: {
            scale: 0.9,
            filter: "brightness(2)",
            transition: {type: "spring", stiffness: 500, damping: 15, duration: speedInSeconds * 0.1}
          }
        }
      case "glitchEffect":
        return {
          initial: {opacity: 0, x: 0, y: 0, scale: 0.8},
          animate: {
            opacity: [1, 0.8, 1, 0.9, 1],
            x: [0, -4, 3, -2, 4, -1, 0],
            y: [0, 2, -3, 1, -2, 0],
            scale: [1, 1.05, 0.95, 1.1, 0.9, 1],
            filter: [
              "hue-rotate(0deg) contrast(1) brightness(1)",
              "hue-rotate(90deg) contrast(1.5) brightness(1.3)",
              "hue-rotate(180deg) contrast(0.8) brightness(0.7)",
              "hue-rotate(270deg) contrast(1.8) brightness(1.6)",
              "hue-rotate(360deg) contrast(1.2) brightness(1.1)",
              "hue-rotate(0deg) contrast(1) brightness(1)"
            ],
            boxShadow: [
              "0 0 0px rgba(255,0,0,0)",
              "2px 0 0px rgba(255,0,0,0.8), -2px 0 0px rgba(0,255,255,0.8)",
              "0 0 0px rgba(255,0,0,0)",
              "-3px 0 0px rgba(255,0,0,0.6), 3px 0 0px rgba(0,255,0,0.6)",
              "0 0 0px rgba(255,0,0,0)"
            ]
          },
          exit: {opacity: 0, x: 10, y: -10, scale: 0.5, filter: "hue-rotate(720deg) contrast(2)"},
          transition: {
            x: {duration: speedInSeconds * 0.2, repeat: Infinity, repeatType: "mirror"},
            y: {duration: speedInSeconds * 0.25, repeat: Infinity, repeatType: "mirror"},
            scale: {duration: speedInSeconds * 0.3, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 0.4, repeat: Infinity},
            boxShadow: {duration: speedInSeconds * 0.2, repeat: Infinity},
            opacity: {duration: speedInSeconds * 0.3, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.2,
            x: [-2, 2, -2],
            filter: "hue-rotate(180deg) contrast(2) brightness(1.5)",
            boxShadow: "4px 0 0px rgba(255,0,0,1), -4px 0 0px rgba(0,255,255,1)",
            transition: {duration: speedInSeconds * 0.15}
          },
          whileTap: {
            scale: 0.8,
            x: [5, -5, 0],
            y: [3, -3, 0],
            filter: "hue-rotate(360deg) contrast(3) brightness(2)",
            boxShadow: "6px 0 0px rgba(255,0,0,1), -6px 0 0px rgba(0,255,255,1)",
            transition: {duration: speedInSeconds * 0.1}
          }
        }
      case "neonGlow":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [1, 0.8, 1],
            scale: [1, 1.1, 1],
            filter: [
              "brightness(1)",
              "brightness(1.5)",
              "brightness(1.2)",
              "brightness(1.8)",
              "brightness(1)"
            ],
            boxShadow: [
              `0 0 5px ${config.colors.effect}40, 0 0 10px ${config.colors.effect}20`,
              `0 0 15px ${config.colors.effect}80, 0 0 30px ${config.colors.effect}60, 0 0 45px ${config.colors.effect}40`,
              `0 0 25px ${config.colors.effect}90, 0 0 50px ${config.colors.effect}70, 0 0 75px ${config.colors.effect}50`,
              `0 0 20px ${config.colors.effect}85, 0 0 40px ${config.colors.effect}65, 0 0 60px ${config.colors.effect}45`,
              `0 0 5px ${config.colors.effect}40, 0 0 10px ${config.colors.effect}20`
            ]
          },
          exit: {opacity: 0, scale: 0.5, filter: "brightness(3)", boxShadow: `0 0 50px ${config.colors.effect}`},
          transition: {
            boxShadow: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.2,
            filter: "brightness(2.5)",
            boxShadow: `0 0 30px ${config.colors.effect}, 0 0 60px ${config.colors.effect}, 0 0 90px ${config.colors.effect}`,
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.9,
            filter: "brightness(3)",
            boxShadow: `0 0 40px ${config.colors.effect}, 0 0 80px ${config.colors.effect}, 0 0 120px ${config.colors.effect}`,
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "particleTrail":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {opacity: 1, scale: 1},
          exit: {opacity: 0, scale: 0.8},
          transition: {duration: speedInSeconds * 0.5} as Transition,
          whileHover: {scale: 1.1, transition: {duration: speedInSeconds * 0.33}}
        }
      case "liquidMorph":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: 1,
            scale: 1,
            borderRadius: ["20% 80% 80% 20%", "80% 20% 20% 80%", "50% 50% 50% 50%", "20% 80% 80% 20%"]
          },
          exit: {opacity: 0, scale: 0.8},
          transition: {
            borderRadius: {duration: speedInSeconds * 5, repeat: Infinity, ease: "easeInOut"},
            opacity: {duration: speedInSeconds * 0.5},
            scale: {duration: speedInSeconds * 0.5}
          } as Transition
        }
      case "hologram":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.05, 1],
            filter: ["blur(0px)", "blur(1px)", "blur(0px)"]
          },
          exit: {opacity: 0, scale: 0.8},
          transition: {
            opacity: {duration: speedInSeconds * 3.33, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 3.33, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 3.33, repeat: Infinity, ease: "easeInOut"}
          } as Transition
        }
      case "quantumTeleport":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [1, 0, 1],
            scale: [1, 0, 1],
            rotate: [0, 180, 360]
          },
          exit: {opacity: 0, scale: 0.8},
          transition: {
            opacity: {duration: speedInSeconds * 2.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 2.5, repeat: Infinity, ease: "easeInOut"},
            rotate: {duration: speedInSeconds * 2.5, repeat: Infinity, ease: "easeInOut"}
          } as Transition
        }
      case "typewriter":
        return {
          initial: {opacity: 0, scale: 0.8, y: 10},
          animate: {
            opacity: [0, 1, 1, 0.8, 1],
            scale: [0.8, 1.1, 1, 1.05, 1],
            y: [10, -2, 0, -1, 0],
            filter: [
              "brightness(1)",
              "brightness(1.5)",
              "brightness(1.2)",
              "brightness(1.3)",
              "brightness(1)"
            ]
          },
          exit: {opacity: 0, scale: 0.5, y: -20, filter: "brightness(2)"},
          transition: {
            opacity: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            y: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 2, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.2,
            y: -5,
            filter: "brightness(1.8)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.9,
            y: 2,
            filter: "brightness(2.5)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "vortexSpin":
        return {
          initial: {opacity: 0, scale: 0.8, rotate: 0},
          animate: {
            opacity: [1, 0.7, 1],
            scale: [1, 1.3, 0.9, 1.2, 1],
            rotate: 360,
            filter: [
              "blur(0px) brightness(1)",
              "blur(1px) brightness(1.5)",
              "blur(0px) brightness(1.2)",
              "blur(0.5px) brightness(1.8)",
              "blur(0px) brightness(1)"
            ],
            boxShadow: [
              "0 0 0px rgba(255,255,255,0)",
              "0 0 15px rgba(255,255,255,0.8)",
              "0 0 5px rgba(255,255,255,0.4)",
              "0 0 20px rgba(255,255,255,1)",
              "0 0 0px rgba(255,255,255,0)"
            ]
          },
          exit: {opacity: 0, scale: 0.3, rotate: 720, filter: "blur(3px)"},
          transition: {
            rotate: {duration: speedInSeconds * 2, repeat: Infinity, ease: "linear"},
            opacity: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            filter: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            boxShadow: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.4,
            filter: "blur(0px) brightness(2)",
            boxShadow: "0 0 25px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.8,
            filter: "blur(2px) brightness(3)",
            boxShadow: "0 0 30px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      case "rainbowShift":
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {
            opacity: [1, 0.8, 1],
            scale: [1, 1.2, 1.1, 1],
            filter: [
              "hue-rotate(0deg) saturate(1.5) brightness(1.2)",
              "hue-rotate(60deg) saturate(2) brightness(1.5)",
              "hue-rotate(120deg) saturate(1.8) brightness(1.3)",
              "hue-rotate(180deg) saturate(2.2) brightness(1.6)",
              "hue-rotate(240deg) saturate(1.9) brightness(1.4)",
              "hue-rotate(300deg) saturate(2.1) brightness(1.7)",
              "hue-rotate(360deg) saturate(1.5) brightness(1.2)"
            ],
            boxShadow: [
              "0 0 5px rgba(255,0,0,0.5)",
              "0 0 10px rgba(255,255,0,0.7)",
              "0 0 8px rgba(0,255,0,0.6)",
              "0 0 12px rgba(0,255,255,0.8)",
              "0 0 9px rgba(0,0,255,0.6)",
              "0 0 11px rgba(255,0,255,0.7)",
              "0 0 5px rgba(255,0,0,0.5)"
            ]
          },
          exit: {opacity: 0, scale: 0.5, filter: "hue-rotate(720deg) saturate(3) brightness(2)"},
          transition: {
            filter: {duration: speedInSeconds * 3, repeat: Infinity, ease: "linear"},
            boxShadow: {duration: speedInSeconds * 3, repeat: Infinity, ease: "linear"},
            opacity: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"},
            scale: {duration: speedInSeconds * 1.5, repeat: Infinity, ease: "easeInOut"}
          } as Transition,
          whileHover: {
            scale: 1.3,
            filter: "hue-rotate(180deg) saturate(3) brightness(2)",
            boxShadow: "0 0 20px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.25}
          },
          whileTap: {
            scale: 0.9,
            filter: "hue-rotate(360deg) saturate(4) brightness(3)",
            boxShadow: "0 0 25px rgba(255,255,255,1)",
            transition: {duration: speedInSeconds * 0.2}
          }
        }
      default:
        return {
          initial: {opacity: 0, scale: 0.8},
          animate: {opacity: 1, scale: 1},
          exit: {opacity: 0, scale: 0.8},
          transition: {duration: speedInSeconds * 0.33} as Transition
        }
    }
  }

  const animationProps = getAnimationProps()

  return (
    <AnimatePresence>
      {isVisible && config.dualMode ? (
        <div className={`fixed z-50 ${getPosition()}`}>
          <div className="flex flex-col space-y-2">
            {/* Scroll to Top Button */}
            <motion.button
              {...animationProps}
              onClick={onScrollToTop}
              className={getButtonStyle()}
              style={{
                width: config.size,
                height: config.size,
                ...getButtonInlineStyle(),
                // Add larger click area for rocket animation, but don't change visual size
                ...(config.animationType === "rocketLaunch" && {
                  padding: `${config.size * 0.25}px`,
                  minWidth: `${config.size}px`,
                  minHeight: `${config.size}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1000
                })
              }}
              whileHover={{scale: 1.1}}
              whileTap={{scale: 0.95}}
            >
              {config.animationType === "rocketLaunch" ? (
                <div 
                  className="flex items-center justify-center"
                  style={{
                    width: config.size * 0.8,
                    height: config.size * 0.8,
                    ...getButtonInlineStyle()
                  }}
                >
                  {getAnimatedIcon(config.icon, config.animationType, "up")}
                </div>
              ) : (
                getAnimatedIcon(config.icon, config.animationType, "up")
              )}
            </motion.button>

            {/* Scroll to Bottom Button */}
            <motion.button
              {...animationProps}
              onClick={onScrollToBottom}
              className={getButtonStyle()}
              style={{
                width: config.size,
                height: config.size,
                ...getButtonInlineStyle(),
                // Add larger click area for rocket animation, but don't change visual size
                ...(config.animationType === "rocketLaunch" && {
                  padding: `${config.size * 0.25}px`,
                  minWidth: `${config.size}px`,
                  minHeight: `${config.size}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1000
                })
              }}
              whileHover={{scale: 1.1}}
              whileTap={{scale: 0.95}}
            >
              {config.animationType === "rocketLaunch" ? (
                <div 
                  className="flex items-center justify-center"
                  style={{
                    width: config.size * 0.8,
                    height: config.size * 0.8,
                    ...getButtonInlineStyle()
                  }}
                >
                  {getAnimatedIcon(config.icon, config.animationType, "down")}
                </div>
              ) : (
                getAnimatedIcon(config.icon, config.animationType, "down")
              )}
            </motion.button>
          </div>
        </div>
      ) : isVisible ? (
        <motion.div
          className={`fixed ${getPosition()} z-50`}
          {...animationProps}
          whileHover={{scale: config.animationType === "progressRing" ? 1 : 1.1}}
          whileTap={{scale: config.animationType === "progressRing" ? 1 : 0.9}}
          style={{
            // Allow overflow for firework effects
            ...(config.animationType === "fireworksClick" && {
              overflow: "visible"
            })
          }}
        >

          {config.animationType === "progressRing" && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                className="stroke-current text-gray-200/50"
                strokeWidth="5"
                fill="transparent"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                className="stroke-current text-emerald-500"
                strokeWidth="5"
                fill="transparent"
                strokeDasharray="283"
                strokeDashoffset={283 * (1 - scrollProgress)}
                transform="rotate(-90 50 50)"
              />
            </svg>
          )}
          {config.animationType === "flipCard" ? (
            <div
              onClick={handleScrollToTop}
              className="relative"
              style={{width: config.size, height: config.size, perspective: "1000px"}}
            >
              {/* Card front */}
              <motion.div
                className={`${getButtonStyle()} flex items-center justify-center absolute inset-0`}
                style={{
                  backfaceVisibility: "hidden",
                  transformStyle: "preserve-3d",
                  ...getButtonInlineStyle()
                }}
                animate={{rotateY: animationProps.animate?.rotateY || 0}}
                transition={animationProps.transition}
              >
                {getAnimatedIcon(config.icon, config.animationType)}
              </motion.div>
              {/* Card back */}
              <motion.div
                className={`${getButtonStyle()} flex items-center justify-center absolute inset-0`}
                style={{
                  backfaceVisibility: "hidden",
                  transformStyle: "preserve-3d",
                  transform: "rotateY(180deg)",
                  background: `linear-gradient(135deg, ${config.colors.effect}, ${config.colors.hover})`,
                  color: config.colors.icon
                }}
                animate={{rotateY: (typeof animationProps.animate?.rotateY === 'number' ? animationProps.animate.rotateY : 0) + 180}}
                transition={animationProps.transition}
              >
                <Zap className="w-6 h-6" />
              </motion.div>
              {particles.map((particle, i) => (
                <Particle key={particle.id || i} {...particle} />
              ))}
            </div>
          ) : (
            <div
              onClick={handleScrollToTop}
              className={`${getButtonStyle()} flex items-center justify-center ${
                config.animationType === "rocketLaunch" ? "relative" : ""
              }`}
              style={{
                width: config.size, 
                height: config.size,
                ...getButtonInlineStyle(),
                // Add larger click area for rocket animation, but don't change visual size
                ...(config.animationType === "rocketLaunch" && {
                  padding: `${config.size * 0.25}px`,
                  minWidth: `${config.size}px`,
                  minHeight: `${config.size}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1000
                }),
                // Allow overflow for firework effects
                ...(config.animationType === "fireworksClick" && {
                  overflow: "visible",
                  position: "relative",
                  zIndex: 1000
                })
              }}
            >
              {/* Rocket animation button content centered display */}
              <div 
                className="flex items-center justify-center"
                style={{
                  width: config.size * 0.8,
                  height: config.size * 0.8,
                  ...(config.animationType === "rocketLaunch" && getButtonInlineStyle())
                }}
              >
                {getAnimatedIcon(config.icon, config.animationType)}
              </div>
              {particles.map((particle, i) => (
                <Particle key={particle.id || i} {...particle} />
              ))}
            </div>
          )}
          {config.animationType === "rocketLaunch" && (
            <>
              {/* Main rocket flame effect - more realistic flame shape */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                initial={{opacity: 0, scale: 0}}
                animate={{
                  opacity: [0.8, 1, 0.9, 0.7, 1],
                  scale: [1.2, 1.8, 2.2, 1.5, 1.8],
                  scaleX: [1, 0.8, 1.2, 0.9, 1]
                }}
                transition={{
                  duration: 0.15,
                  ease: "easeInOut",
                  repeat: Infinity
                }}
              >
                <div 
                  className="w-8 h-16 blur-sm"
                  style={{
                    background: `linear-gradient(to top, #ff4500 0%, #ff6b00 20%, #ffaa00 40%, #ffdd00 60%, ${config.colors.effect}80 80%, transparent 100%)`,
                    clipPath: "polygon(40% 100%, 60% 100%, 70% 80%, 80% 60%, 85% 40%, 90% 20%, 95% 0%, 5% 0%, 10% 20%, 15% 40%, 20% 60%, 30% 80%)",
                    borderRadius: "50% 50% 0 0"
                  }}
                />
              </motion.div>
              
              {/* Inner flame core - brighter core */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                initial={{opacity: 0, scale: 0}}
                animate={{
                  opacity: [0.9, 1, 0.8, 1],
                  scale: [0.8, 1.2, 1.0, 1.1],
                  scaleX: [1, 0.7, 1.1, 0.9]
                }}
                transition={{
                  duration: 0.12,
                  ease: "easeInOut",
                  repeat: Infinity
                }}
              >
                <div 
                  className="w-4 h-10"
                  style={{
                    background: `linear-gradient(to top, #ffffff 0%, #ffff99 30%, #ffcc00 60%, ${config.colors.background}60 100%)`,
                    clipPath: "polygon(45% 100%, 55% 100%, 65% 70%, 70% 40%, 75% 10%, 25% 10%, 30% 40%, 35% 70%)",
                    borderRadius: "50% 50% 0 0",
                    filter: "brightness(1.5)"
                  }}
                />
              </motion.div>

              {/* Outer flame glow */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                initial={{opacity: 0, scale: 0}}
                animate={{
                  opacity: [0.3, 0.6, 0.4, 0.5],
                  scale: [1.5, 2.5, 2.8, 2.0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: Infinity
                }}
              >
                <div 
                  className="w-12 h-20 blur-md"
                  style={{
                    background: `radial-gradient(ellipse at center, #ff4500 0%, #ff6b00 30%, transparent 70%)`,
                    borderRadius: "50% 50% 0 0"
                  }}
                />
              </motion.div>

              {/* Enhanced spark particle effects */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                initial={{opacity: 0}}
                animate={{opacity: [0, 1, 0.8]}}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                  repeat: Infinity
                }}
              >
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{
                      left: `${-18 + i * 3}px`,
                      top: `${10 + i * 1.2}px`,
                      background: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffff99' : '#ff6b00',
                      filter: "brightness(1.5)"
                    }}
                    initial={{opacity: 0, scale: 0}}
                    animate={{
                      opacity: [0, 1, 0.6, 0],
                      scale: [0, 1.5, 1.0, 0],
                      y: [0, 20 + Math.random() * 15, 40 + Math.random() * 20],
                      x: [0, (Math.random() - 0.5) * 15]
                    }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.05,
                      ease: "easeOut",
                      repeat: Infinity
                    }}
                  />
                ))}
              </motion.div>

              {/* Thruster halo effect - more intense */}
              <motion.div
                className="absolute bottom-1 left-1/2 transform -translate-x-1/2"
                initial={{opacity: 0, scale: 0}}
                animate={{
                  opacity: [0, 1, 0.6],
                  scale: [0.8, 1.8, 2.2]
                }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.1
                }}
              >
                <div 
                  className="w-8 h-3 rounded-full blur-sm opacity-80"
                  style={{
                    background: `linear-gradient(to right, transparent, ${config.colors.effect}, ${config.colors.hover}, transparent)`
                  }}
                />
              </motion.div>

              {/* Outer shockwave effect */}
              <motion.div
                className="absolute bottom-2 left-1/2 transform -translate-x-1/2"
                initial={{opacity: 0, scale: 0}}
                animate={{
                  opacity: [0, 0.6, 0.2, 0],
                  scale: [0.5, 2.5, 3.5, 4.0]
                }}
                transition={{
                  duration: 2.0,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.5
                }}
              >
                <div 
                  className="w-12 h-1 rounded-full blur-md opacity-40"
                  style={{
                    background: `linear-gradient(to right, transparent, ${config.colors.effect}80, transparent)`
                  }}
                />
              </motion.div>
            </>
          )}
          {config.animationType === "pulseWave" && (
            <>
              {/* Pulse ripple effect */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border-2 rounded-full pointer-events-none"
                  style={{
                    borderColor: config.colors.effect
                  }}
                  initial={{scale: 1, opacity: 0}}
                  animate={{
                    scale: [1, 2.5],
                    opacity: [0.8, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: "easeOut"
                  }}
                />
              ))}
            </>
          )}
          {config.animationType === "particleTrail" && (
            <>
              {/* Particle trail effect */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full pointer-events-none"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) translate(${Math.cos(i * Math.PI / 4) * 30}px, ${Math.sin(i * Math.PI / 4) * 30}px)`,
                    backgroundColor: config.colors.effect
                  }}
                  initial={{scale: 0, opacity: 0}}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                />
              ))}
            </>
          )}
          {config.animationType === "typewriter" && (
            <>
              {/* Typewriter effect */}
              <motion.div
                className="absolute pointer-events-none font-mono text-white text-xs"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: `${config.size * 0.15}px`,
                  color: config.colors.icon,
                  textShadow: `0 0 4px ${config.colors.effect}80`
                }}
                initial={{opacity: 0}}
                animate={{
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.1, 0.9, 1]
                }}
              >
                ↑
              </motion.div>
              {/* Blinking cursor */}
              <motion.div
                className="absolute w-0.5 h-3 pointer-events-none"
                style={{
                  left: '55%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: config.colors.icon,
                  filter: `drop-shadow(0 0 2px ${config.colors.effect}80)`
                }}
                initial={{opacity: 0}}
                animate={{
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}