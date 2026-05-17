import { useId } from 'react'

type FloralArtworkProps = {
  variant?: 'sakura' | 'peony' | 'rose'
  className?: string
}

const palettes = {
  sakura: {
    a: 'rgba(204,136,153,0.40)',
    b: 'rgba(204,136,153,0.16)',
    c: 'rgba(255,255,255,0.55)',
  },
  peony: {
    a: 'rgba(204,136,153,0.50)',
    b: 'rgba(204,136,153,0.22)',
    c: 'rgba(255,255,255,0.50)',
  },
  rose: {
    a: 'rgba(204,136,153,0.44)',
    b: 'rgba(204,136,153,0.18)',
    c: 'rgba(255,255,255,0.58)',
  },
} as const

export function FloralArtwork({ variant = 'sakura', className }: FloralArtworkProps) {
  const uid = useId()
  const p = palettes[variant]

  const g1 = `g1-${variant}-${uid}`
  const g2 = `g2-${variant}-${uid}`

  return (
    <div
      className={
        'relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-antique via-antique/80 to-puce/10 shadow-soft ' +
        (className ?? '')
      }
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 420"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={g1} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor={p.c} />
            <stop offset="55%" stopColor={p.b} />
            <stop offset="100%" stopColor="rgba(250,235,215,0.95)" />
          </radialGradient>
          <radialGradient id={g2} cx="70%" cy="65%" r="70%">
            <stop offset="0%" stopColor={p.a} />
            <stop offset="60%" stopColor="rgba(204,136,153,0.10)" />
            <stop offset="100%" stopColor="rgba(250,235,215,0.90)" />
          </radialGradient>
        </defs>

        <rect width="600" height="420" fill={`url(#${g1})`} />
        <circle cx="430" cy="250" r="190" fill={`url(#${g2})`} />

        <g opacity="0.9">
          <path
            d="M294 116c26 0 46 22 46 46 0 30-20 58-46 62-26-4-46-32-46-62 0-24 20-46 46-46z"
            fill="rgba(204,136,153,0.28)"
          />
          <path
            d="M226 160c24-6 50 10 56 34 7 28-6 60-30 72-26-2-52-28-58-56-6-24 8-46 32-50z"
            fill="rgba(204,136,153,0.20)"
          />
          <path
            d="M362 162c24 4 38 26 32 50-6 28-32 54-58 56-24-12-37-44-30-72 6-24 32-40 56-34z"
            fill="rgba(204,136,153,0.20)"
          />
          <path
            d="M296 206c18 0 34 16 34 34 0 22-16 44-34 48-18-4-34-26-34-48 0-18 16-34 34-34z"
            fill="rgba(255,255,255,0.42)"
          />
        </g>

        <g opacity="0.5">
          <path
            d="M122 308c58-36 140-60 230-54 86 6 156 40 198 70"
            fill="none"
            stroke="rgba(204,136,153,0.35)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M112 324c62-30 144-46 232-36 88 10 162 44 208 80"
            fill="none"
            stroke="rgba(204,136,153,0.24)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="absolute inset-0 bg-white/10" />
    </div>
  )
}
