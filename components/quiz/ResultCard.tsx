'use client'
import { GlassBloom, FrostReveal } from '@/components/motion'
import { archetypes } from '@/lib/quiz/archetypes'
import type { Archetype } from '@/lib/quiz/archetypes'
import { TraitList } from './TraitList'
import { NemesisCallout } from './NemesisCallout'

interface ResultCardProps {
  archetype: Archetype
}

export function ResultCard({ archetype }: ResultCardProps) {
  const nemesis = archetypes.find((a) => a.id === archetype.nemesisId) ?? archetypes[0]

  return (
    <div className="relative w-full py-10 px-6 md:px-10">
      {/* Eyebrow */}
      <GlassBloom delay={0.6}>
        <span className="glass-clear inline-block px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-ice mb-5">
          Result
        </span>
      </GlassBloom>

      {/* Archetype name — letter-by-letter frost reveal */}
      <div className="mb-4">
        <FrostReveal
          delay={0.8}
          className="font-display font-bold leading-none text-glacier"
          style={{ fontSize: 'clamp(3rem, 12vw, 8rem)', letterSpacing: '-0.04em', display: 'block' } as React.CSSProperties}
        >
          {archetype.name}
        </FrostReveal>
      </div>

      {/* Tagline */}
      <FrostReveal delay={1.6} className="mb-6">
        <p className="font-body text-xl text-frost" style={{ letterSpacing: '-0.01em' }}>
          {archetype.tagline}
        </p>
      </FrostReveal>

      {/* Description */}
      <FrostReveal delay={2.1} className="mb-7">
        <p className="font-body text-base text-mist max-w-prose leading-relaxed">
          {archetype.description}
        </p>
      </FrostReveal>

      {/* Trait list */}
      <GlassBloom delay={2.6} className="mb-7">
        <TraitList traits={archetype.traits} delay={2.6}/>
      </GlassBloom>

      {/* Nemesis */}
      <GlassBloom delay={3.1}>
        <NemesisCallout nemesis={nemesis} delay={3.1}/>
      </GlassBloom>
    </div>
  )
}
