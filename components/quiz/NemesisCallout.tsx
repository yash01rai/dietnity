'use client'
import { GlassBloom } from '@/components/motion'
import type { Archetype } from '@/lib/quiz/archetypes'

interface NemesisCalloutProps {
  nemesis: Archetype
  delay?: number
}

export function NemesisCallout({ nemesis, delay = 0 }: NemesisCalloutProps) {
  return (
    <GlassBloom delay={delay}>
      <div className="glass-frost px-5 py-4" style={{ borderRadius: 16 }}>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-steel mb-2">Your Nemesis</p>
        <p className="font-display font-bold text-2xl text-glacier mb-1" style={{ letterSpacing: '-0.03em' }}>
          {nemesis.name}
        </p>
        <p className="font-body text-sm text-mist">{nemesis.tagline}</p>
      </div>
    </GlassBloom>
  )
}
