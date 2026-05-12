'use client'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from '@/lib/brand/motion'

interface RunoffDropletProps {
  xPercent: number
  delay?: number
  repeatDelay?: number
}

export function RunoffDroplet({ xPercent, delay = 0, repeatDelay = 10 }: RunoffDropletProps) {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (reduced || !mounted) return null

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${xPercent}%`, top: 0, width: 4, zIndex: 1 }}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: '100%', opacity: [0, 0.7, 0.5, 0] }}
      transition={{ duration: 2.4, ease: ease.drip, delay, repeat: Infinity, repeatDelay }}
    >
      <svg width="4" height="14" viewBox="0 0 4 14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="white" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <ellipse cx="2" cy="2" rx="2" ry="2" fill="rgba(255,255,255,0.75)"/>
        <rect x="1.5" y="3" width="1" height="11" fill="url(#rg)"/>
      </svg>
    </motion.div>
  )
}
