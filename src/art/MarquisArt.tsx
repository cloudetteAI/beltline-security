type ArtProps = {
  className?: string
  title?: string
}

const TOWER_ROWS = 28
const TOWER_COLS = 9

function towerBulge(row: number) {
  const t = row / (TOWER_ROWS - 1)
  return Math.sin(t * Math.PI) * 26
}

export function TrailMark({ className, title = 'Beltline Security vinyl mark' }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="56" fill="#2B1342" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#F7B538" strokeWidth="3" />
      <circle cx="60" cy="60" r="42" fill="none" stroke="#E0527B" strokeWidth="1.4" opacity="0.85" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#19A7A5" strokeWidth="1.2" opacity="0.8" />
      <circle cx="60" cy="60" r="26" fill="#4E1128" />
      <circle cx="60" cy="60" r="8" fill="#F7B538" />
      <path
        d="M46 78c8-18 12-8 18-22 4-10 10-14 20-12"
        fill="none"
        stroke="#FBF4E6"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MarquisDuskPoster({
  className,
  title = 'Illustrated Atlanta Marriott Marquis in the downtown dusk skyline',
}: ArtProps) {
  const windows = []
  for (let row = 0; row < TOWER_ROWS; row += 1) {
    const bulge = towerBulge(row)
    const y = 168 + row * 13.4
    for (let col = 0; col < TOWER_COLS; col += 1) {
      const x = 1048 - bulge + col * 14.2
      const lit = (row * 3 + col * 5) % 7 !== 0
      windows.push(
        <rect
          key={`${row}-${col}`}
          x={x}
          y={y}
          width="8.4"
          height="8.6"
          rx="1"
          fill={lit ? (col % 3 === 0 ? '#F7B538' : '#F3C98A') : '#3A1848'}
          opacity={lit ? 0.92 : 0.55}
        />,
      )
    }
  }

  return (
    <svg
      className={className}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="dusk-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2B1342" />
          <stop offset="28%" stopColor="#4E1128" />
          <stop offset="52%" stopColor="#6E1836" />
          <stop offset="74%" stopColor="#8C2344" />
          <stop offset="90%" stopColor="#E0527B" />
          <stop offset="100%" stopColor="#F7B538" />
        </linearGradient>
        <radialGradient id="dusk-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBF4E6" />
          <stop offset="28%" stopColor="#F7B538" />
          <stop offset="62%" stopColor="#E0527B" />
          <stop offset="100%" stopColor="#E0527B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="marquis-concrete" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#8C2344" />
          <stop offset="45%" stopColor="#6E1836" />
          <stop offset="100%" stopColor="#4E1128" />
        </linearGradient>
        <linearGradient id="marquis-glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3A1A52" />
          <stop offset="100%" stopColor="#2B1342" />
        </linearGradient>
        <linearGradient id="podium-face" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#6E1836" />
          <stop offset="100%" stopColor="#3A1024" />
        </linearGradient>
        <filter id="print-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.12" />
          </feComponentTransfer>
        </filter>
      </defs>

      <rect width="1600" height="900" fill="url(#dusk-sky)" />
      <circle cx="1180" cy="612" r="210" fill="url(#dusk-sun)" />
      <circle cx="1180" cy="612" r="54" fill="#FBF4E6" opacity="0.88" />
      <circle cx="1180" cy="612" r="38" fill="#F7B538" />

      <g fill="none" stroke="#FBF4E6" opacity="0.18">
        <ellipse cx="280" cy="210" rx="260" ry="78" strokeWidth="2.2" />
        <ellipse cx="280" cy="210" rx="210" ry="62" strokeWidth="1.6" />
        <ellipse cx="280" cy="210" rx="160" ry="46" strokeWidth="1.4" />
        <ellipse cx="280" cy="210" rx="112" ry="32" strokeWidth="1.2" />
        <ellipse cx="280" cy="210" rx="64" ry="18" strokeWidth="1.1" />
      </g>
      <g fill="none" stroke="#F7B538" opacity="0.28">
        <path d="M40 250c180-90 340-40 520-110 160-62 300-20 470-86" strokeWidth="2.4" />
        <path d="M20 292c190-78 360-28 540-96 170-64 320-18 500-78" strokeWidth="1.8" />
        <path d="M60 334c170-64 330-18 500-78 150-52 290-12 450-64" strokeWidth="1.5" />
      </g>
      <g fill="none" stroke="#19A7A5" opacity="0.32">
        <path d="M0 368c220-40 380 18 620-22 210-36 360 10 560-18 140-18 280 8 420-6" strokeWidth="2" />
        <path d="M0 404c240-28 400 22 640-10 200-28 370 16 560-8 150-16 270 10 400-2" strokeWidth="1.5" />
      </g>

      <g fill="#241038">
        <rect x="40" y="470" width="78" height="250" />
        <rect x="128" y="430" width="62" height="290" />
        <rect x="204" y="500" width="90" height="220" />
        <rect x="310" y="390" width="54" height="330" />
        <rect x="378" y="448" width="86" height="272" />
        <rect x="480" y="360" width="48" height="360" />
        <rect x="542" y="418" width="110" height="302" />
        <rect x="668" y="488" width="72" height="232" />
        <rect x="754" y="404" width="58" height="316" />
        <rect x="828" y="456" width="96" height="264" />
        <rect x="1328" y="430" width="70" height="290" />
        <rect x="1410" y="478" width="92" height="242" />
        <rect x="1514" y="392" width="56" height="328" />
      </g>
      <g fill="#19A7A5" opacity="0.35">
        <rect x="54" y="492" width="10" height="14" />
        <rect x="78" y="528" width="10" height="14" />
        <rect x="146" y="458" width="10" height="14" />
        <rect x="330" y="418" width="10" height="14" />
        <rect x="498" y="392" width="10" height="14" />
        <rect x="770" y="436" width="10" height="14" />
        <rect x="1430" y="508" width="10" height="14" />
        <rect x="1530" y="424" width="10" height="14" />
      </g>
      <g fill="#F7B538" opacity="0.45">
        <rect x="214" y="528" width="10" height="14" />
        <rect x="400" y="478" width="10" height="14" />
        <rect x="572" y="448" width="10" height="14" />
        <rect x="850" y="488" width="10" height="14" />
        <rect x="1350" y="462" width="10" height="14" />
      </g>

      <g>
        <path d="M868 708 L980 548 L1288 548 L1418 708 Z" fill="#3A1024" />
        <path d="M900 708 L1004 572 L1264 572 L1368 708 Z" fill="url(#podium-face)" />
        <path d="M918 708 L1018 590 L1250 590 L1348 708 Z" fill="#4E1128" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((fin) => {
          const x = 928 + fin * 34
          return (
            <path
              key={fin}
              d={`M${x} 708 L${x + 18} 586 L${x + 28} 586 L${x + 10} 708 Z`}
              fill={fin % 2 === 0 ? '#8C2344' : '#6E1836'}
              opacity="0.95"
            />
          )
        })}
        <path d="M980 548 L1288 548 L1272 572 L1004 572 Z" fill="#F7B538" opacity="0.35" />
        <rect x="1010" y="612" width="248" height="10" fill="#F7B538" opacity="0.28" />
        <rect x="1048" y="640" width="172" height="8" fill="#E0527B" opacity="0.35" />
      </g>

      <path
        d="M1036 548
           C1004 470 992 392 1018 300
           C1034 236 1062 188 1110 168
           L1198 168
           C1246 188 1274 236 1290 300
           C1316 392 1304 470 1272 548
           Z"
        fill="url(#marquis-concrete)"
      />
      <path
        d="M1054 548
           C1028 474 1018 400 1040 312
           C1054 252 1078 210 1118 192
           L1190 192
           C1230 210 1254 252 1268 312
           C1290 400 1280 474 1254 548
           Z"
        fill="url(#marquis-glass)"
      />
      <path
        d="M1110 168 L1110 548"
        stroke="#F7B538"
        strokeWidth="3"
        opacity="0.35"
      />
      <path
        d="M1198 168 L1198 548"
        stroke="#F7B538"
        strokeWidth="3"
        opacity="0.28"
      />
      <g>{windows}</g>
      <rect x="1104" y="148" width="100" height="24" rx="2" fill="#4E1128" />
      <rect x="1112" y="154" width="84" height="12" fill="#F7B538" opacity="0.85" />
      <path
        d="M1036 548 C1004 470 992 392 1018 300 C1034 236 1062 188 1110 168"
        fill="none"
        stroke="#E0527B"
        strokeWidth="3"
        opacity="0.55"
      />
      <path
        d="M1272 548 C1304 470 1316 392 1290 300 C1274 236 1246 188 1198 168"
        fill="none"
        stroke="#19A7A5"
        strokeWidth="2.4"
        opacity="0.5"
      />

      <rect x="0" y="708" width="1600" height="192" fill="#2B1342" />
      <rect x="0" y="708" width="1600" height="18" fill="#4E1128" />
      <path d="M0 742h1600" stroke="#F7B538" strokeWidth="2" opacity="0.28" strokeDasharray="22 16" />
      <rect width="1600" height="900" filter="url(#print-grain)" opacity="0.55" />
    </svg>
  )
}

