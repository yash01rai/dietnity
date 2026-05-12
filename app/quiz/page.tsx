'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence } from 'motion/react'
import { questions } from '@/lib/quiz/questions'
import { scoreAnswers, matchArchetype } from '@/lib/quiz/scoring'
import type { Answer } from '@/lib/quiz/scoring'
import { ProgressBar, QuestionCard } from '@/components/quiz'
import { track } from '@/lib/analytics'
import type { QuizOption } from '@/lib/quiz/questions'

export default function QuizPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    track('quiz_started', { totalQuestions: questions.length })
  }, [])

  function handleAnswer(option: QuizOption) {
    if (isTransitioning) return
    setIsTransitioning(true)

    const question = questions[currentIndex]
    const newAnswer: Answer = {
      questionId: question.id,
      optionId: option.id,
      traitWeights: option.traitWeights,
    }
    const allAnswers = [...answers, newAnswer]
    setAnswers(allAnswers)

    track('question_answered', {
      questionId: question.id,
      optionId: option.id,
      questionIndex: currentIndex,
    })

    const isLast = currentIndex === questions.length - 1

    if (isLast) {
      const scores = scoreAnswers(allAnswers)
      const result = matchArchetype(scores)
      track('quiz_completed', { archetypeId: result.id })
      router.push(`/quiz/result/${result.id}`)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  useEffect(() => { setIsTransitioning(false) }, [currentIndex])

  const currentQuestion = questions[currentIndex]

  return (
    <div className="h-[100dvh] flex flex-col items-center justify-center px-4 py-4 overflow-hidden">
      <div className="glass-ice w-full max-w-2xl px-6 py-6 md:px-10 md:py-7 max-h-full overflow-auto">
        <ProgressBar current={currentIndex} total={questions.length} />

        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              onAnswer={handleAnswer}
              questionIndex={currentIndex}
              totalQuestions={questions.length}
              disabled={isTransitioning}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
