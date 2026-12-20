type Props = {
  className?: string
  title?: string
}

export function Cybertruck({ className, title = 'Stainless steel Cybertruck' }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 140"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="cyber-steel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f4f7f8" />
          <stop offset="42%" stopColor="#c5ced3" />
          <stop offset="100%" stopColor="#8d989e" />
        </linearGradient>
        <linearGradient id="cyber-glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1b2428" />
          <stop offset="100%" stopColor="#0d1214" />
        </linearGradient>
        <filter id="cyber-glow" x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="178" cy="124" rx="132" ry="8" fill="rgba(12,16,18,0.28)" />
      <path
        d="M28 86 L52 48 L168 28 L292 46 L338 78 L338 98 L28 98 Z"
        fill="url(#cyber-steel)"
        stroke="#5d676c"
        strokeWidth="2.4"
      />
      <path d="M58 50 L168 32 L286 48 L300 70 L70 70 Z" fill="url(#cyber-glass)" />
      <path d="M168 32 L176 70" stroke="#9aa6ac" strokeWidth="2" />
      <path d="M78 86 H318" stroke="#6d777c" strokeWidth="2" />
      <path
        d="M292 50 L338 78 L338 86 L304 86 Z"
        fill="#d7dee2"
        stroke="#5d676c"
        strokeWidth="2"
      />
      <rect
        x="318"
        y="72"
        width="22"
        height="5"
        rx="1.5"
        fill="#e8fbff"
        filter="url(#cyber-glow)"
      />
      <rect x="322" y="73.2" width="16" height="2.4" fill="#ffffff" />
      <path d="M338 78 L352 74 L352 82 Z" fill="#f4fdff" opacity="0.9" />
      <g className="cyber-wheel" style={{ transformOrigin: '92px 104px' }}>
        <circle cx="92" cy="104" r="22" fill="#1a1d1f" />
        <circle cx="92" cy="104" r="13" fill="#8b9498" />
        <circle cx="92" cy="104" r="5" fill="#e8ecee" />
        <path d="M92 84 V124 M72 104 H112 M78 90 L106 118 M106 90 L78 118" stroke="#2a2f32" strokeWidth="2" />
      </g>
      <g className="cyber-wheel" style={{ transformOrigin: '268px 104px' }}>
        <circle cx="268" cy="104" r="22" fill="#1a1d1f" />
        <circle cx="268" cy="104" r="13" fill="#8b9498" />
        <circle cx="268" cy="104" r="5" fill="#e8ecee" />
        <path d="M268 84 V124 M248 104 H288 M254 90 L282 118 M282 90 L254 118" stroke="#2a2f32" strokeWidth="2" />
      </g>
    </svg>
  )
}
