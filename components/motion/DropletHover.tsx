'use client'
import { motion, useReducedMotion } from 'motion/react'
import { spring } from '@/lib/brand/motion'

interface DropletHoverProps {
  children: React.ReactNode
  className?: string
}

export function DropletHover({ children, className }: DropletHoverProps) {
  const reduced = useReducedMotion()

  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={spring.glass}
    >
      {children}
    </motion.div>
  )
}
