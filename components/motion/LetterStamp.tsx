'use client'
import { motion, useReducedMotion } from 'motion/react'
import { spring, duration } from '@/lib/brand/motion'

interface LetterStampProps {
  text: string
  className?: string
  delay?: number
}

export function LetterStamp({ text, className, delay = 0 }: LetterStampProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration.base, delay }}
      >
        {text}
      </motion.span>
    )
  }

  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          initial={{ opacity: 0, scale: 1.6, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring.bloom, delay: delay + i * 0.04 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}
