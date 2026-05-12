'use client'
import { useEffect, useState, useRef } from 'react'

interface TraitListProps {
  traits: string[]
  delay?: number
}

export function TraitList({ traits, delay = 0 }: TraitListProps) {
  const [visibleTraits, setVisibleTraits] = useState<string[]>([])
  const [currentTraitIndex, setCurrentTraitIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (prefersReducedMotion) { setVisibleTraits(traits); return }

    timeoutRef.current = setTimeout(() => {
      let traitIdx = 0, charIdx = 0
      intervalRef.current = setInterval(() => {
        const currentTrait = traits[traitIdx]
        if (!currentTrait) { clearInterval(intervalRef.current!); return }
        charIdx++
        const partial = currentTrait.slice(0, charIdx)
        setVisibleTraits((prev) => { const next = [...prev]; next[traitIdx] = partial; return next })
        setCurrentTraitIndex(traitIdx)
        if (charIdx >= currentTrait.length) {
          traitIdx++; charIdx = 0
          if (traitIdx >= traits.length) clearInterval(intervalRef.current!)
        }
      }, 35)
    }, delay * 1000)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [traits, delay])

  return (
    <div className="glass-frost px-5 py-4 font-mono">
      <p className="text-xs uppercase tracking-[0.12em] text-steel mb-3">Your Traits</p>
      <ul className="space-y-1.5">
        {traits.map((trait, i) => {
          const displayed = prefersReducedMotion ? trait : (visibleTraits[i] ?? '')
          return (
            <li key={i} className="uppercase tracking-[0.06em] text-sm text-frost flex items-start gap-2">
              <span className="text-ice flex-shrink-0">→</span>
              <span>
                {displayed}
                {!prefersReducedMotion && currentTraitIndex === i && displayed.length < trait.length && (
                  <span className="animate-pulse text-ice">|</span>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
