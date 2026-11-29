import { type ReactNode } from 'react'
import { EngArt } from './ArtEng'
import { MiscArt } from './ArtMisc'
import { IdSrArt } from './ArtId'
import { TahArt, MatArt } from './ArtTM'
import { ArArt } from './ArtAr'
import { motion } from 'motion/react'
import { pop } from '../lib/motion'
import { Ark, Bubble, CORAL, Check, Clock, Cloud, Cross, Flame, Garden, Glow, Ground, Heart, House, INK, LEAF, Label, Mound, Person, Pop, SKIN, SUN, Shoe, Sun, TEAL, Tree, WATER, Waves, type Pt } from './artkit'

/* ------------------------------------------------------------------ pose */

interface Pose {
  head: Pt
  sh: Pt
  hip: Pt
  knee: Pt
  foot: Pt
  elbow: Pt
  hand: Pt
}

const POSES: Record<string, Pose> = {
  berdiri: { head: [200, 108], sh: [200, 168], hip: [200, 288], knee: [200, 368], foot: [196, 436], elbow: [202, 232], hand: [204, 290] },
  takbir: { head: [200, 108], sh: [200, 168], hip: [200, 288], knee: [200, 368], foot: [196, 436], elbow: [236, 208], hand: [250, 142] },
  sedekap: { head: [200, 108], sh: [200, 168], hip: [200, 288], knee: [200, 368], foot: [196, 436], elbow: [238, 232], hand: [210, 212] },
  ruku: { head: [338, 268], sh: [272, 274], hip: [150, 288], knee: [150, 368], foot: [146, 436], elbow: [214, 326], hand: [158, 356] },
  sujud: { head: [326, 408], sh: [268, 380], hip: [180, 340], knee: [222, 432], foot: [100, 436], elbow: [262, 420], hand: [300, 436] },
  duduk: { head: [176, 228], sh: [172, 290], hip: [166, 396], knee: [240, 432], foot: [104, 436], elbow: [198, 352], hand: [228, 408] },
}

const SPR = { type: 'spring', stiffness: 120, damping: 17 } as const

function Seg({ a, b, w, color }: { a: Pt; b: Pt; w: number; color: string }) {
  return (
    <motion.line
      initial={false}
      animate={{ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }}
      transition={SPR}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  )
}

function PoseFigure({ name, pause }: { name: string; pause: boolean }) {
  const p = POSES[name] ?? POSES.berdiri
  const cap: Pt = [p.head[0] - 2, p.head[1] - 22]
  return (
    <g>
      {/* sajadah */}
      <rect x="30" y="438" width="340" height="22" rx="11" fill={CORAL} />
      <rect x="46" y="446" width="308" height="6" rx="3" fill="#fff" opacity="0.5" />
      {/* kiblat */}
      <g transform="translate(332 56)">
        <rect x="-26" y="-26" width="52" height="52" rx="6" fill={INK} />
        <rect x="-26" y="-12" width="52" height="8" fill={SUN} />
        <Label x={0} y={52} text="kiblat" size={16} color={INK} weight={600} />
      </g>
      <Seg a={p.hip} b={p.knee} w={34} color="#2E3F73" />
      <Seg a={p.knee} b={p.foot} w={30} color="#2E3F73" />
      <motion.line initial={false} animate={{ x1: p.foot[0], y1: p.foot[1] + 6, x2: p.foot[0] + 36, y2: p.foot[1] + 6 }} transition={SPR} stroke={SKIN} strokeWidth={14} strokeLinecap="round" />
      <Seg a={p.hip} b={p.sh} w={56} color={TEAL} />
      <Seg a={p.sh} b={p.elbow} w={24} color={TEAL} />
      <Seg a={p.elbow} b={p.hand} w={22} color={TEAL} />
      <motion.circle initial={false} animate={{ cx: p.hand[0], cy: p.hand[1] }} transition={SPR} r={13} fill={SKIN} />
      <motion.circle initial={false} animate={{ cx: p.head[0], cy: p.head[1] }} transition={SPR} r={38} fill={SKIN} />
      <motion.ellipse initial={false} animate={{ cx: cap[0], cy: cap[1] }} transition={SPR} rx={34} ry={16} fill={INK} />
      {pause && (
        <Pop delay={0.2}>
          <g transform="translate(72 118)">
            <circle r="34" fill="#fff" />
            <rect x="-14" y="-16" width="9" height="32" rx="3" fill={CORAL} />
            <rect x="5" y="-16" width="9" height="32" rx="3" fill={CORAL} />
          </g>
        </Pop>
      )}
    </g>
  )
}

/* ----------------------------------------------------------------- waktu */

