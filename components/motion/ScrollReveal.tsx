'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ease, duration } from '@/lib/brand/motion'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={prefersReduced
        ? { duration: duration.base, delay }
        : { duration: duration.base, ease: ease.bloom, delay }}
    >
      {children}
    </motion.div>
  )
}
