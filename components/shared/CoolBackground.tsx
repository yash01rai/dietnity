'use client'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { DietCokeCan } from './DietCokeCan'

function AlpineSVG() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#0B1220"/>
          <stop offset="44%" stopColor="#1E3A52"/>
          <stop offset="70%" stopColor="#4A7090"/>
          <stop offset="78%" stopColor="#6B8FA8"/>
          <stop offset="83%" stopColor="#7294A6" stopOpacity="0.9"/>
          <stop offset="87%" stopColor="#9CAAB8" stopOpacity="0.4"/>
        </linearGradient>
        <linearGradient id="farMtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#3D6880"/>
          <stop offset="100%" stopColor="#2A4E68"/>
        </linearGradient>
        <linearGradient id="nearMtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1A3448"/>
          <stop offset="100%" stopColor="#0F2030"/>
        </linearGradient>
        <linearGradient id="forest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#0D1F18"/>
          <stop offset="100%" stopColor="#060C0A"/>
        </linearGradient>
        <linearGradient id="snowNear" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%"   stopColor="#D6E8F0" stopOpacity="0"/>
          <stop offset="100%" stopColor="#F0F6FA" stopOpacity="0.85"/>
        </linearGradient>
        <linearGradient id="snowFar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%"   stopColor="#C8DCE8" stopOpacity="0"/>
          <stop offset="100%" stopColor="#E8F4FA" stopOpacity="0.65"/>
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#sky)"/>
      <ellipse cx="720" cy="645" rx="680" ry="55" fill="#B8A0B0" opacity="0.045"/>

      <path
        d="M0,645 L80,390 L140,330 L200,372 L280,268 L360,318 L420,278
           L500,308 L580,248 L650,288 L730,266 L810,304 L880,260
           L960,292 L1040,266 L1120,296 L1200,270 L1280,308 L1360,274
           L1440,310 L1440,645 Z"
        fill="url(#farMtn)" opacity="0.55"
      />
      <path d="M274,268 L280,268 L316,308 Q298,282 274,268 Z" fill="url(#snowFar)" opacity="0.55"/>
      <path d="M574,248 L580,248 L616,284 Q598,260 574,248 Z" fill="url(#snowFar)" opacity="0.55"/>
      <path d="M724,266 L730,266 L764,298 Q747,276 724,266 Z" fill="url(#snowFar)" opacity="0.55"/>
      <path d="M874,260 L880,260 L914,292 Q897,272 874,260 Z" fill="url(#snowFar)" opacity="0.55"/>

      <path
        d="M0,648 L60,462 L130,400 L200,438 L290,332 L380,392 L460,342
           L540,384 L630,322 L710,368 L790,342 L870,384 L950,348
           L1040,380 L1130,338 L1220,374 L1310,342 L1380,370 L1440,348
           L1440,648 Z"
        fill="url(#nearMtn)" opacity="0.92"
      />
      <path d="M278,332 L290,332 L328,374 Q308,346 278,332 Z" fill="url(#snowNear)" opacity="0.78"/>
      <path d="M618,322 L630,322 L670,360 Q650,334 618,322 Z" fill="url(#snowNear)" opacity="0.78"/>
      <path d="M778,342 L790,342 L830,376 Q810,354 778,342 Z" fill="url(#snowNear)" opacity="0.78"/>
      <path d="M1118,338 L1130,338 L1168,370 Q1149,348 1118,338 Z" fill="url(#snowNear)" opacity="0.78"/>

      <path
        d="M0,642 Q60,614 120,630 Q180,646 240,624 Q300,602 360,620
           Q420,638 480,616 Q540,594 600,612 Q660,630 720,610
           Q780,590 840,608 Q900,626 960,608 Q1020,590 1080,610
           Q1140,630 1200,612 Q1260,594 1320,612 Q1380,630 1440,614
           L1440,900 L0,900 Z"
        fill="url(#forest)"
      />
    </svg>
  )
}

