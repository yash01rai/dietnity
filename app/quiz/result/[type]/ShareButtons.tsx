'use client'
import { FadeIn, ChunkyTilt } from '@/components/motion'
import { track } from '@/lib/analytics'

interface ShareButtonsProps {
  archetypeId: string
  archetypeName: string
}

export function ShareButtons({ archetypeId, archetypeName }: ShareButtonsProps) {
  const resultUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/quiz/result/${archetypeId}`
    : `/quiz/result/${archetypeId}`

  async function handleShare() {
    track('result_shared', { archetypeId })
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `I got ${archetypeName} | Dietnity`,
          text: `Find out what kind of Diet Coke person you are.`,
          url: resultUrl,
        })
      } catch {
        // User cancelled or share failed — fall back to copy
        await copyLink()
      }
    } else {
      await copyLink()
    }
  }

  async function copyLink() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(resultUrl)
    }
  }

  async function handleSave() {
    track('result_downloaded', { archetypeId })
    try {
      const res = await fetch(`/api/og?type=${archetypeId}`)
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `dietnity-${archetypeId}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      // silently fail — OG endpoint may not exist yet
    }
  }

  return (
    <FadeIn delay={2.4} className="flex flex-col sm:flex-row gap-4 mt-8 mb-12">
      <ChunkyTilt instanceId={0} className="flex-1">
        <button
          onClick={handleShare}
          className="w-full bg-oxblood text-cream font-display text-xl px-8 py-4 border-4 border-ink shadow-chunky-lg uppercase rounded-none cursor-pointer min-h-[56px]"
        >
          Share your damage
        </button>
      </ChunkyTilt>
      <ChunkyTilt instanceId={1} className="flex-1">
        <button
          onClick={handleSave}
          className="w-full bg-cream text-ink font-display text-xl px-8 py-4 border-4 border-ink shadow-chunky-lg uppercase rounded-none cursor-pointer min-h-[56px]"
        >
          Save to camera roll
        </button>
      </ChunkyTilt>
    </FadeIn>
  )
}
