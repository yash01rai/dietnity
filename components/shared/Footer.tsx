import Link from 'next/link'
import { colors } from '@/lib/brand/tokens'

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" fill="currentColor"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08Z" fill="currentColor"/>
    </svg>
  )
}

export function Footer() {
  return (
    <footer
      className="w-full px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10"
      style={{ borderTop: '1px solid rgba(214,228,237,0.08)' }}
    >
      <span
        className="font-display font-bold select-none"
        style={{ fontSize: '1.1rem', color: colors.steel, letterSpacing: '-0.04em' }}
      >
        DIETNITY
      </span>

      <div className="flex items-center gap-5">
        {(['Twitter / X', 'Instagram', 'TikTok'] as const).map((label, i) => (
          <Link
            key={label}
            href="#"
            aria-label={label}
            className="transition-opacity hover:opacity-80 focus-ice"
            style={{ color: colors.steel }}
          >
            {i === 0 ? <TwitterIcon/> : i === 1 ? <InstagramIcon/> : <TikTokIcon/>}
          </Link>
        ))}
      </div>

      <p className="font-body text-xs" style={{ color: colors.slate }}>
        Not affiliated with The Coca-Cola Company.
      </p>
    </footer>
  )
}