const STATIONS = [
  { name: 'Subuh', n: 2, color: '#8FA9E6', ink: '#fff', t: 0.05 },
  { name: 'Dzuhur', n: 4, color: SUN, ink: INK, t: 0.3 },
  { name: 'Ashar', n: 4, color: '#FF9F3D', ink: INK, t: 0.52 },
  { name: 'Maghrib', n: 3, color: CORAL, ink: '#fff', t: 0.76 },
  { name: 'Isya', n: 4, color: '#5B6BC0', ink: '#fff', t: 0.97 },
]

function arc(t: number): Pt {
  const u = 1 - t
  return [u * u * 30 + 2 * u * t * 200 + t * t * 370, u * u * 360 + 2 * u * t * 60 + t * t * 360]
}

function Times({ active }: { active: number | null }) {
  return (
    <g>
      <path d="M30 360 Q200 60 370 360" fill="none" stroke={INK} strokeOpacity="0.25" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      <rect x="-80" y="372" width="560" height="200" fill={LEAF} opacity="0.9" />
      {STATIONS.map((s, k) => {
        const [x, y] = arc(s.t)
        const on = active === null || active === k
        return (
          <motion.g
            key={s.name}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: on ? 1 : 0.35, scale: active === k ? 1.35 : 1 }}
            transition={{ ...pop, delay: active === null ? 0.1 + k * 0.1 : 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            {active === k && <Glow x={x} y={y} r={52} color={s.color} />}
            <circle cx={x} cy={y} r={30} fill={s.color} />
            <text x={x} y={y + 11} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="32" fill={s.ink}>
              {s.n}
            </text>
            <Label x={x} y={y + 62} text={s.name} size={19} />
          </motion.g>
        )
      })}
    </g>
  )
}

/* ------------------------------------------------------------------ Quran */

function Quran() {
  return (
    <g transform="translate(200 270)">
      <Glow x={0} y={0} r={150} />
      <path d="M-150 -90 Q-75 -120 0 -80 V100 Q-75 60 -150 90Z" fill="#fff" />
      <path d="M150 -90 Q75 -120 0 -80 V100 Q75 60 150 90Z" fill="#F4F0E6" />
      <path d="M-150 90 Q-75 60 0 100 Q75 60 150 90 V112 Q75 82 0 122 Q-75 82 -150 112Z" fill={TEAL} />
      {[-50, -22, 6, 34].map((y) => (
        <g key={y} stroke={INK} strokeOpacity="0.28" strokeWidth="6" strokeLinecap="round">
          <line x1="-120" y1={y - 6} x2="-26" y2={y + 4} />
          <line x1="26" y1={y + 4} x2="120" y2={y - 6} />
        </g>
      ))}
      <circle cx="0" cy="-130" r="14" fill={SUN} />
    </g>
  )
}

/* ------------------------------------------------------------------ Adam */

