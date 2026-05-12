import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { archetypes } from '@/lib/quiz/archetypes'
import { ResultCard } from '@/components/quiz'
import { ShareButtons } from './ShareButtons'
import { RunoffDroplet } from '@/components/motion'

interface PageProps {
  params: Promise<{ type: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params
  const archetype = archetypes.find((a) => a.id === type)
  if (!archetype) return {}
  return {
    title: `I got ${archetype.name} | Dietnity`,
    description: archetype.tagline,
    openGraph: {
      images: [`/api/og?type=${type}`],
      title: `I got ${archetype.name}`,
      description: archetype.tagline,
    },
    twitter: {
      card: 'summary_large_image',
      images: [`/api/og?type=${type}`],
    },
  }
}

export function generateStaticParams() {
  return archetypes.map((a) => ({ type: a.id }))
}

export default async function ResultPage({ params }: PageProps) {
  const { type } = await params
  const archetype = archetypes.find((a) => a.id === type)
  if (!archetype) return notFound()

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-2xl relative">
        {/* Runoff droplets on the result card */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]" style={{ zIndex: 1 }}>
          <RunoffDroplet xPercent={22} delay={3.5} repeatDelay={12}/>
          <RunoffDroplet xPercent={58} delay={7.2} repeatDelay={9}/>
          <RunoffDroplet xPercent={78} delay={5.0} repeatDelay={14}/>
        </div>

        <div className="glass-ice">
          <ResultCard archetype={archetype}/>
          <ShareButtons archetypeId={archetype.id} archetypeName={archetype.name}/>
        </div>
      </div>
    </div>
  )
}