export function MarquisAtrium({
  className,
  title = 'Illustrated Marriott Marquis ribbed atrium',
}: ArtProps) {
  const rings = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  return (
    <svg
      className={className}
      viewBox="0 0 900 1100"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="atrium-void" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#F7B538" />
          <stop offset="12%" stopColor="#E0527B" />
          <stop offset="32%" stopColor="#6E1836" />
          <stop offset="68%" stopColor="#4E1128" />
          <stop offset="100%" stopColor="#2B1342" />
        </linearGradient>
        <radialGradient id="atrium-oculus" cx="50%" cy="8%" r="42%">
          <stop offset="0%" stopColor="#FBF4E6" />
          <stop offset="35%" stopColor="#F7B538" />
          <stop offset="100%" stopColor="#F7B538" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="elevator-glow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FBF4E6" />
          <stop offset="40%" stopColor="#F7B538" />
          <stop offset="100%" stopColor="#E0527B" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <rect width="900" height="1100" fill="url(#atrium-void)" />
      <ellipse cx="450" cy="70" rx="210" ry="70" fill="url(#atrium-oculus)" />
      <ellipse cx="450" cy="78" rx="92" ry="28" fill="#FBF4E6" opacity="0.85" />

      {rings.map((ring) => {
        const y = 150 + ring * 72
        const pinch = ring === 5 ? 0.72 : 1
        const rx = (390 - ring * 18) * pinch
        const ry = 34 - ring * 1.1
        return (
          <g key={ring}>
            <ellipse
              cx="450"
              cy={y}
              rx={rx}
              ry={ry}
              fill="none"
              stroke={ring % 2 === 0 ? '#8C2344' : '#6E1836'}
              strokeWidth={18 - ring * 0.6}
            />
            <ellipse
              cx="450"
              cy={y - 6}
              rx={rx - 10}
              ry={Math.max(10, ry - 8)}
              fill="none"
              stroke="#F7B538"
              strokeWidth="2.2"
              opacity={0.55 - ring * 0.02}
            />
            <ellipse
              cx="450"
              cy={y + 8}
              rx={rx - 22}
              ry={Math.max(8, ry - 12)}
              fill="#2B1342"
              opacity="0.28"
            />
          </g>
        )
      })}

      <rect x="168" y="90" width="18" height="980" rx="8" fill="url(#elevator-glow)" opacity="0.9" />
      <rect x="714" y="90" width="18" height="980" rx="8" fill="url(#elevator-glow)" opacity="0.9" />
      <rect x="438" y="86" width="24" height="990" rx="10" fill="url(#elevator-glow)" />
      <rect x="444" y="210" width="12" height="46" rx="4" fill="#FBF4E6" />
      <rect x="171" y="340" width="12" height="40" rx="4" fill="#FBF4E6" opacity="0.9" />
      <rect x="717" y="480" width="12" height="40" rx="4" fill="#FBF4E6" opacity="0.9" />
      <rect x="444" y="620" width="12" height="46" rx="4" fill="#FBF4E6" />

      <path
        d="M70 1100 C90 820 40 560 120 280 C160 140 250 70 450 48 C650 70 740 140 780 280 C860 560 810 820 830 1100"
        fill="none"
        stroke="#8C2344"
        strokeWidth="28"
        opacity="0.7"
      />
      <path
        d="M118 1100 C136 840 96 590 164 320 C198 190 280 118 450 98 C620 118 702 190 736 320 C804 590 764 840 782 1100"
        fill="none"
        stroke="#E0527B"
        strokeWidth="4"
        opacity="0.35"
      />
    </svg>
  )
}