type CanCfg = {
  style: React.CSSProperties
  w: number
  h: number
  bobAnim: string
  vibe: 'Ad' | 'Blueprint' | 'Ghost'
  energy: number
  density: 'Minimal' | 'Structural' | 'Grid'
  spinDir: 1 | -1
  spinDur: number
  parallax: number
  opacity: number
}

// All cans share identical spin speed + direction; phaseDeg is set per-can
// at render time (120° apart for 3, 180° for 2-on-mobile) so at least one
// logo is always camera-facing.
const SHARED_SPIN_DUR = 22
const SHARED_ENERGY   = 50

const CAN_CONFIGS: CanCfg[] = [
  { style: { top: '10%', left: '6%' },    w: 110, h: 308, bobAnim: 'bottle-bob1 9s ease-in-out infinite',  vibe: 'Ad', energy: SHARED_ENERGY, density: 'Structural', spinDir: 1, spinDur: SHARED_SPIN_DUR, parallax: 1.0,  opacity: 0.92 },
  { style: { top: '38%', right: '5%' },   w: 138, h: 386, bobAnim: 'bottle-bob2 11s ease-in-out infinite', vibe: 'Ad', energy: SHARED_ENERGY, density: 'Structural', spinDir: 1, spinDur: SHARED_SPIN_DUR, parallax: 0.6,  opacity: 0.82 },
  { style: { bottom: '12%', left: '34%'}, w: 84,  h: 236, bobAnim: 'bottle-bob3 8s ease-in-out infinite',  vibe: 'Ad', energy: SHARED_ENERGY, density: 'Structural', spinDir: 1, spinDur: SHARED_SPIN_DUR, parallax: 0.35, opacity: 0.7  },
]

export function CoolBackground() {
  const reduced = useReducedMotion()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    if (reduced) return
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX - window.innerWidth / 2) / window.innerWidth,
        y: (e.clientY - window.innerHeight / 2) / window.innerHeight,
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  const cans = isMobile ? CAN_CONFIGS.slice(0, 2) : CAN_CONFIGS

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, zIndex: -30, pointerEvents: 'none', overflow: 'hidden',
          animation: reduced ? 'none' : 'bg-breath 14s ease-in-out infinite',
          transformOrigin: 'center',
          willChange: 'transform',
        }}
      >
        <AlpineSVG />
      </div>

      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: -28, pointerEvents: 'none',
        background: '#0B1A2E', mixBlendMode: 'multiply', opacity: 0.28,
      } as React.CSSProperties}/>

      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: -26, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 38%, #05080F 100%)',
      }}/>

      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: -24, pointerEvents: 'none', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, width: '200%', opacity: 0.35,
          background:
            'radial-gradient(ellipse 60% 30% at 30% 50%, rgba(125,211,252,0.04) 0%, transparent 100%),' +
            'radial-gradient(ellipse 50% 25% at 75% 40%, rgba(94,234,212,0.03) 0%, transparent 100%)',
          animation: reduced ? 'none' : 'haze-drift 30s linear infinite',
        }}/>
      </div>

      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: -20, pointerEvents: 'none', overflow: 'hidden',
      }}>
        {cans.map((cfg, i) => {
          const px = reduced ? 0 : mouse.x * -30 * cfg.parallax
          const py = reduced ? 0 : mouse.y * -20 * cfg.parallax
          return (
            <div key={i} style={{
              position: 'absolute', ...cfg.style,
              width: cfg.w, height: cfg.h,
              opacity: cfg.opacity,
              animation: reduced ? 'none' : cfg.bobAnim,
              transform: `translate(${px}px, ${py}px)`,
              transition: 'transform 0.5s cubic-bezier(0.4,0,0.6,1)',
              filter: 'drop-shadow(0 24px 32px rgba(5,8,15,0.5))',
            }}>
              <DietCokeCan
                width={cfg.w}
                height={cfg.h}
                vibe={cfg.vibe}
                energy={reduced ? 5 : cfg.energy}
                density={cfg.density}
                spinDir={cfg.spinDir}
                spinDur={cfg.spinDur}
                phaseDeg={(360 / cans.length) * i}
              />
            </div>
          )
        })}
      </div>
    </>
  )
}
