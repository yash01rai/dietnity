'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { useState, createContext, useContext } from 'react'
import { spring } from '@/lib/brand/motion'
import { colors } from '@/lib/brand/tokens'

interface SoundContextValue {
  muted: boolean
  toggleMuted: () => void
}

const SoundContext = createContext<SoundContextValue>({ muted: true, toggleMuted: () => {} })

export function useSoundContext() { return useContext(SoundContext) }

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(true)
  return (
    <SoundContext.Provider value={{ muted, toggleMuted: () => setMuted((m) => !m) }}>
      {children}
    </SoundContext.Provider>
  )
}

const navItems = [
  { label: 'Quiz', href: '/' },
  { label: 'Map', href: '/map' },
  { label: 'Tracker', href: '/log' },
]

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {muted ? (
        <>
          <path d="M3 7H6.5L11 3V17L6.5 13H3V7Z" stroke={colors.frost} strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
          <line x1="14" y1="7" x2="18" y2="13" stroke={colors.frost} strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="18" y1="7" x2="14" y2="13" stroke={colors.frost} strokeWidth="1.8" strokeLinecap="round"/>
        </>
      ) : (
        <>
          <path d="M3 7H6.5L11 3V17L6.5 13H3V7Z" stroke={colors.frost} strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
          <path d="M14 7C15.5 8 15.5 12 14 13" stroke={colors.frost} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M16 5C18.5 7 18.5 13 16 15" stroke={colors.frost} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        </>
      )}
    </svg>
  )
}

export function Nav() {
  const pathname = usePathname()
  const { muted, toggleMuted } = useSoundContext()

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between relative z-10">
      <Link
        href="/"
        className="font-display font-bold select-none"
        style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: colors.glacier, letterSpacing: '-0.04em' }}
      >
        DIETNITY
      </Link>

      <div className="flex items-center gap-2">
        <div className="glass-clear flex items-center px-1 py-1 gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-4 py-1.5 font-body text-xs uppercase tracking-[0.08em] rounded-full focus-ice transition-colors"
                style={{ color: isActive ? colors.glacier : colors.steel, fontWeight: isActive ? 600 : 400 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'rgba(125,211,252,0.10)', border: '1px solid rgba(125,211,252,0.18)' }}
                    transition={spring.glass}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
        </div>

        <button
          onClick={toggleMuted}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          className="flex items-center justify-center w-9 h-9 glass-clear focus-ice"
          style={{ opacity: muted ? 0.45 : 0.9 }}
        >
          <SpeakerIcon muted={muted}/>
        </button>
      </div>
    </nav>
  )
}
