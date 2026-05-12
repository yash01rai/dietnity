import { LetterStamp } from '@/components/motion/LetterStamp'
import { FadeIn } from '@/components/motion/FadeIn'

export default function MapPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <div className="border-4 border-ink p-12 shadow-chunky-lg max-w-lg w-full bg-cream">
        <p className="font-mono uppercase tracking-widest text-sm mb-4 text-ink/60">PHASE 2</p>
        <h1 className="font-display text-5xl text-oxblood mb-6">
          <LetterStamp text="FIND MY COKE" />
        </h1>
        <FadeIn delay={0.8}>
          <p className="font-body text-ink/70 text-lg">
            Crowdsourced map of the best spots. Coming soon.
          </p>
        </FadeIn>
      </div>
    </main>
  )
}