export function MarquisPosterCard({
  className,
  title = 'Atlanta Marriott Marquis dusk poster',
}: ArtProps) {
  const windows = []
  for (let row = 0; row < 16; row += 1) {
    const t = row / 15
    const bulge = Math.sin(t * Math.PI) * 18
    const y = 58 + row * 9.2
    for (let col = 0; col < 7; col += 1) {
      windows.push(
        <rect
          key={`${row}-${col}`}
          x={292 - bulge + col * 11}
          y={y}
          width="7"
          height="6.2"
          rx="0.8"
          fill={((row + col) % 4 === 0 ? '#FBF4E6' : '#F7B538')}
          opacity="0.92"
        />,
      )
    }
  }

  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label={title}>
      <defs>
        <linearGradient id="card-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2B1342" />
          <stop offset="48%" stopColor="#6E1836" />
          <stop offset="78%" stopColor="#E0527B" />
          <stop offset="100%" stopColor="#F7B538" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#card-sky)" />
      <circle cx="498" cy="214" r="52" fill="#F7B538" />
      <circle cx="498" cy="214" r="28" fill="#FBF4E6" opacity="0.85" />
      <g fill="none" stroke="#FBF4E6" opacity="0.3">
        <ellipse cx="118" cy="78" rx="92" ry="28" />
        <ellipse cx="118" cy="78" rx="64" ry="19" />
        <ellipse cx="118" cy="78" rx="36" ry="11" />
      </g>
      <g fill="none" stroke="#19A7A5" opacity="0.45">
        <path d="M0 128c90-28 160 10 250-16 80-24 150 8 240-12" strokeWidth="2" />
        <path d="M0 150c100-22 170 12 260-10 86-20 156 10 250-8" strokeWidth="1.5" />
      </g>
      <g fill="#241038">
        <rect x="36" y="188" width="42" height="92" />
        <rect x="86" y="164" width="34" height="116" />
        <rect x="128" y="206" width="50" height="74" />
        <rect x="188" y="176" width="30" height="104" />
        <rect x="500" y="182" width="38" height="98" />
        <rect x="548" y="200" width="54" height="80" />
      </g>
      <path d="M214 280 L268 198 L430 198 L492 280 Z" fill="#3A1024" />
      <path d="M236 280 L282 210 L416 210 L466 280 Z" fill="#6E1836" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((fin) => (
        <path
          key={fin}
          d={`M${248 + fin * 24} 280 L${262 + fin * 20} 214 L${270 + fin * 20} 214 L${256 + fin * 24} 280 Z`}
          fill={fin % 2 ? '#8C2344' : '#4E1128'}
        />
      ))}
      <path
        d="M286 198
           C262 154 256 118 272 82
           C282 56 300 38 326 30
           L372 30
           C398 38 416 56 426 82
           C442 118 436 154 412 198
           Z"
        fill="#4E1128"
      />
      <path
        d="M300 198
           C280 156 276 122 290 90
           C298 68 312 52 332 46
           L366 46
           C386 52 400 68 408 90
           C422 122 418 156 398 198
           Z"
        fill="#2B1342"
      />
      <g>{windows}</g>
      <rect x="328" y="18" width="42" height="14" rx="2" fill="#F7B538" />
      <path
        d="M286 198 C262 154 256 118 272 82 C282 56 300 38 326 30"
        fill="none"
        stroke="#E0527B"
        strokeWidth="2.4"
      />
      <path
        d="M412 198 C436 154 442 118 426 82 C416 56 398 38 372 30"
        fill="none"
        stroke="#19A7A5"
        strokeWidth="2"
      />
      <rect x="0" y="280" width="640" height="80" fill="#2B1342" />
    </svg>
  )
}

