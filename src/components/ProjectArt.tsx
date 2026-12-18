import type { Project } from '../content'

const C = {
  bg1: '#0c1940',
  bg2: '#16295e',
  line: 'rgba(233,237,251,0.16)',
  mist: '#e9edfb',
  dim: 'rgba(233,237,251,0.45)',
  coral: '#ff6b5b',
  soft: '#ffb3a7',
}

function Frame({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.bg2} />
          <stop offset="1" stopColor={C.bg1} />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.75" cy="0.3" r="0.6">
          <stop offset="0" stopColor={C.coral} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.coral} stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={C.line} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="800" height="400" fill={`url(#bg-${id})`} />
      <rect width="800" height="400" fill={`url(#grid-${id})`} opacity="0.55" />
      <rect width="800" height="400" fill={`url(#glow-${id})`} />
      {children}
    </svg>
  )
}

function Interview() {
  return (
    <Frame id="interview">
      <g transform="translate(150 70)">
        <rect width="300" height="56" rx="28" fill="none" stroke={C.soft} strokeWidth="1.5" />
        <rect x="26" y="20" width="200" height="6" rx="3" fill={C.mist} opacity="0.85" />
        <rect x="26" y="32" width="140" height="6" rx="3" fill={C.dim} />
        <rect x="140" y="80" width="330" height="56" rx="28" fill={C.coral} />
        <rect x="168" y="100" width="230" height="6" rx="3" fill="#0c1940" opacity="0.8" />
        <rect x="168" y="112" width="170" height="6" rx="3" fill="#0c1940" opacity="0.5" />
        <rect y="160" width="260" height="56" rx="28" fill="none" stroke={C.soft} strokeWidth="1.5" />
        <rect x="26" y="180" width="180" height="6" rx="3" fill={C.mist} opacity="0.85" />
        <rect x="26" y="192" width="120" height="6" rx="3" fill={C.dim} />
      </g>
      <g transform="translate(150 330)">
        {Array.from({ length: 46 }).map((_, i) => {
          const h = 6 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 46
          return <rect key={i} x={i * 11} y={-h / 2} width="4" height={h} rx="2" fill={i > 30 ? C.dim : C.soft} />
        })}
      </g>
      <circle cx="660" cy="330" r="30" fill={C.coral} />
      <rect x="652" y="314" width="16" height="24" rx="8" fill="#0c1940" />
      <path d="M646 330a14 14 0 0 0 28 0M660 344v6" stroke="#0c1940" strokeWidth="3" fill="none" strokeLinecap="round" />
    </Frame>
  )
}

function Lens() {
  return (
    <Frame id="lens">
      <g transform="translate(250 200)">
        {[150, 115, 80, 45].map((r, i) => (
          <circle key={r} r={r} fill="none" stroke={i === 2 ? C.coral : C.line} strokeWidth={i === 2 ? 2 : 1.2} />
        ))}
        <circle r="14" fill={C.coral} />
        <path d="M-170 0H-60M60 0H170M0 -170V-60M0 60V170" stroke={C.soft} strokeWidth="1" opacity="0.6" />
      </g>
      <g transform="translate(470 90)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 78})`}>
            <rect width="250" height="62" rx="14" fill="rgba(233,237,251,0.07)" stroke={C.line} />
            <rect x="18" y="18" width="70" height="6" rx="3" fill={C.mist} opacity="0.8" />
            <rect x="18" y="34" width={120 - i * 25} height="10" rx="5" fill={i === 0 ? C.coral : C.soft} opacity={1 - i * 0.25} />
            <text x="232" y="40" textAnchor="end" fill={C.mist} fontSize="16" fontFamily="serif">
              {['98%', '84%', '71%'][i]}
            </text>
          </g>
        ))}
      </g>
    </Frame>
  )
}

