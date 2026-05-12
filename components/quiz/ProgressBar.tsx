'use client'
import { motion } from 'motion/react'
import { duration, ease } from '@/lib/brand/motion'

interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div className="w-full mb-4">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-steel mb-2">
        Question {current + 1} of {total}
      </p>
      <div
        className="flex gap-1 h-1 w-full overflow-hidden rounded-full"
        style={{ background: 'rgba(214,228,237,0.08)' }}
        role="progressbar"
        aria-valuenow={current + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        {Array.from({ length: total }).map((_, i) => {
          const isFilled = i < current
          const isActive = i === current

          return (
            <div
              key={i}
              className="flex-1 relative overflow-hidden rounded-full"
              style={{ background: isFilled ? 'rgba(125,211,252,0.5)' : 'rgba(214,228,237,0.08)' }}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, rgba(125,211,252,0.6) 0%, rgba(125,211,252,0.9) 100%)',
                    transformOrigin: 'left',
                    boxShadow: '0 0 12px rgba(125,211,252,0.6)',
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: duration.base, ease: ease.bloom }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
