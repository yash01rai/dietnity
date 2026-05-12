'use client'
import { motion } from 'motion/react'
import { FrostReveal } from '@/components/motion'
import { ease, duration } from '@/lib/brand/motion'
import type { Question, QuizOption } from '@/lib/quiz/questions'
import { OptionButton } from './OptionButton'

interface QuestionCardProps {
  question: Question
  onAnswer: (option: QuizOption) => void
  questionIndex: number
  totalQuestions: number
  disabled?: boolean
}

export function QuestionCard({ question, onAnswer, disabled = false }: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, scale: 0.96, y: 20, filter: 'blur(20px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(20px)', transition: { duration: 0.4, ease: ease.flow } }}
      transition={{ duration: duration.base, ease: ease.bloom }}
      className="w-full"
    >
      <div className="mb-8">
        <FrostReveal delay={0.05} className="font-display font-bold text-2xl md:text-3xl text-glacier leading-tight" style={{ letterSpacing: '-0.03em' }}>
          {question.prompt}
        </FrostReveal>
      </div>

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: duration.base, ease: ease.bloom, delay: 0.2 + i * 0.07 }}
          >
            <OptionButton
              option={option}
              onSelect={onAnswer}
              instanceId={i}
              disabled={disabled}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
