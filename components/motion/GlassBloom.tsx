'use client'
import { motion, useReducedMotion } from 'motion/react'
import { spring, duration } from '@/lib/brand/motion'

interface GlassBloomProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function GlassBloom({ children, delay = 0, className }: GlassBloomProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced
        ? { opacity: 0 }
        : { opacity: 0, scale: 0.92, y: 30, filter: 'blur(12px)' }}
      animate={reduced
        ? { opacity: 1 }
        : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      transition={reduced
        ? { duration: duration.fast, delay }
        : { ...spring.bloom, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