function Hourglass() {
  return (
    <g transform="translate(200 260)">
      <Glow x={0} y={0} r={140} color="#fff" />
      <rect x="-80" y="-130" width="160" height="16" rx="8" fill={INK} />
      <rect x="-80" y="114" width="160" height="16" rx="8" fill={INK} />
      <path d="M-62 -114 H62 L8 0 L62 114 H-62 L-8 0Z" fill="#fff" opacity="0.8" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <motion.path
        d="M-48 -100 H48 L6 -6 H-6Z"
        fill={SUN}
        animate={{ scaleY: [1, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        style={{ transformBox: 'fill-box', transformOrigin: 'top' }}
      />
      <path d="M-50 108 Q0 50 50 108Z" fill={SUN} />
      <motion.line x1="0" y1="-4" x2="0" y2="80" stroke={SUN} strokeWidth="5" strokeDasharray="6 8" animate={{ strokeDashoffset: [0, -28] }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
    </g>
  )
}

function Orbs({ bow = false }: { bow?: boolean }) {
  const pts: Pt[] = [
    [80, 330],
    [140, 270],
    [260, 270],
    [320, 330],
    [200, 230],
  ]
  return (
    <g>
      <Glow x={200} y={340} r={90} />
      <Mound x={200} y={420} s={1.1} />
      {pts.map(([x, y], k) => (
        <motion.g
          key={k}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: bow ? [0, 18, 0] : 0 }}
          transition={{
            opacity: { duration: 0.3, delay: 0.1 * k },
            y: bow ? { duration: 2.4, repeat: Infinity, delay: 0.1 * k, ease: 'easeInOut' } : { ...pop, delay: 0.1 * k },
          }}
        >
          <circle cx={x} cy={y - 40} r="34" fill="#fff" opacity="0.5" />
          <circle cx={x} cy={y - 40} r="20" fill="#fff" />
          <path d={`M${x - 20} ${y - 46} q-28 -22 -26 6 q14 10 26 4Z M${x + 20} ${y - 46} q28 -22 26 6 q-14 10 -26 4Z`} fill="#fff" opacity="0.8" />
        </motion.g>
      ))}
      <Label x={200} y={90} text="penghormatan" size={26} />
    </g>
  )
}

function Names() {
  const icons = [
    <circle key="s" cx="0" cy="0" r="22" fill={SUN} />,
    <path key="m" d="M-6 -24 A24 24 0 1 0 22 10 A20 20 0 1 1 -6 -24Z" fill="#8FA9E6" />,
    <path key="w" d="M0 -26 C20 -2 22 14 0 26 C-22 14 -20 -2 0 -26Z" fill={WATER} />,
    <g key="t">
      <rect x="-5" y="2" width="10" height="24" fill="#8A5A34" />
      <circle cx="0" cy="-8" r="20" fill={LEAF} />
    </g>,
  ]
  return (
    <g>
      <g transform="translate(200 250)">
        <rect x="-150" y="-150" width="300" height="300" rx="32" fill="#fff" />
        <path d="M0 -150 V150" stroke={INK} strokeOpacity="0.12" strokeWidth="4" />
      </g>
      {icons.map((ic, k) => (
        <Pop key={k} delay={0.15 + k * 0.15}>
          <g transform={`translate(${k % 2 ? 275 : 125} ${k < 2 ? 175 : 320})`}>{ic}</g>
        </Pop>
      ))}
    </g>
  )
}

function Compare() {
  return (
    <g>
      <Pop delay={0.1}>
        <Flame x={110} y={250} s={1.7} />
        <Label x={110} y={400} text="api" size={34} />
      </Pop>
      <Pop delay={0.3}>
        <Mound x={292} y={290} s={1.4} />
        <Label x={292} y={400} text="tanah" size={34} />
      </Pop>
      <Label x={200} y={110} text="Siapa lebih mulia?" size={26} color={INK} />
      <Pop delay={0.6}>
        <g transform="translate(200 232)">
          <circle r="26" fill={CORAL} />
          <path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      </Pop>
    </g>
  )
}

function Laknat() {
  return (
    <g>
      <rect x="40" y="60" width="320" height="120" rx="60" fill={LEAF} opacity="0.55" />
      <Label x={200} y={132} text="surga" size={34} color="#fff" />
      <motion.g initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...pop, delay: 0.3 }}>
        <motion.g animate={{ y: [0, 14, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          <Flame x={200} y={310} s={1.7} color="#4A3F6B" inner="#8C7BC4" />
        </motion.g>
      </motion.g>
      <path d="M200 200 V250" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M176 240 L200 268 L224 240" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function Bisik() {
  return (
    <g>
      <Pop delay={0.1}>
        <Flame x={96} y={300} s={1.5} color="#4A3F6B" inner="#8C7BC4" />
      </Pop>
      {[0, 1, 2].map((k) => (
        <motion.path
          key={k}
          d={`M${150} ${260 + k * 24} q22 -14 44 0 t44 0`}
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.25 }}
        />
      ))}
      <Pop delay={0.3}>
        <circle cx="318" cy="268" r="30" fill="#fff" opacity="0.6" />
        <circle cx="318" cy="268" r="18" fill={SUN} />
        <circle cx="318" cy="340" r="30" fill="#fff" opacity="0.6" />
        <circle cx="318" cy="340" r="18" fill="#F59FB0" />
      </Pop>
    </g>
  )
}

function Pair() {
  return (
    <g>
      <Garden />
      <Pop delay={0.1}>
        <Glow x={140} y={300} r={70} />
        <circle cx="140" cy="300" r="34" fill={SUN} />
        <Label x={140} y={392} text="Adam" size={24} />
      </Pop>
      <Pop delay={0.3}>
        <Glow x={262} y={300} r={70} color="#F59FB0" />
        <circle cx="262" cy="300" r="34" fill="#F59FB0" />
        <Label x={262} y={392} text="Hawa" size={24} />
      </Pop>
    </g>
  )
}

function Turun() {
  return (
    <g>
      <rect x="30" y="40" width="340" height="110" rx="55" fill={LEAF} opacity="0.55" />
      <Label x={200} y={106} text="surga" size={30} color="#fff" />
      <motion.g animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M200 170 V268" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M172 252 L200 284 L228 252" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <circle cx="200" cy="396" r="84" fill={WATER} />
      <path d="M150 360 q30 -26 56 -4 q-8 28 -34 28 q-14 -4 -22 -24Z M214 400 q34 -6 40 24 q-26 20 -46 4Z" fill={LEAF} />
      <Label x={200} y={500} text="bumi" size={26} />
    </g>
  )
}

/* ------------------------------------------------------------------- Nuh */

function Patung() {
  const names = ['Wadd', "Suwa'", 'Yaghuts', "Ya'uq", 'Nasr']
  return (
    <g>
      <rect x="20" y="410" width="360" height="26" rx="13" fill="#B7B1A5" />
      {names.map((n, k) => {
        const x = 52 + k * 74
        return (
          <Pop key={n} delay={0.1 + k * 0.1}>
            <rect x={x - 26} y={290} width="52" height="120" rx="12" fill="#D3CEC2" />
            <circle cx={x} cy={262} r="30" fill="#D3CEC2" />
            <rect x={x - 32} y={400} width="64" height="14" rx="6" fill="#B7B1A5" />
            <Label x={x} y={470} text={n} size={15} weight={600} />
          </Pop>
        )
      })}
      <Cloud x={110} y={110} s={1} />
      <Cloud x={290} y={160} s={0.8} />
    </g>
  )
}

function EarBlocked() {
  return (
    <g transform="translate(200 260)">
      <Glow x={0} y={0} r={140} color="#fff" />
      <path d="M-40 -110 C40 -140 110 -90 100 -10 C95 50 50 60 40 110 C30 150 -30 150 -40 100 C-48 60 -10 50 -8 20 C-6 -10 -50 -10 -40 -60" fill={SKIN} stroke="#D9A57C" strokeWidth="8" strokeLinejoin="round" />
      <path d="M40 -50 C70 -60 70 -10 46 -4 C36 0 36 20 28 30" fill="none" stroke="#D9A57C" strokeWidth="8" strokeLinecap="round" />
      <Pop delay={0.3}>
        <g transform="translate(70 90)">
          <circle r="42" fill={CORAL} />
          <path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
        </g>
      </Pop>
    </g>
  )
}

function Hina() {
  const b: { x: number; y: number; c: string }[] = [
    { x: 120, y: 190, c: '#F59FB0' },
    { x: 280, y: 260, c: '#8FA9E6' },
    { x: 150, y: 350, c: '#FF9F3D' },
  ]
  return (
    <g>
      {b.map((o, k) => (
        <Pop key={k} delay={0.1 + k * 0.2}>
          <rect x={o.x - 70} y={o.y - 40} width="140" height="80" rx="40" fill={o.c} />
          <path d={`M${o.x - 20} ${o.y + 38} l-12 30 l36 -30Z`} fill={o.c} />
          <g fill="#fff">
            <circle cx={o.x - 26} cy={o.y} r="8" />
            <circle cx={o.x} cy={o.y} r="8" />
            <circle cx={o.x + 26} cy={o.y} r="8" />
          </g>
        </Pop>
      ))}
    </g>
  )
}

function ArkScene({ stage }: { stage: number }) {
  if (stage === 0) {
    return (
      <g>
        <Sun x={316} y={90} r={28} />
        <Cloud x={90} y={100} s={0.9} />
        <path d="M-80 380 Q120 330 220 370 T480 360 V600 H-80Z" fill={LEAF} />
        <Ark x={200} y={330} s={1.35} />
      </g>
    )
  }
  return (
    <g>
      <rect x="-80" y="-80" width="560" height="660" fill="#7D8FB5" />
      <Cloud x={100} y={90} s={1.1} color="#52618A" />
      <Cloud x={290} y={130} s={1.2} color="#52618A" />
      {Array.from({ length: 14 }, (_, k) => (
        <motion.line
          key={k}
          x1={30 + k * 26}
          y1={150}
          x2={20 + k * 26}
          y2={190}
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{ y: [0, 120], opacity: [0, 1, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: (k % 5) * 0.2, ease: 'linear' }}
        />
      ))}
      <motion.g animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '200px 340px' }}>
        <Ark x={200} y={340} s={1.2} />
      </motion.g>
      <Waves y={380} />
      <Waves y={420} color="#3F7FB8" />
    </g>
  )
}