function Pack() {
  const cube = (x: number, y: number, s: number, hot = false) => (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0L${s} ${-s / 2}L${2 * s} 0L${s} ${s / 2}Z`} fill={hot ? C.soft : 'rgba(233,237,251,0.25)'} />
      <path d={`M0 0L${s} ${s / 2}V${s * 1.5}L0 ${s}Z`} fill={hot ? C.coral : 'rgba(233,237,251,0.12)'} />
      <path d={`M${2 * s} 0L${s} ${s / 2}V${s * 1.5}L${2 * s} ${s}Z`} fill={hot ? '#c9443a' : 'rgba(233,237,251,0.06)'} />
    </g>
  )
  return (
    <Frame id="pack">
      {cube(260, 200, 60)}
      {cube(380, 200, 60)}
      {cube(320, 170, 60, true)}
      {cube(320, 230, 60)}
      {cube(440, 230, 60)}
      {cube(380, 140, 60)}
      <path d="M140 120C200 120 230 160 280 180M660 110C600 110 560 150 510 170M650 320C590 320 560 290 520 270" stroke={C.soft} strokeWidth="1.5" fill="none" strokeDasharray="4 6" />
      <circle cx="140" cy="120" r="8" fill={C.coral} />
      <circle cx="660" cy="110" r="8" fill={C.mist} />
      <circle cx="650" cy="320" r="8" fill={C.soft} />
    </Frame>
  )
}

function Flow() {
  const nodes = [
    [120, 200],
    [300, 110],
    [300, 290],
    [500, 200],
    [680, 200],
  ]
  return (
    <Frame id="flow">
      <path
        d="M170 200C230 200 230 110 260 110M170 200C230 200 230 290 260 290M340 110C420 110 420 200 460 200M340 290C420 290 420 200 460 200M540 200H640"
        stroke={C.soft}
        strokeWidth="2"
        fill="none"
      />
      {nodes.map(([x, y], i) => (
        <g key={i} transform={`translate(${x - 50} ${y - 28})`}>
          <rect width="100" height="56" rx="16" fill={i === 3 ? C.coral : 'rgba(233,237,251,0.08)'} stroke={i === 3 ? 'none' : C.line} />
          <rect x="16" y="18" width="50" height="6" rx="3" fill={i === 3 ? '#0c1940' : C.mist} opacity="0.8" />
          <rect x="16" y="30" width="34" height="6" rx="3" fill={i === 3 ? '#0c1940' : C.dim} opacity="0.6" />
        </g>
      ))}
      <circle cx="400" cy="155" r="5" fill={C.coral} />
      <circle cx="590" cy="200" r="5" fill={C.mist} />
    </Frame>
  )
}

function Ideas() {
  const dots = [
    [140, 120, 26],
    [210, 90, 14],
    [190, 170, 18],
    [120, 260, 20],
    [230, 250, 12],
    [170, 320, 15],
    [260, 160, 10],
  ]
  return (
    <Frame id="ideas">
      {dots.map(([x, y, r], i) => (
        <g key={i}>
          <path d={`M${x} ${y}C${x + 160} ${y} 380 200 520 200`} stroke={C.line} fill="none" strokeWidth="1.2" />
          <circle cx={x} cy={y} r={r} fill={i % 3 === 0 ? C.soft : 'rgba(233,237,251,0.25)'} />
        </g>
      ))}
      <circle cx="560" cy="200" r="54" fill={C.coral} />
      <path d="M545 186a15 15 0 1 1 30 0c0 9-8 12-8 20h-14c0-8-8-11-8-20zM553 214h14" stroke="#0c1940" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M614 200H700" stroke={C.soft} strokeWidth="2" />
      <rect x="700" y="176" width="70" height="48" rx="12" fill="rgba(233,237,251,0.1)" stroke={C.line} />
    </Frame>
  )
}

function Claims() {
  return (
    <Frame id="claims">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${140 + i * 22} ${70 + i * 18}) rotate(${-6 + i * 4})`}>
          <rect width="190" height="250" rx="12" fill={i === 2 ? '#f3f5fd' : 'rgba(233,237,251,0.18)'} />
          {i === 2 &&
            [0, 1, 2, 3, 4].map((j) => (
              <g key={j}>
                <rect x="20" y={30 + j * 34} width="90" height="7" rx="3.5" fill="#16295e" opacity="0.6" />
                <rect x="140" y={30 + j * 34} width="30" height="7" rx="3.5" fill="#16295e" opacity="0.35" />
              </g>
            ))}
        </g>
      ))}
      <g transform="translate(250 300) rotate(-14)">
        <circle r="38" fill="none" stroke={C.coral} strokeWidth="4" />
        <path d="M-16 0l10 11 22-24" stroke={C.coral} strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(470 200)">
        <path d="M0 0H260" stroke={C.line} strokeWidth="2" />
        <path d="M0 0H150" stroke={C.coral} strokeWidth="3" />
        {[0, 75, 150, 260].map((x, i) => (
          <circle key={x} cx={x} cy="0" r="11" fill={i < 3 ? C.coral : '#0c1940'} stroke={i < 3 ? 'none' : C.soft} strokeWidth="2" />
        ))}
      </g>
    </Frame>
  )
}

function Risk() {
  return (
    <Frame id="risk">
      <g transform="translate(130 60)">
        {Array.from({ length: 25 }).map((_, k) => {
          const r = Math.floor(k / 5)
          const c = k % 5
          const score = (4 - r + c) / 8
          const fill = score > 0.75 ? C.coral : score > 0.5 ? C.soft : `rgba(233,237,251,${0.08 + score * 0.25})`
          return <rect key={k} x={c * 58} y={r * 58} width="50" height="50" rx="10" fill={fill} />
        })}
      </g>
      <g transform="translate(580 120)" stroke={C.mist} strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M0 0V170M-60 20H60M-40 170H40" />
        <path d="M-60 20L-85 90H-35ZM60 20L35 70H85Z" stroke={C.soft} />
        <circle cx="0" cy="0" r="7" fill={C.coral} stroke="none" />
      </g>
    </Frame>
  )
}

function Bank() {
  return (
    <Frame id="bank">
      <rect x="110" y="120" width="200" height="124" rx="18" fill={C.coral} />
      <rect x="130" y="210" width="90" height="8" rx="4" fill="#0c1940" opacity="0.6" />
      <rect x="490" y="160" width="200" height="124" rx="18" fill="rgba(233,237,251,0.14)" stroke={C.line} />
      <rect x="510" y="250" width="90" height="8" rx="4" fill={C.mist} opacity="0.6" />
      <path d="M310 150C380 60 440 60 490 170" stroke={C.soft} strokeWidth="2.5" fill="none" strokeDasharray="6 8" />
      <path d="M478 156l12 14 6-18" stroke={C.soft} strokeWidth="2.5" fill="none" />
      <g transform="translate(110 290)">
        {[0, 1].map((i) => (
          <rect key={i} y={i * 26} width={580 - i * 120} height="12" rx="6" fill="rgba(233,237,251,0.12)" />
        ))}
      </g>
    </Frame>
  )
}

export default function ProjectArt({ art }: { art: Project['art'] }) {
  switch (art) {
    case 'interview':
      return <Interview />
    case 'lens':
      return <Lens />
    case 'pack':
      return <Pack />
    case 'flow':
      return <Flow />
    case 'ideas':
      return <Ideas />
    case 'claims':
      return <Claims />
    case 'risk':
      return <Risk />
    case 'bank':
      return <Bank />
  }
}
