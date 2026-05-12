export const ease = {
  bloom:  [0.16, 1, 0.3, 1] as const,
  flow:   [0.65, 0, 0.35, 1] as const,
  drip:   [0.55, 0, 0.7, 1] as const,
  snap:   [0.7, 0, 0.84, 0] as const,
  drift:  [0.4, 0, 0.6, 1] as const,
} as const

export const duration = {
  micro:   0.18,
  fast:    0.32,
  base:    0.6,
  slow:    0.9,
  ambient: 14,
} as const

export const spring = {
  glass:  { type: 'spring' as const, stiffness: 280, damping: 32, mass: 0.8 },
  press:  { type: 'spring' as const, stiffness: 600, damping: 32 },
  bloom:  { type: 'spring' as const, stiffness: 180, damping: 24, mass: 1.0 },
} as const
