import { useId } from 'react'

/* ─── Shield path (shared) ─── */
const SHIELD = 'M20 2L36 9V22C36 32 29.5 38.5 20 41.5C10.5 38.5 4 32 4 22V9Z'

/* ─── Custom SVG logomark ─── */
/* Concept: heraldic shield with 3 ascending bars (guarded growth) */
export function RiskGuardMark({ size = 34, className = '' }) {
  const uid      = useId().replace(/:/g, 'u')
  const gradId   = `${uid}g`
  const shineId  = `${uid}s`
  const clipId   = `${uid}c`

  return (
    <svg
      width={size}
      height={Math.round(size * 1.1)}
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        {/* Brand gradient */}
        <linearGradient id={gradId} x1="0" y1="0" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#4F7BFF" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>

        {/* Top-face shine */}
        <linearGradient id={shineId} x1="20" y1="2" x2="20" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="white" stopOpacity="0.24" />
          <stop offset="100%" stopColor="white" stopOpacity="0"    />
        </linearGradient>

        {/* Clip bars to shield silhouette */}
        <clipPath id={clipId}>
          <path d={SHIELD} />
        </clipPath>
      </defs>

      {/* Shield body */}
      <path d={SHIELD} fill={`url(#${gradId})`} />

      {/* Specular highlight on upper face */}
      <path d={SHIELD} fill={`url(#${shineId})`} />

      {/* Hairline edge */}
      <path
        d={SHIELD}
        stroke="white"
        strokeOpacity="0.18"
        strokeWidth="0.75"
        fill="none"
      />

      {/* Ascending bars — clipped cleanly to shield outline */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="11.5" y="28"  width="5" height="6"  rx="1.5" fill="white" fillOpacity="0.60" />
        <rect x="17.5" y="21"  width="5" height="13" rx="1.5" fill="white" fillOpacity="0.82" />
        <rect x="23.5" y="14"  width="5" height="20" rx="1.5" fill="white" fillOpacity="1"    />
      </g>
    </svg>
  )
}

/* ─── Full wordmark (mark + text) ─── */
export function RiskGuardLogo({ iconSize = 34, className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <RiskGuardMark size={iconSize} />
      <div className="flex items-baseline gap-1.5 leading-none">
        <span className="text-[17px] font-black text-ink-primary tracking-tight">
          RiskGuard
        </span>
        <span className="text-[10px] font-bold text-ink-tertiary uppercase tracking-widest">
          Capital
        </span>
      </div>
    </div>
  )
}
