'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ease, duration } from '@/lib/brand/motion'

interface FrostRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}

export function FrostReveal({ children, delay = 0, className, style }: FrostRevealProps) {
  const reduced = useReducedMotion()

  if (typeof children === 'string') {
    const words = children.split(' ')
    return (
      <span className={className} style={{ display: 'block', ...style }}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(20px)' }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: reduced ? duration.fast : duration.slow,
              ease: ease.bloom,
              delay: delay + (reduced ? 0 : i * 0.08),
            }}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    )
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(20px)' }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: reduced ? duration.fast : duration.slow, ease: ease.bloom, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
