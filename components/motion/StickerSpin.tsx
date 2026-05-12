'use client'
import { motion, useReducedMotion } from 'motion/react'
import { spring } from '@/lib/brand/motion'

interface StickerSpinProps {
  children: React.ReactNode
  targetRotate?: number
  delay?: number
  className?: string
}

export function StickerSpin({ children, targetRotate = 0, delay = 0, className }: StickerSpinProps) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      style={{ display: 'inline-block' }}
      initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
      animate={{ rotate: prefersReduced ? 0 : targetRotate, scale: 1, opacity: 1 }}
      transition={{ ...spring.bloom, delay }}
    >
      {children}
    </motion.div>
  )
}