function Hewan({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="12" rx="22" ry="16" fill={c} />
      <circle cx="16" cy="-4" r="13" fill={c} />
      <circle cx="12" cy="-18" r="5" fill={c} />
      <circle cx="22" cy="-18" r="5" fill={c} />
      <circle cx="20" cy="-6" r="2.5" fill={INK} />
    </g>
  )
}

function Pairs() {
  const cols = ['#F59FB0', '#8FA9E6', '#FF9F3D']
  return (
    <g>
      <Ark x={200} y={170} s={0.9} />
      <Waves y={230} />
      {cols.map((c, k) => (
        <Pop key={c} delay={0.2 + k * 0.25}>
          <Hewan x={80 + k * 120} y={320} c={c} />
          <Hewan x={124 + k * 120} y={320} c={c} />
        </Pop>
      ))}
      <Pop delay={1}>
        <Label x={200} y={420} text="berpasangan" size={26} />
      </Pop>
    </g>
  )
}

function Selamat() {
  return (
    <g>
      <rect x="-80" y="-80" width="560" height="660" fill="#CDEAF4" />
      <Sun x={310} y={90} r={30} />
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <Ark x={200} y={300} s={1.4} />
      </motion.g>
      <Waves y={340} />
      <Waves y={390} color="#3F7FB8" />
    </g>
  )
}

