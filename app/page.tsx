import Link from 'next/link'
import { FrostReveal, GlassBloom, RefractEdge } from '@/components/motion'

const testimonials = [
  {
    handle: '@carbonatedkate',
    text: 'I took this and immediately questioned my life choices. The quiz was right.',
  },
  {
    handle: '@dietgirlsummer',
    text: 'My nemesis archetype is my roommate. This quiz knows things.',
  },
  {
    handle: '@werenotdoingthis',
    text: 'Sent this to six people. Three of them texted back "…how."',
  },
]

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 md:py-24 relative">
      {/* Hero glass card */}
      <GlassBloom delay={0.4} className="w-full max-w-2xl mx-auto mb-14">
        <RefractEdge initialDelay={1.8}>
          <div className="glass-ice px-8 py-12 md:px-14 md:py-16 text-center">
            {/* Eyebrow */}
            <GlassBloom delay={0.3}>
              <span className="glass-clear inline-block px-4 py-1 font-mono text-xs uppercase tracking-[0.12em] text-ice mb-6">
                Personality Quiz
              </span>
            </GlassBloom>

            {/* Headline */}
            <div className="mb-5">
              <FrostReveal
                delay={0.7}
                className="font-display font-bold leading-none text-glacier"
                style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', letterSpacing: '-0.04em' } as React.CSSProperties}
              >
                What Kind of Diet Coke Person Are You
              </FrostReveal>
            </div>

            {/* Subhead */}
            <FrostReveal delay={1.4} className="mb-10">
              <p className="font-body text-lg text-mist" style={{ letterSpacing: '-0.01em' }}>
                15 questions. One devastating truth. No recovery plan.
              </p>
            </FrostReveal>

            {/* CTA */}
            <GlassBloom delay={1.8}>
              <Link
                href="/quiz"
                className="inline-block glass-frost font-display font-bold text-xl px-12 py-4 text-glacier focus-ice transition-opacity hover:opacity-90"
                style={{ letterSpacing: '-0.02em' }}
              >
                Find out. It&apos;s free.
              </Link>
            </GlassBloom>
          </div>
        </RefractEdge>
      </GlassBloom>

      {/* Testimonial chips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full mx-auto">
        {testimonials.map((t, i) => (
          <GlassBloom key={t.handle} delay={2.2 + i * 0.1}>
            <div className="glass-frost px-5 py-4 h-full">
              <p className="font-body text-sm text-frost leading-relaxed mb-3">&ldquo;{t.text}&rdquo;</p>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-steel">{t.handle}</p>
            </div>
          </GlassBloom>
        ))}
      </div>
    </main>
  )
}
