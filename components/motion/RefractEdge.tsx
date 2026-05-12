'use client'
import { motion, useReducedMotion } from 'motion/react'

interface RefractEdgeProps {
  children: React.ReactNode
  className?: string
  initialDelay?: number
}

export function RefractEdge({ children, className, initialDelay = 0 }: RefractEdgeProps) {
  const reduced = useReducedMotion()

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {children}
      {!reduced && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[inherit]"
          style={{
            background:
              'linear-gradient(108deg, transparent 25%, rgba(255,255,255,0.09) 50%, rgba(125,211,252,0.06) 55%, transparent 75%)',
          }}
          initial={{ x: '-110%' }}
          animate={{ x: '210%' }}
          transition={{
            duration: 1.4,
            ease: [0.4, 0, 0.6, 1],
            repeat: Infinity,
            repeatDelay: 14,
            delay: initialDelay,
          }}
        />
      )}
    </div>
  )
}
