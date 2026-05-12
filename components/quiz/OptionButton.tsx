'use client'
import { useState, useRef } from 'react'
import { motion, useAnimate } from 'motion/react'
import { ease, spring } from '@/lib/brand/motion'
import type { QuizOption } from '@/lib/quiz/questions'

interface OptionButtonProps {
  option: QuizOption
  onSelect: (option: QuizOption) => void
  disabled?: boolean
  instanceId?: number
}

export function OptionButton({ option, onSelect, disabled = false, instanceId = 0 }: OptionButtonProps) {
  const [animating, setAnimating] = useState(false)
  const [scope, animate] = useAnimate()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  async function triggerSelect() {
    if (disabled || animating) return
    setAnimating(true)

    await animate(scope.current, {
      boxShadow: '0 0 0 4px rgba(125,211,252,0.4)',
      scale: 0.98,
    }, { duration: 0.15, ease: ease.snap })

    animate(scope.current, {
      boxShadow: '0 1px 0 0 rgba(255,255,255,0.08) inset, 0 8px 32px -8px rgba(5,8,15,0.5)',
      scale: 1,
    }, { ...spring.glass })

    timerRef.current = setTimeout(() => onSelect(option), 150)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      triggerSelect()
    }
  }

  return (
    <motion.button
      ref={scope}
      onClick={triggerSelect}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      className="w-full glass-frost text-left px-5 py-2.5 min-h-[44px] font-body text-frost cursor-pointer focus-ice"
      style={{
        borderRadius: 16,
        opacity: disabled ? 0.5 : 1,
        transition: 'opacity 0.2s',
      }}
      whileHover={disabled ? {} : { y: -2, transition: spring.glass }}
      aria-label={option.label}
    >
      {option.label}
    </motion.button>
  )
}
