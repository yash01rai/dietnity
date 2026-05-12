export const colors = {
  abyss:    '#05080F',
  midnight: '#0B1220',
  navy:     '#1E3A52',
  slate:    '#3D5A7A',
  steel:    '#6B8FA8',
  mist:     '#A8C0D4',
  frost:    '#D6E4ED',
  glacier:  '#F0F6FA',
  pure:     '#FFFFFF',
  ice:      '#7DD3FC',
  iceDeep:  '#0EA5E9',
  archetypeTints: {
    arcticBlue:     'rgba(125, 211, 252, 0.12)',
    glacialTeal:    'rgba(94, 234, 212, 0.10)',
    midnightPurple: 'rgba(139, 92, 246, 0.10)',
    auroraGreen:    'rgba(74, 222, 128, 0.08)',
    frostPink:      'rgba(244, 114, 182, 0.08)',
  },
} as const

export type ColorToken = keyof Omit<typeof colors, 'archetypeTints'>

export const typography = {
  display: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
  body:    "'Inter', system-ui, sans-serif",
  mono:    "'JetBrains Mono', 'IBM Plex Mono', monospace",
  displaySize: 'clamp(4rem, 13vw, 10rem)',
} as const

export const shadows = {
  glassFrost: [
    '0 1px 0 0 rgba(255,255,255,0.08) inset',
    '0 -1px 0 0 rgba(255,255,255,0.02) inset',
    '0 8px 32px -8px rgba(5,8,15,0.5)',
    '0 0 0 1px rgba(125,211,252,0.04)',
  ].join(', '),
  glassIce: [
    '0 1px 0 0 rgba(255,255,255,0.12) inset',
    '0 12px 48px -12px rgba(5,8,15,0.6)',
    '0 0 0 1px rgba(125,211,252,0.06)',
    '0 0 60px -20px rgba(125,211,252,0.2)',
  ].join(', '),
  focusRing: '0 0 0 3px rgba(125,211,252,0.6)',
} as const

export const spacing = {
  xs: '0.25rem', sm: '0.5rem', md: '1rem',
  lg: '1.5rem',  xl: '2rem',  '2xl': '3rem',
  '3xl': '4rem', '4xl': '6rem',
} as const
