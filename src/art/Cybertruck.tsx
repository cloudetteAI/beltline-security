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
          <stop offset="0%" stopColor="#FBF4E6" />
          <stop offset="42%" stopColor="#E8C9A0" />
          <stop offset="100%" stopColor="#C48A62" />
        </linearGradient>
        <linearGradient id="cyber-glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#4E1128" />
          <stop offset="100%" stopColor="#2B1342" />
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
        stroke="#6E1836"
        strokeWidth="2.4"
      />
      <path d="M58 50 L168 32 L286 48 L300 70 L70 70 Z" fill="url(#cyber-glass)" />
      <path d="M168 32 L176 70" stroke="#F7B538" strokeWidth="2" />
      <path d="M78 86 H318" stroke="#8C2344" strokeWidth="2" />
      <path
        d="M292 50 L338 78 L338 86 L304 86 Z"
        fill="#F3C98A"
        stroke="#6E1836"
        strokeWidth="2"
      />
      <rect
        x="318"
        y="72"
        width="22"
        height="5"
        rx="1.5"
        fill="#F7B538"
        filter="url(#cyber-glow)"
      />
      <rect x="322" y="73.2" width="16" height="2.4" fill="#FBF4E6" />
      <path d="M338 78 L352 74 L352 82 Z" fill="#F7B538" opacity="0.9" />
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