function PknArt({ b, c }: { b: string; c?: string }) {
  const sky = (col: string) => <rect x="-80" y="-80" width="560" height="660" fill={col} />
  switch (b) {
    case 'house':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <House x={200} y={400} s={1.5} />
          </Pop>
          <Pop delay={0.5}>
            <Heart x={200} y={90} s={2.2} />
          </Pop>
        </g>
      )
    case 'time': {
      const i = Number(c ?? 0)
      const bg = ['#FFE9C2', '#CDEAF4', '#2B3A6B'][i]
      return (
        <g>
          {sky(bg)}
          {i === 0 && (
            <>
              <Sun x={110} y={330} r={42} />
              <Cloud x={290} y={120} s={0.9} />
            </>
          )}
          {i === 1 && (
            <>
              <Sun x={300} y={110} r={36} />
              <Cloud x={110} y={170} s={1} />
            </>
          )}
          {i === 2 && (
            <>
              <path d="M300 60 A46 46 0 1 0 340 128 A38 38 0 1 1 300 60Z" fill="#F4F0E6" />
              {[[90, 90], [150, 170], [230, 80], [340, 220], [70, 250]].map(([sx, sy], k) => (
                <motion.circle key={k} cx={sx} cy={sy} r="5" fill="#fff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: k * 0.3 }} />
              ))}
            </>
          )}
          <path d="M-80 420 Q100 390 200 410 T480 400 V600 H-80Z" fill={i === 2 ? '#2F5D4A' : LEAF} />
          <House x={200} y={440} s={1.25} />
        </g>
      )
    }
    case 'eat':
      return (
        <g>
          <rect x="-80" y="330" width="560" height="270" fill="#C98F58" />
          <Pop delay={0.1}>
            <circle cx="200" cy="300" r="120" fill="#fff" />
            <circle cx="200" cy="300" r="82" fill="#F3EEE2" />
            <circle cx="170" cy="290" r="26" fill={LEAF} />
            <circle cx="224" cy="300" r="30" fill="#FF9F3D" />
            <circle cx="198" cy="332" r="20" fill="#F8E7A4" />
          </Pop>
          <Pop delay={0.35}>
            <rect x="46" y="230" width="12" height="130" rx="6" fill="#B7B1A5" />
            <rect x="342" y="230" width="12" height="130" rx="6" fill="#B7B1A5" />
          </Pop>
          <Pop delay={0.6}>
            {[[110, 110], [170, 70], [240, 100], [300, 60]].map(([bx, by], k) => (
              <circle key={k} cx={bx} cy={by} r={18 + (k % 2) * 8} fill="#fff" stroke={WATER} strokeWidth="5" />
            ))}
          </Pop>
        </g>
      )
    case 'play':
      return (
        <g>
          <rect x="-80" y="400" width="560" height="200" fill="#F2D49B" />
          {[[130, 360, CORAL], [200, 360, SUN], [270, 360, TEAL], [165, 290, TEAL], [235, 290, CORAL], [200, 220, SUN]].map(([bx, by, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.1}>
              <rect x={Number(bx) - 33} y={Number(by) - 33} width="66" height="66" rx="10" fill={String(col)} />
            </Pop>
          ))}
          <Pop delay={0.9}>
            <circle cx="340" cy="372" r="30" fill="#8FA9E6" />
            <path d="M312 366 q28 -22 56 0" fill="none" stroke="#fff" strokeWidth="6" />
          </Pop>
        </g>
      )
    case 'clean':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <path d="M130 250 H270 L254 420 Q252 436 236 436 H164 Q148 436 146 420Z" fill={TEAL} />
            <rect x="118" y="226" width="164" height="26" rx="12" fill="#168068" />
            <rect x="180" y="206" width="40" height="20" rx="8" fill="#168068" />
          </Pop>
          <motion.g animate={{ y: [0, 60], opacity: [1, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeIn' }}>
            <path d="M150 100 l50 -14 l12 40 l-50 14Z" fill="#fff" />
          </motion.g>
          {[[90, 140], [320, 160], [300, 300]].map(([sx, sy], k) => (
            <motion.path key={k} d={`M${sx} ${Number(sy) - 14} l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z`} fill={SUN} animate={{ scale: [0.6, 1.2, 0.6] }} transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.4 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          ))}
        </g>
      )
    case 'sign':
      return (
        <g>
          <Pop delay={0.1}>
            <rect x="40" y="130" width="150" height="200" rx="28" fill={TEAL} />
            <Check x={115} y={210} r={44} color="#fff" />
            <path d="M92 210 L110 230 L142 190" fill="none" stroke={TEAL} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <Label x={115} y={300} text="boleh" size={26} color="#fff" />
          </Pop>
          <Pop delay={0.35}>
            <rect x="210" y="130" width="150" height="200" rx="28" fill={CORAL} />
            <circle cx="285" cy="210" r="44" fill="#fff" />
            <path d="M262 187 L308 233 M308 187 L262 233" stroke={CORAL} strokeWidth="12" strokeLinecap="round" />
            <Label x={285} y={300} text="tidak boleh" size={22} color="#fff" />
          </Pop>
          <rect x="-80" y="400" width="560" height="200" fill={LEAF} opacity="0.7" />
        </g>
      )
    case 'family':
      return (
        <g>
          <Ground />
          {(['ayah', 'ibu', 'kakak', 'adik'] as const).map((r, k) => (
            <Pop key={r} delay={0.1 + k * 0.15}>
              <Person x={70 + k * 86} y={420} s={1.05} role={r} />
              <Label x={70 + k * 86} y={470} text={r === 'ayah' ? 'Ayah' : r === 'ibu' ? 'Ibu' : r === 'kakak' ? 'Kakak' : 'Adik'} size={18} />
              {c === 'all' && <Check x={70 + k * 86} y={250 - (k === 0 ? 20 : 0)} r={18} />}
            </Pop>
          ))}
          <Pop delay={0.8}>
            <Heart x={200} y={110} s={2} />
          </Pop>
        </g>
      )
    case 'bed':
      return (
        <g>
          {sky('#FFE9C2')}
          <Sun x={310} y={110} r={34} />
          <rect x="-80" y="380" width="560" height="220" fill="#C98F58" />
          <Pop delay={0.1}>
            <rect x="40" y="290" width="320" height="110" rx="20" fill="#fff" />
            <rect x="40" y="340" width="320" height="70" rx="20" fill="#8FA9E6" />
            <rect x="52" y="264" width="100" height="54" rx="26" fill="#F4F0E6" />
          </Pop>
          <Pop delay={0.5}>
            <Check x={310} y={250} r={30} />
          </Pop>
        </g>
      )
    case 'door':
      return (
        <g>
          <Ground />
          <rect x="110" y="130" width="180" height="300" rx="16" fill="#8A5A34" />
          <rect x="128" y="148" width="144" height="282" rx="10" fill="#FFE9C2" />
          <rect x="60" y="430" width="280" height="22" rx="11" fill={CORAL} />
          <Pop delay={0.3}>
            <Person x={200} y={420} s={1.0} role="adik" />
          </Pop>
          <Pop delay={0.6}>
            <Bubble x={200} y={80} w={260} h={60}>
              <text x="200" y="88" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="24" fill={INK}>
                Assalamu'alaikum
              </text>
            </Bubble>
          </Pop>
        </g>
      )
    case 'study':
      return (
        <g>
          <rect x="-80" y="340" width="560" height="260" fill="#C98F58" />
          <Pop delay={0.1}>
            <path d="M60 300 Q130 270 200 300 V380 Q130 350 60 380Z" fill="#fff" />
            <path d="M340 300 Q270 270 200 300 V380 Q270 350 340 380Z" fill="#F4F0E6" />
            {[318, 336, 354].map((yy) => (
              <g key={yy} stroke={INK} strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round">
                <line x1="84" y1={yy - 6} x2="176" y2={yy + 2} />
                <line x1="224" y1={yy + 2} x2="316" y2={yy - 6} />
              </g>
            ))}
          </Pop>
          <Pop delay={0.5}>
            <rect x="130" y="180" width="60" height="60" rx="10" fill={CORAL} />
            <rect x="200" y="180" width="60" height="60" rx="10" fill={SUN} />
            <Check x={310} y={200} r={32} />
          </Pop>
        </g>
      )
    case 'talk':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={110} y={420} s={1.1} role="ibu" />
            <Person x={290} y={420} s={1.1} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={140} y={140} w={150} h={64} color="#fff">
              <Heart x={140} y={142} s={1.1} />
            </Bubble>
          </Pop>
          <Pop delay={0.7}>
            <Bubble x={270} y={220} w={150} h={64} color="#fff">
              <Heart x={270} y={222} s={1.1} color={TEAL} />
            </Bubble>
          </Pop>
        </g>
      )
    case 'benefit': {
      const items: ReactNode[] = [
        <House key="h" x={0} y={30} s={0.4} />,
        <Heart key="l" x={0} y={0} s={1.6} />,
        <g key="c" transform="scale(.42)">
          <Clock x={0} y={0} />
        </g>,
        <path key="s" d="M0 -34 L30 -22 V6 Q30 28 0 40 Q-30 28 -30 6 V-22Z" fill={TEAL} />,
        <path key="t" d="M0 -34 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3Z" fill={SUN} />,
      ]
      const pos: Pt[] = [[110, 150], [290, 150], [110, 290], [290, 290], [200, 400]]
      return (
        <g>
          <Glow x={200} y={270} r={170} />
          {items.map((it, k) => (
            <Pop key={k} delay={0.1 + k * 0.15}>
              <g transform={`translate(${pos[k][0]} ${pos[k][1]})`}>
                <circle r="62" fill="#fff" />
                {it}
              </g>
            </Pop>
          ))}
        </g>
      )
    }
    case 'messy':
      return (
        <g>
          <rect x="-80" y="360" width="560" height="240" fill="#C98F58" />
          {[[90, 400, 20, CORAL], [200, 430, -30, SUN], [300, 390, 40, TEAL], [150, 340, 15, '#8FA9E6'], [320, 450, -15, CORAL]].map(([bx, by, r, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.1}>
              <rect x={Number(bx) - 28} y={Number(by) - 28} width="56" height="56" rx="8" fill={String(col)} transform={`rotate(${r} ${bx} ${by})`} />
            </Pop>
          ))}
          <Pop delay={0.7}>
            <path d="M230 330 l40 -10 l8 32 l-40 10Z" fill="#fff" />
            <path d="M80 330 l34 -6 l8 28 l-34 8Z" fill="#fff" />
          </Pop>
          <Pop delay={0.9}>
            <Cross x={200} y={130} r={46} />
          </Pop>
        </g>
      )
    case 'quarrel':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={100} y={420} s={1.1} role="kakak" />
            <Person x={300} y={420} s={1.1} role="adik" />
          </Pop>
          {[[140, 150], [260, 190]].map(([bx, by], k) => (
            <Pop key={k} delay={0.5 + k * 0.2}>
              <Bubble x={bx} y={by} w={130} h={60} color="#F59FB0" />
              <path d={`M${bx - 30} ${by + 4} l12 -16 l10 20 l12 -20 l10 16`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </Pop>
          ))}
        </g>
      )
    case 'tooth':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <path d="M200 120 C150 90 90 120 100 200 C106 250 130 270 140 340 C146 380 170 380 176 330 C180 300 220 300 224 330 C230 380 254 380 260 340 C270 270 294 250 300 200 C310 120 250 90 200 120Z" fill="#fff" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
            <circle cx="170" cy="190" r="22" fill="#5A4A3A" />
          </Pop>
          {[0, 1, 2].map((k) => (
            <motion.path key={k} d={`M${300 + k * 14} ${90 + k * 10} l16 -10`} stroke={CORAL} strokeWidth="7" strokeLinecap="round" animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.2 }} />
          ))}
        </g>
      )
    case 'advice':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={110} y={420} s={1.2} role="ayah" />
            <Person x={290} y={420} s={1.0} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={150} y={130} w={170} h={70}>
              <text x="150" y="152" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="48" fill={CORAL}>
                !
              </text>
            </Bubble>
          </Pop>
        </g>
      )
    case 'value': {
      const i = Number(c ?? 0)
      return (
        <g>
          <Glow x={200} y={260} r={170} />
          <Pop delay={0.1}>
            {i === 0 && (
              <g transform="translate(200 260)">
                <path d="M30 -110 A110 110 0 1 0 70 70 A90 90 0 1 1 30 -110Z" fill={SUN} />
                <path d="M70 -50 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3Z" fill={SUN} />
              </g>
            )}
            {i === 1 && (
              <g>
                <Person x={120} y={400} s={1.5} role="kakak" />
                <Person x={280} y={400} s={1.2} role="adik" />
                <Heart x={200} y={170} s={2.6} />
              </g>
            )}
            {i === 2 && (
              <g>
                <path d="M200 100 L310 140 V260 Q310 350 200 400 Q90 350 90 260 V140Z" fill={TEAL} />
                <path d="M145 255 L190 300 L265 205" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {i === 3 && (
              <g>
                <Person x={200} y={420} s={1.7} role="kakak" />
                <path d="M300 150 l40 -60 l40 60 h-24 v60 h-32 v-60Z" fill={SUN} />
              </g>
            )}
          </Pop>
        </g>
      )
    }
    case 'clock':
      return (
        <g>
          <Glow x={200} y={260} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Clock x={200} y={250} s={1.6} />
          </Pop>
          <Pop delay={0.6}>
            <Check x={320} y={110} r={40} />
          </Pop>
        </g>
      )
    case 'shoes':
      return (
        <g>
          <rect x="-80" y="400" width="560" height="200" fill="#C98F58" />
          <Pop delay={0.1}>
            <rect x="60" y="250" width="280" height="14" rx="7" fill="#8A5A34" />
            <rect x="60" y="340" width="280" height="14" rx="7" fill="#8A5A34" />
            <rect x="70" y="250" width="12" height="150" fill="#8A5A34" />
            <rect x="318" y="250" width="12" height="150" fill="#8A5A34" />
          </Pop>
          <Pop delay={0.4}>
            <Shoe x={130} y={250} c={CORAL} />
            <Shoe x={240} y={250} c={CORAL} />
            <Shoe x={130} y={340} c={TEAL} />
            <Shoe x={240} y={340} c={TEAL} />
          </Pop>
          <Pop delay={0.7}>
            <rect x="90" y="120" width="70" height="90" rx="18" fill="#3F7FB8" />
            <Check x={310} y={160} r={34} />
          </Pop>
        </g>
      )
    case 'plant':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <path d="M150 360 H250 L238 430 H162Z" fill="#C0643B" />
            <path d="M200 360 V260" stroke="#3FA25E" strokeWidth="10" strokeLinecap="round" />
            <path d="M200 300 q-50 -10 -60 -60 q50 0 60 60Z M200 280 q50 -10 60 -60 q-50 0 -60 60Z" fill={LEAF} />
          </Pop>
          <motion.g animate={{ rotate: [-8, 4, -8] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '290px 150px' }}>
            <rect x="270" y="120" width="90" height="60" rx="14" fill={WATER} />
            <path d="M270 140 L220 110 L214 124 L268 160Z" fill={WATER} />
          </motion.g>
          {[0, 1, 2].map((k) => (
            <motion.circle key={k} cx={222 - k * 8} cy="140" r="6" fill="#8FC3F0" animate={{ y: [0, 110], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: k * 0.25, ease: 'easeIn' }} />
          ))}
        </g>
      )
    default:
      return null
  }
}

