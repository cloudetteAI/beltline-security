type ArtProps = {
  className?: string
  title?: string
}

export function TrailMark({ className, title = 'BeltLine trail mark' }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="56" fill="#12201c" />
      <circle cx="60" cy="60" r="48" fill="none" stroke="#0f6b5c" strokeWidth="4" />
      <path
        d="M18 78c16-28 28-10 42-30 10-14 22-18 42-12"
        fill="none"
        stroke="#f7faf8"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M22 90h76" stroke="#d7efe9" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function KrogTunnel({ className, title = 'Illustrated Krog Street Tunnel' }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 640 280" role="img" aria-label={title}>
      <rect width="640" height="280" fill="#3a2a24" />
      <path d="M0 280V90c80-70 180-90 320-90s240 20 320 90v190H0Z" fill="#5a4034" />
      <path d="M70 280V130c60-50 140-70 250-70s190 20 250 70v150H70Z" fill="#1c1410" />
      <path d="M110 280V150c50-36 120-52 210-52s160 16 210 52v130H110Z" fill="#241812" />
      <circle cx="180" cy="168" r="28" fill="#f08a3c" opacity="0.9" />
      <circle cx="250" cy="150" r="18" fill="#d4537e" />
      <circle cx="400" cy="158" r="24" fill="#1f7a6e" />
      <circle cx="470" cy="176" r="16" fill="#e0a21a" />
      <path d="M150 210c40-20 80 10 130-8 40-14 90 8 150-6" fill="none" stroke="#fbf2d8" strokeWidth="5" />
      <text
        x="320"
        y="118"
        textAnchor="middle"
        fill="#fbf2d8"
        fontFamily="Outfit, Segoe UI, sans-serif"
        fontSize="28"
        letterSpacing="3"
      >
        KROG
      </text>
      <rect x="0" y="248" width="640" height="32" fill="#8a8680" />
      <path d="M0 256h640" stroke="#fbf2d8" strokeWidth="2" strokeDasharray="18 14" />
    </svg>
  )
}

export function PedestrianBridge({ className, title = 'Illustrated BeltLine pedestrian bridge' }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 520 180" role="img" aria-label={title}>
      <rect width="520" height="180" fill="#cfc6b4" />
      <path d="M0 130h520v50H0Z" fill="#8d877c" />
      <path d="M40 130V70h20v60M460 130V70h20v60" fill="#5c2418" />
      <path d="M30 78h460" stroke="#2a211d" strokeWidth="10" />
      <path d="M50 78c40 40 80 40 120 0s80-40 120 0 80 40 120 0 50-20 70 0" fill="none" stroke="#b5231d" strokeWidth="4" />
      <path d="M0 150h520" stroke="#fbf2d8" strokeWidth="3" strokeDasharray="16 12" />
      <circle cx="90" cy="48" r="10" fill="#1f7a6e" />
      <circle cx="260" cy="40" r="12" fill="#f08a3c" />
      <circle cx="420" cy="50" r="9" fill="#d4537e" />
    </svg>
  )
}

export function BrickPattern() {
  return (
    <svg className="texture-svg" aria-hidden="true">
      <defs>
        <pattern id="brick-pattern" width="72" height="36" patternUnits="userSpaceOnUse">
          <rect width="72" height="36" fill="#8a3b2a" />
          <rect x="1" y="1" width="34" height="16" fill="#9a4633" />
          <rect x="37" y="1" width="34" height="16" fill="#7c3324" />
          <rect x="-17" y="19" width="34" height="16" fill="#7a3123" />
          <rect x="19" y="19" width="34" height="16" fill="#a14b36" />
          <rect x="55" y="19" width="34" height="16" fill="#743022" />
        </pattern>
        <pattern id="concrete-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#c4bfb4" />
          <circle cx="12" cy="18" r="1.4" fill="#9d978c" />
          <circle cx="48" cy="30" r="1.1" fill="#aaa398" />
          <circle cx="66" cy="62" r="1.6" fill="#8f897e" />
          <circle cx="28" cy="70" r="1.2" fill="#b0aaa0" />
        </pattern>
      </defs>
    </svg>
  )
}
