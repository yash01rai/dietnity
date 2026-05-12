'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ease, duration } from '@/lib/brand/motion'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

export function FadeIn({ children, delay = 0, y = 24, className }: FadeInProps) {
  const prefersReduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: prefersReduced ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReduced
        ? { duration: duration.base, delay }
        : { duration: duration.base, ease: ease.bloom, delay }}
    >
      {children}
    </motion.div>
  )
}