/* ----------------------------------------------------------------- router */

export function Art({ k, viewBox = '0 0 400 500' }: { k: string; viewBox?: string }) {
  const [a, b, c, d] = k.split(':')
  let body: ReactNode
  switch (a) {
    case 'pose':
      body = <PoseFigure name={b} pause={c === 'pause'} />
      break
    case 'times':
      body = <Times active={b === 'all' ? null : Number(b)} />
      break
    case 'quran':
      body = <Quran />
      break
    case 'hourglass':
      body = <Hourglass />
      break
    case 'garden':
      body = (
        <g>
          <Garden />
          <Pop delay={0.2}>
            <Tree x={150} y={400} s={1.2} fruit={false} />
          </Pop>
        </g>
      )
      break
    case 'adam':
      body =
        b === 'clay' ? (
          <g>
            <Cloud x={110} y={110} />
            <Mound x={200} y={360} s={2.2} />
          </g>
        ) : b === 'ruh' ? (
          <g>
            <Glow x={200} y={200} r={160} />
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <motion.line
                key={n}
                x1={200}
                y1={60}
                x2={200 + (n - 2.5) * 50}
                y2={230}
                stroke={SUN}
                strokeWidth="6"
                strokeLinecap="round"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: n * 0.15 }}
              />
            ))}
            <Mound x={200} y={380} s={2.2} />
          </g>
        ) : b === 'names' ? (
          <Names />
        ) : b === 'sujud' ? (
          <Orbs bow />
        ) : b === 'compare' ? (
          <Compare />
        ) : b === 'laknat' ? (
          <Laknat />
        ) : b === 'bisik' ? (
          <Bisik />
        ) : b === 'pair' ? (
          <Pair />
        ) : b === 'tree' ? (
          <g>
            <Garden />
            <Tree x={200} y={420} s={1.5} bitten={c === 'eaten'} />
            {c !== 'eaten' && (
              <Pop delay={0.9}>
                <g transform="translate(300 220)">
                  <circle r="30" fill="none" stroke={CORAL} strokeWidth="8" />
                  <path d="M-21 21 L21 -21" stroke={CORAL} strokeWidth="8" strokeLinecap="round" />
                </g>
              </Pop>
            )}
          </g>
        ) : (
          <Turun />
        )
      break
    case 'ar':
      body = <ArArt b={b ?? ''} c={c ?? ''} />
      break
    case 'tah':
      body = <TahArt b={b ?? ''} c={c ?? ''} />
      break
    case 'mat':
      body = <MatArt b={b ?? ''} c={c ?? ''} d={d ?? ''} />
      break
    case 'ind':
    case 'sr':
      body = <IdSrArt a={a} b={b ?? ''} c={c ?? ''} />
      break
    case 'inf':
    case 'pjok':
      body = <MiscArt a={a} b={b ?? ''} c={c ?? ''} />
      break
    case 'eng':
      body = <EngArt b={b ?? ''} c={c ?? ''} />
      break
    case 'pkn':
      body = <PknArt b={b} c={c} />
      break
    case 'nuh':
      body =
        b === 'patung' ? (
          <Patung />
        ) : b === 'ear' ? (
          <EarBlocked />
        ) : b === 'hina' ? (
          <Hina />
        ) : b === 'ark' ? (
          <ArkScene stage={Number(c ?? 0)} />
        ) : b === 'pairs' ? (
          <Pairs />
        ) : (
          <Selamat />
        )
      break
    default:
      body = null
  }
  return (
    <svg viewBox={viewBox} width="100%" height="100%" role="img" aria-hidden style={{ display: 'block', overflow: 'visible' }}>
      {body}
    </svg>
  )
}