export function AtriumBanner({
  className,
  title = 'Marriott Marquis atrium banner',
}: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 1120 220" role="img" aria-label={title}>
      <defs>
        <linearGradient id="banner-void" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2B1342" />
          <stop offset="45%" stopColor="#4E1128" />
          <stop offset="100%" stopColor="#6E1836" />
        </linearGradient>
      </defs>
      <rect width="1120" height="220" fill="url(#banner-void)" />
      <ellipse cx="560" cy="18" rx="160" ry="28" fill="#F7B538" opacity="0.55" />
      {[0, 1, 2, 3, 4].map((ring) => (
        <ellipse
          key={ring}
          cx="560"
          cy={48 + ring * 34}
          rx={420 - ring * 48}
          ry={18}
          fill="none"
          stroke={ring % 2 ? '#8C2344' : '#E0527B'}
          strokeWidth="8"
          opacity="0.85"
        />
      ))}
      <rect x="250" y="12" width="10" height="200" rx="5" fill="#F7B538" opacity="0.85" />
      <rect x="860" y="12" width="10" height="200" rx="5" fill="#F7B538" opacity="0.85" />
      <rect x="554" y="8" width="12" height="206" rx="6" fill="#FBF4E6" opacity="0.9" />
    </svg>
  )
}

export function GrooveDivider() {
  return (
    <div className="groove-divider" aria-hidden="true">
      <svg viewBox="0 0 1120 36" preserveAspectRatio="none">
        <path
          d="M0 18c80-16 140 16 220 0s140-16 220 0 140 16 220 0 140-16 220 0 140 16 240 0"
          fill="none"
          stroke="#F7B538"
          strokeWidth="2"
        />
        <path
          d="M0 26c80-12 140 12 220 0s140-12 220 0 140 12 220 0 140-12 220 0 140 12 240 0"
          fill="none"
          stroke="#E0527B"
          strokeWidth="1.6"
          opacity="0.85"
        />
        <path
          d="M0 10c80-10 140 10 220 0s140-10 220 0 140 10 220 0 140-10 220 0 140 10 240 0"
          fill="none"
          stroke="#19A7A5"
          strokeWidth="1.4"
          opacity="0.8"
        />
      </svg>
    </div>
  )
}
