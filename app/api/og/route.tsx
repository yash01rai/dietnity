import { ImageResponse } from '@vercel/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

const archetypeData: Record<string, {
  name: string
  tagline: string
  traits: string[]
  nemesisName: string
  accentColor: string
}> = {
  'lime-wedge-aristocrat': {
    name: 'The Lime Wedge Aristocrat',
    tagline: 'She has opinions about citrus that she will share with you even if you didn\'t ask.',
    traits: ['High-maintenance by design', 'Lime as a love language', 'Would rather go without than go wrong'],
    nemesisName: 'The Warm Bottle Menace',
    accentColor: '#BF1726',
  },
  'six-am-crackhead': {
    name: 'The 6am Crackhead',
    tagline: 'She opened it before she opened her eyes.',
    traits: ['Pre-verbal consumption', 'Fully functional, somehow', 'Has never met a morning person she respects'],
    nemesisName: 'The 3pm Devotee',
    accentColor: '#1A1A1A',
  },
  'warm-bottle-menace': {
    name: 'The Warm Bottle Menace',
    tagline: 'She found it in the bottom of her bag and drank it.',
    traits: ['Chaos-tolerant', 'Zero vessel requirements', 'Will finish yours if you leave it unattended'],
    nemesisName: 'The Ice Cube Architect',
    accentColor: '#D4A02A',
  },
  'gas-station-connoisseur': {
    name: 'The Gas Station Connoisseur',
    tagline: "She's driven 12 minutes out of her way and she doesn't owe you an explanation.",
    traits: ['Hyper-local loyalist', 'Anti-McDonald\'s (the fountain is wrong)', 'Will not explain the 12 minutes'],
    nemesisName: 'The Drive-Thru Oracle',
    accentColor: '#E8E9EA',
  },
  'temperature-princess': {
    name: 'The Temperature Princess',
    tagline: "She has a thermometer. It's for the fridge.",
    traits: ['Kelvin-calibrated', 'Runs hot about cold drinks', 'The fridge is hers spiritually'],
    nemesisName: 'The Warm Bottle Menace',
    accentColor: '#E2E3E5',
  },
  'drive-thru-oracle': {
    name: 'The Drive-Thru Oracle',
    tagline: "She has a McDonald's app with four saved payment methods and zero regrets.",
    traits: ['Efficient', 'Brand-loyal to a fault', 'Can identify a McDonald\'s cup by sound'],
    nemesisName: 'The Gas Station Connoisseur',
    accentColor: '#D4A02A',
  },
  'fizz-completist': {
    name: 'The Fizz Completist',
    tagline: 'She shook it once to see what would happen. She will not be shaking it again.',
    traits: ['Carbonation-first', 'Quiet about it', 'Experiences the flat as personal'],
    nemesisName: 'The Warm Bottle Menace',
    accentColor: '#E2E3E5',
  },
  'three-pm-devotee': {
    name: 'The 3pm Devotee',
    tagline: "3pm is not a time, it's a practice.",
    traits: ['Punctual', 'The afternoon is sacred', 'Has never had one before noon'],
    nemesisName: 'The 6am Crackhead',
    accentColor: '#BF1726',
  },
  'midnight-goblin': {
    name: 'The Midnight Goblin',
    tagline: "It's 1am, everyone else is asleep, and she's cracking a cold one.",
    traits: ['Nocturnal', 'Solitary', 'Believes Diet Coke tastes different after 11pm (she\'s right)'],
    nemesisName: 'The 3pm Devotee',
    accentColor: '#1A1A1A',
  },
  'designated-driver-energy': {
    name: 'The Designated Driver Energy',
    tagline: "She's having a great time actually.",
    traits: ['Socially fluent', 'Low-key evangelical', 'Has never apologized for ordering it at a bar'],
    nemesisName: 'The Midnight Goblin',
    accentColor: '#E89BAE',
  },
  'visual-arc': {
    name: 'The Visual Arc',
    tagline: "She doesn't drink Diet Coke. She curates her Diet Coke experience.",
    traits: ['Aesthetically literate', 'Has opinions about the can redesign', 'The straw must coordinate'],
    nemesisName: 'The Warm Bottle Menace',
    accentColor: '#E89BAE',
  },
  'one-sip-wonder': {
    name: 'The One-Sip Wonder',
    tagline: "She's been nursing that one since 2pm.",
    traits: ['Unhurried', 'Pacing is a skill', 'The ice melts before she finishes'],
    nemesisName: 'The 6am Crackhead',
    accentColor: '#E8E9EA',
  },
  'vintage-loyalist': {
    name: 'The Vintage Loyalist',
    tagline: 'You know what it tasted like before. Some of us remember.',
    traits: ['Historically literate', 'Holds it against them', 'Would sign a petition'],
    nemesisName: 'The Designated Driver Energy',
    accentColor: '#E2E3E5',
  },
  'ice-cube-architect': {
    name: 'The Ice Cube Architect',
    tagline: "She knows the ratio. She won't explain the ratio.",
    traits: ['Structural thinker', 'The ratio is a core value', 'Has evaluated multiple ice cube tray sizes'],
    nemesisName: 'The Warm Bottle Menace',
    accentColor: '#E2E3E5',
  },
  'straw-sommelier': {
    name: 'The Straw Sommelier',
    tagline: 'Metal straw? Paper straw? She has thoughts. She has a tote bag.',
    traits: ['Equipment-focused', 'Principled about hardware', 'Non-negotiable on straws'],
    nemesisName: 'The One-Sip Wonder',
    accentColor: '#D4A02A',
  },
  'panic-buyer': {
    name: 'The Panic Buyer',
    tagline: "She doesn't know why there are seven 12-packs in her cart but she doesn't feel safe with fewer.",
    traits: ['Supply-chain anxious', 'Peak intensity, low ritual', 'The fridge is always loaded'],
    nemesisName: 'The One-Sip Wonder',
    accentColor: '#BF1726',
  },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') ?? ''
  const archetype = archetypeData[type]

  if (!archetype) {
    return new Response('Not found', { status: 404 })
  }

  const accent = archetype.accentColor === '#E8E9EA' ? '#BF1726' : archetype.accentColor

  return new ImageResponse(
    (
      <div
        style={{
          width: '1080px',
          height: '1920px',
          backgroundColor: '#E8E9EA',
          display: 'flex',
          flexDirection: 'column',
          padding: '80px',
          fontFamily: 'serif',
          position: 'relative',
          border: '12px solid #1A1A1A',
        }}
      >
        {/* Halftone dot pattern */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, #1A1A1A 1px, transparent 1px)',
          backgroundSize: '12px 12px',
          opacity: 0.05,
          display: 'flex',
        }} />

        {/* Top badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
          <div style={{
            fontFamily: 'serif',
            fontSize: '28px',
            fontWeight: '900',
            letterSpacing: '0.15em',
            color: '#1A1A1A',
            textTransform: 'uppercase',
          }}>
            DIETNITY
          </div>
          <div style={{
            backgroundColor: accent,
            color: '#E8E9EA',
            fontFamily: 'monospace',
            fontSize: '22px',
            fontWeight: 'bold',
            letterSpacing: '0.2em',
            padding: '8px 20px',
            border: '4px solid #1A1A1A',
            transform: 'rotate(-8deg)',
            boxShadow: '4px 4px 0 #1A1A1A',
            textTransform: 'uppercase',
            display: 'flex',
          }}>
            RESULT
          </div>
        </div>

        {/* Retro starburst motif */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '40px',
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            backgroundColor: accent,
            border: '6px solid #1A1A1A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            transform: 'rotate(15deg)',
            boxShadow: '6px 6px 0 #1A1A1A',
          }}>
            ★
          </div>
        </div>

        {/* Archetype name */}
        <div style={{
          fontFamily: 'serif',
          fontWeight: '900',
          fontSize: archetype.name.length > 20 ? '88px' : '108px',
          color: '#1A1A1A',
          lineHeight: 1.0,
          textTransform: 'uppercase',
          letterSpacing: '-0.02em',
          marginBottom: '40px',
          wordBreak: 'break-word',
          display: 'flex',
          flexWrap: 'wrap',
        }}>
          {archetype.name}
        </div>

        {/* Tagline */}
        <div style={{
          fontFamily: 'sans-serif',
          fontSize: '42px',
          color: '#1A1A1A',
          opacity: 0.75,
          lineHeight: 1.3,
          marginBottom: '60px',
          maxWidth: '900px',
          fontStyle: 'italic',
          display: 'flex',
        }}>
          &ldquo;{archetype.tagline}&rdquo;
        </div>

        {/* Traits — receipt style */}
        <div style={{
          border: '4px solid #1A1A1A',
          padding: '40px',
          marginBottom: '48px',
          backgroundColor: 'rgba(200,201,203,0.2)',
          boxShadow: '6px 6px 0 #1A1A1A',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            fontFamily: 'monospace',
            fontSize: '24px',
            letterSpacing: '0.2em',
            color: '#1A1A1A',
            opacity: 0.6,
            textTransform: 'uppercase',
            marginBottom: '20px',
            display: 'flex',
          }}>
            YOUR TRAITS:
          </div>
          {archetype.traits.map((trait, i) => (
            <div key={i} style={{
              fontFamily: 'monospace',
              fontSize: '36px',
              color: '#1A1A1A',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '12px',
              display: 'flex',
            }}>
              <span style={{ color: accent, marginRight: '16px' }}>→</span>
              {trait}
            </div>
          ))}
        </div>

        {/* Nemesis callout */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '80px',
        }}>
          <div style={{
            fontFamily: 'monospace',
            fontSize: '28px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#1A1A1A',
            opacity: 0.6,
            display: 'flex',
          }}>
            YOUR NEMESIS:
          </div>
          <div style={{
            fontFamily: 'serif',
            fontWeight: '900',
            fontSize: '36px',
            color: accent,
            textTransform: 'uppercase',
            display: 'flex',
          }}>
            {archetype.nemesisName}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          position: 'absolute',
          bottom: '80px',
          left: '80px',
          right: '80px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '3px solid #1A1A1A',
          paddingTop: '32px',
        }}>
          <div style={{
            fontFamily: 'monospace',
            fontSize: '28px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#1A1A1A',
            opacity: 0.5,
            display: 'flex',
          }}>
            dietnity.app
          </div>
          <div style={{
            backgroundColor: accent,
            color: '#E8E9EA',
            fontFamily: 'monospace',
            fontSize: '22px',
            padding: '8px 20px',
            border: '3px solid #1A1A1A',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            display: 'flex',
          }}>
            take the quiz
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920 }
  )
}
