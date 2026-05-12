'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ease, duration } from '@/lib/brand/motion'

interface WordsPullUpProps {
  text: string
  className?: string
  delay?: number
}

export function WordsPullUp({ text, className, delay = 0 }: WordsPullUpProps) {
  const prefersReduced = useReducedMotion()
  const words = text.split(' ')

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
    <span className={className} style={{ display: 'inline' }}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: duration.slow, ease: ease.bloom, delay: delay + i * 0.06 }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}
