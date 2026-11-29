import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, CORAL, Cross, Glow, Ground, INK, Label, LEAF, Pop, SKIN, SUN, TEAL, WATER } from './artkit'
import { Actor } from './ArtMisc'

const BLUE = '#3F7FB8'
const LILAC = '#8FA9E6'
const PINK = '#F59FB0'
const ORANGE = '#FF9F3D'
const WOOD = '#C98F58'
const GRAY = '#D3DAE6'
const GREEN = '#6BBF59'

const G = ({ x, y, s = 1, r = 0, children }: { x: number; y: number; s?: number; r?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>

/* ---------------------------------------------------------------- ikon kecil */

function Germ({ x, y, s = 1, color = GREEN }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: 10 }, (_, k) => (
        <g key={k} transform={`rotate(${k * 36})`}>
          <line x1="0" y1="-30" x2="0" y2="-46" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <circle cy="-48" r="6" fill={color} />
        </g>
      ))}
      <circle r="32" fill={color} />
      <circle cx="-11" cy="-5" r="6" fill="#fff" />
      <circle cx="11" cy="-5" r="6" fill="#fff" />
      <circle cx="-11" cy="-4" r="3" fill={INK} />
      <circle cx="11" cy="-4" r="3" fill={INK} />
      <path d="M-14 14 Q0 6 14 14" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </G>
  )
}

function Hand({ x, y, s = 1, color = SKIN }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <G x={x} y={y} s={s}>
      <rect x="-34" y="-10" width="68" height="62" rx="26" fill={color} />
      {[-30, -15, 0, 15].map((fx, k) => (
        <rect key={k} x={fx - 6} y={-62 + (k === 1 || k === 2 ? -8 : 0)} width="13" height={60 + (k === 1 || k === 2 ? 8 : 0)} rx="6.5" fill={color} />
      ))}
      <rect x="22" y="-14" width="13" height="42" rx="6.5" fill={color} transform="rotate(42 28 20)" />
    </G>
  )
}

function Foot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <path d="M-26 -50 Q-30 10 -34 40 Q-30 66 0 66 Q36 66 38 34 Q40 -4 26 -20 Q10 -50 -26 -50Z" fill={SKIN} />
      {[[-24, -66, 11], [-4, -72, 9], [14, -68, 8.5], [30, -58, 8], [42, -42, 7]].map(([cx, cy, r], k) => (
        <circle key={k} cx={cx} cy={cy + 20} r={r} fill={SKIN} />
      ))}
    </G>
  )
}

const Cup = ({ x, y, color = '#fff', fill = WATER, s = 1 }: { x: number; y: number; color?: string; fill?: string; s?: number }) => (
  <G x={x} y={y} s={s}>
    <path d="M-26 -50 H26 L20 40 H-20Z" fill={color} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M-23 -22 H23 L20 36 H-20Z" fill={fill} />
  </G>
)

function Icon({ k, x, y, s = 1 }: { k: string; x: number; y: number; s?: number }) {
  switch (k) {
    case 'rice':
      return <G x={x} y={y} s={s}><path d="M-44 -4 H44 Q40 44 0 44 Q-40 44 -44 -4Z" fill="#fff" stroke={INK} strokeWidth="4" /><path d="M-36 -4 Q0 -50 36 -4Z" fill="#fff" stroke={INK} strokeWidth="3" /></G>
    case 'bread':
      return <G x={x} y={y} s={s}><rect x="-44" y="-26" width="88" height="56" rx="26" fill="#E8B26A" /><path d="M-20 -22 V26 M4 -24 V28 M26 -20 V24" stroke="#C98F58" strokeWidth="4" strokeLinecap="round" /></G>
    case 'corn':
      return <G x={x} y={y} s={s} r={-20}><ellipse rx="22" ry="48" fill={SUN} />{[-24, -8, 8, 24].map((cy) => <path key={cy} d={`M-16 ${cy} H16`} stroke="#E5A92C" strokeWidth="3" />)}<path d="M-6 50 Q-30 20 -18 -4 Q-4 20 0 50Z M6 50 Q30 20 18 -4 Q4 20 0 50Z" fill={LEAF} /></G>
    case 'potato':
      return <G x={x} y={y} s={s}><ellipse rx="42" ry="30" fill="#C9966B" /><circle cx="-14" cy="-6" r="3" fill="#8A5A34" /><circle cx="12" cy="8" r="3" fill="#8A5A34" /><circle cx="18" cy="-10" r="3" fill="#8A5A34" /></G>
    case 'fish':
      return <G x={x} y={y} s={s}><ellipse rx="36" ry="22" fill={LILAC} /><path d="M30 0 L56 -22 V22Z" fill={LILAC} /><circle cx="-18" cy="-4" r="4" fill={INK} /></G>
    case 'egg':
      return <G x={x} y={y} s={s}><path d="M-44 4 Q-40 -34 -4 -32 Q40 -40 44 -2 Q46 36 6 36 Q-44 40 -44 4Z" fill="#fff" stroke={INK} strokeWidth="3" /><circle cx="2" cy="0" r="16" fill={SUN} /></G>
    case 'chicken':
      return <G x={x} y={y} s={s} r={-30}><ellipse cy="-14" rx="26" ry="32" fill="#D58A4A" /><rect x="-6" y="10" width="12" height="40" rx="4" fill="#F2E8D0" /><circle cx="-6" cy="52" r="8" fill="#F2E8D0" /><circle cx="6" cy="52" r="8" fill="#F2E8D0" /></G>
    case 'tofu':
      return <G x={x} y={y} s={s}><rect x="-34" y="-30" width="68" height="60" rx="8" fill="#F5D88C" /><path d="M-34 -30 L-20 -42 H48 L34 -30" fill="#FBE8B0" /></G>
    case 'carrot':
      return <G x={x} y={y} s={s} r={25}><path d="M-18 -40 H18 L0 56Z" fill={ORANGE} /><path d="M-8 -42 Q-12 -62 0 -66 Q12 -62 8 -42Z" fill={LEAF} /></G>
    case 'broccoli':
      return <G x={x} y={y} s={s}><rect x="-9" y="6" width="18" height="40" rx="6" fill="#9ED36B" />{[[-22, -4], [22, -4], [0, -20], [-12, 8], [12, 8]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r="20" fill={GREEN} />)}</G>
    case 'banana':
      return <G x={x} y={y} s={s}><path d="M-46 -18 Q-6 50 46 -22 Q50 -4 34 14 Q-6 56 -50 -2Z" fill={SUN} stroke="#E5A92C" strokeWidth="3" strokeLinejoin="round" /></G>
    case 'apple':
      return <G x={x} y={y} s={s}><circle cx="-12" cy="4" r="30" fill={CORAL} /><circle cx="12" cy="4" r="30" fill={CORAL} /><path d="M0 -24 q2 -14 12 -18" stroke="#6B4A2B" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M6 -28 q18 -14 28 2 q-18 8 -28 -2Z" fill={LEAF} /></G>
    case 'orange':
      return <G x={x} y={y} s={s}><circle r="34" fill={ORANGE} /><path d="M-4 -34 q8 -14 20 -10 q-4 12 -20 10Z" fill={LEAF} /></G>
    case 'spinach':
      return <G x={x} y={y} s={s}><path d="M0 48 Q-52 8 0 -48 Q52 8 0 48Z" fill={LEAF} /><path d="M0 48 V-30" stroke="#2F7D45" strokeWidth="4" /></G>
    case 'water':
      return <Cup x={x} y={y} s={s} fill="#9FD0F0" />
    case 'milk':
      return <Cup x={x} y={y} s={s} fill="#fff" />
    case 'soda':
      return <G x={x} y={y} s={s}><rect x="-24" y="-44" width="48" height="88" rx="10" fill={CORAL} /><rect x="-24" y="-14" width="48" height="26" fill="#fff" /><ellipse cy="-44" rx="24" ry="5" fill={GRAY} /></G>
    case 'candy':
      return <G x={x} y={y} s={s}><circle r="22" fill={PINK} /><path d="M-22 0 L-48 -16 V16Z M22 0 L48 -16 V16Z" fill={LILAC} /></G>
    case 'lolly':
      return <G x={x} y={y} s={s}><rect x="-3" y="10" width="6" height="42" fill="#fff" stroke={INK} strokeWidth="2" /><circle cy="-14" r="30" fill={LILAC} /><path d="M0 -14 m-20 0 a20 20 0 1 1 20 20 a12 12 0 1 1 -12 -12" fill="none" stroke="#fff" strokeWidth="5" /></G>
    case 'fly':
      return <G x={x} y={y} s={s}><ellipse cx="-16" cy="-14" rx="20" ry="11" fill="#E8F1FA" stroke={INK} strokeWidth="2" /><ellipse cx="16" cy="-14" rx="20" ry="11" fill="#E8F1FA" stroke={INK} strokeWidth="2" /><ellipse rx="14" ry="20" fill={INK} /></G>
    case 'plate':
      return <G x={x} y={y} s={s}><ellipse rx="52" ry="26" fill="#fff" stroke={INK} strokeWidth="4" /><ellipse rx="34" ry="16" fill="#F7F1E4" /></G>
    case 'ball':
      return <G x={x} y={y} s={s}><circle r="30" fill={LILAC} /><path d="M-30 0 H30" stroke="#fff" strokeWidth="5" /></G>
    case 'dust':
      return <G x={x} y={y} s={s}><circle cx="-18" cy="6" r="20" fill="#B7B0A6" /><circle cx="12" cy="-6" r="24" fill="#CFC8BD" /><circle cx="30" cy="12" r="14" fill="#B7B0A6" /></G>
    case 'nail':
      return <G x={x} y={y} s={s}><rect x="-8" y="-30" width="16" height="50" rx="8" fill={SKIN} /><rect x="-8" y="-30" width="16" height="22" rx="8" fill="#fff" opacity="0.8" /></G>
    default:
      return null
  }
}

function Grid({ items, cols = 2, gap = 120, y0 = 250, s = 1.2, delay = 0.1 }: { items: string[]; cols?: number; gap?: number; y0?: number; s?: number; delay?: number }) {
  const rows = Math.ceil(items.length / cols)
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      {items.map((k, i) => {
        const cx = 200 + ((i % cols) - (cols - 1) / 2) * gap
        const cy = y0 + (Math.floor(i / cols) - (rows - 1) / 2) * gap
        return (
          <Pop key={k + i} delay={delay + i * 0.12}>
            <Icon k={k} x={cx} y={cy} s={s} />
          </Pop>
        )
      })}
    </g>
  )
}

const Bubble2 = ({ x, y, w, text, color = CORAL }: { x: number; y: number; w: number; text: string; color?: string }) => (
  <Pop delay={0.5}>
    <rect x={x - w / 2} y={y - 28} width={w} height="56" rx="28" fill="#fff" />
    <Label x={x} y={y + 9} text={text} size={30} color={color} />
  </Pop>
)

/* ---------------------------------------------------------------- Bahasa Indonesia */

const FOODS: Record<string, string[]> = {
  '0': ['rice', 'bread', 'corn', 'potato'],
  '1': ['fish', 'egg', 'chicken', 'tofu'],
  '2': ['carrot', 'broccoli', 'banana', 'apple', 'orange', 'spinach'],
  '3': ['water', 'milk'],
  bad: ['soda', 'candy', 'lolly', 'fly'],
}

function Syl({ c }: { c: string }) {
  const [k, v] = [c[0], c[1]]
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      <motion.g initial={{ x: -50 }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}>
        <rect x="70" y="100" width="110" height="110" rx="24" fill={CORAL} />
        <Label x={125} y={178} text={k} size={84} color="#fff" />
      </motion.g>
      <motion.g initial={{ x: 50 }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}>
        <rect x="220" y="100" width="110" height="110" rx="24" fill={TEAL} />
        <Label x={275} y={178} text={v} size={84} color="#fff" />
      </motion.g>
      <Pop delay={0.9}>
        <Label x={200} y={340} text="+" size={0} />
        <rect x="90" y="270" width="220" height="140" rx="32" fill="#fff" />
        <text x="200" y="378" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="104" fill={INK}>
          <tspan fill={CORAL}>{k}</tspan>
          <tspan fill={TEAL}>{v}</tspan>
        </text>
      </Pop>
    </g>
  )
}

function Body({ c }: { c: string }) {
  const core = (() => {
    switch (c) {
      case 'eye':
        return (
          <g>
            <path d="M40 250 Q200 120 360 250 Q200 380 40 250Z" fill="#fff" stroke={INK} strokeWidth="6" />
            <circle cx="200" cy="250" r="62" fill={BLUE} />
            <circle cx="200" cy="250" r="30" fill={INK} />
            <circle cx="216" cy="232" r="12" fill="#fff" />
          </g>
        )
      case 'ear':
        return (
          <g>
            <path d="M150 380 Q90 330 100 230 Q110 110 210 110 Q300 120 290 220 Q285 270 240 300 Q230 350 190 380 Q170 392 150 380Z" fill={SKIN} stroke="#D89B6F" strokeWidth="6" />
            <path d="M160 330 Q130 280 150 220 Q170 170 220 180 Q250 220 215 260 Q200 290 195 320" fill="none" stroke="#D89B6F" strokeWidth="8" strokeLinecap="round" />
          </g>
        )
      case 'nose':
        return (
          <g>
            <path d="M200 100 Q232 250 280 330 Q290 380 240 380 Q220 360 200 360 Q180 360 160 380 Q110 380 120 330 Q168 250 200 100Z" fill={SKIN} stroke="#D89B6F" strokeWidth="6" strokeLinejoin="round" />
            <ellipse cx="168" cy="352" rx="12" ry="9" fill="#C98B64" />
            <ellipse cx="232" cy="352" rx="12" ry="9" fill="#C98B64" />
          </g>
        )
      case 'mouth':
        return (
          <g>
            <path d="M50 250 Q200 140 350 250 Q200 400 50 250Z" fill={CORAL} />
            <path d="M80 252 Q200 205 320 252 Q200 330 80 252Z" fill="#fff" />
            <path d="M80 252 H320" stroke="#E9DCD5" strokeWidth="3" />
          </g>
        )
      case 'hand':
        return <Hand x={200} y={290} s={3} />
      default:
        return <Foot x={200} y={270} s={2.8} />
    }
  })()
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      <Pop delay={0.1}>{core}</Pop>
    </g>
  )
}

function Move({ c }: { c: string }) {
  const lines = (
    <g stroke={INK} strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round">
      <line x1="40" y1="300" x2="100" y2="300" />
      <line x1="50" y1="340" x2="110" y2="340" />
      <line x1="40" y1="380" x2="100" y2="380" />
    </g>
  )
  switch (c) {
    case 'run':
      return (
        <g>
          <Ground />
          {lines}
          <Pop delay={0.1}><Actor x={230} y={388} s={1.9} legL={-28} legR={30} armL={-40} armR={50} shirt={CORAL} tilt={6} /></Pop>
        </g>
      )
    case 'jump':
      return (
        <g>
          <Ground />
          <ellipse cx="200" cy="470" rx="60" ry="10" fill="#000" opacity="0.15" />
          <motion.g animate={{ y: [0, -50, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}>
            <Actor x={200} y={380} s={1.9} armL={150} armR={150} legL={10} legR={10} shirt={TEAL} />
          </motion.g>
        </g>
      )
    case 'bend':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={170} y={400} s={1.9} tilt={40} armL={-20} armR={-20} legL={4} legR={4} shirt={LILAC} /></Pop>
        </g>
      )
    case 'swing':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={200} y={390} s={1.9} armL={90} armR={90} shirt={PINK} /></Pop>
          <motion.path d="M70 160 Q200 60 330 160" fill="none" stroke={CORAL} strokeWidth="6" strokeLinecap="round" strokeDasharray="4 12" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />
        </g>
      )
    default:
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={120} y={398} s={1.8} armR={80} armL={80} shirt={TEAL} /></Pop>
          <rect x="230" y="400" width="90" height="70" rx="8" fill={WOOD} />
        </g>
      )
  }
}

function Push({ pull = false, s = 1 }: { pull?: boolean; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <Ground />
      <Pop delay={0.1}>
        <Actor x={110} y={392} s={1.8} armR={75} armL={pull ? 75 : 10} shirt={pull ? CORAL : TEAL} />
      </Pop>
      <Pop delay={0.3}>
        <rect x="230" y="410" width="100" height="64" rx="8" fill={WOOD} />
        <rect x="230" y="410" width="100" height="14" rx="4" fill="#A9743F" />
      </Pop>
      {pull ? (
        <>
          <path d="M166 372 Q200 392 230 430" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
          <motion.path d="M300 380 H220" stroke={CORAL} strokeWidth="9" strokeLinecap="round" animate={{ x: [0, -14, 0] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <path d="M232 362 L210 380 L232 398" fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <motion.path d="M340 380 H400" stroke={CORAL} strokeWidth="9" strokeLinecap="round" animate={{ x: [0, 12, 0] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <path d="M386 362 L408 380 L386 398" fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </g>
  )
}

function Cap({ c }: { c: string }) {
  const hl = (word: string, color = CORAL) => (
    <>
      <tspan fill={color}>{word[0]}</tspan>
      {word.slice(1)}
    </>
  )
  const T = ({ y, children, size = 44 }: { y: number; children: ReactNode; size?: number }) => (
    <text x="200" y={y} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize={size} fill={INK}>
      {children}
    </text>
  )
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      <Pop delay={0.1}>
        <rect x="30" y="120" width="340" height="260" rx="30" fill="#fff" />
      </Pop>
      <Pop delay={0.4}>
        {c === '0' && (
          <>
            <T y={190}>{hl('Aku')} rajin</T>
            <T y={250}>berolahraga</T>
            <T y={310}>setiap pagi.</T>
          </>
        )}
        {c === '1' && (
          <>
            <T y={190}>{hl('Budi')}</T>
            <T y={250}>{hl('Siti')}</T>
            <T y={310}>{hl('Ahmad')}</T>
            <T y={360} size={36}>{hl('Fatimah')}</T>
          </>
        )}
        {c === '2' && (
          <>
            <T y={190} size={34}>Kita harus</T>
            <T y={240} size={34}>bersyukur kepada</T>
            <T y={310} size={60}>{hl('Allah')} Swt.</T>
          </>
        )}
        {c === '3' && (
          <>
            <T y={210} size={150}><tspan fill={CORAL}>A</tspan></T>
            <T y={330} size={110}>a</T>
          </>
        )}
      </Pop>
    </g>
  )
}

function Punc({ c }: { c: string }) {
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      <Pop delay={0.1}>
        <circle cx="200" cy="250" r="130" fill="#fff" />
        {c === '0' && <circle cx="200" cy="300" r="26" fill={CORAL} />}
        {c === '1' && <text x="200" y="350" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="260" fill={CORAL}>?</text>}
        {c === '2' && <text x="200" y="350" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="260" fill={CORAL}>!</text>}
      </Pop>
      <Pop delay={0.5}>
        <Label x={200} y={440} text={c === '0' ? 'titik' : c === '1' ? 'tanda tanya' : 'tanda seru'} size={34} color={TEAL} />
      </Pop>
    </g>
  )
}

function IdArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'sneeze':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={170} y={395} s={1.9} armL={165} armR={30} shirt={CORAL} /></Pop>
          <Bubble2 x={290} y={150} w={150} text="Hatsyi!" />
          <Pop delay={0.9}><Check x={330} y={290} r={30} /></Pop>
        </g>
      )
    case 'germ':
      if (c === 'hide') return <Grid items={['plate', 'ball', 'dust', 'nail']} gap={125} s={1.1} />
      if (c === 'move')
        return (
          <g>
            <Ground />
            <Pop delay={0.1}><Actor x={140} y={395} s={1.9} armR={150} armL={10} shirt={TEAL} /></Pop>
            <Germ x={235} y={110} s={0.7} />
            <Germ x={300} y={200} s={0.5} />
            <Germ x={330} y={120} s={0.4} />
          </g>
        )
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Pop delay={0.1}><Germ x={200} y={260} s={3} /></Pop>
          <Pop delay={0.5}><Germ x={70} y={120} s={0.8} /><Germ x={330} y={400} s={0.9} /></Pop>
        </g>
      )
    case 'soap':
      return (
        <g>
          <Pop delay={0.1}>
            <path d="M200 90 H300 V60 H160" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="144" y="40" width="36" height="40" rx="8" fill={INK} />
          </Pop>
          {[0, 1, 2].map((k) => (
            <motion.line key={k} x1={200 + (k - 1) * 12} y1={100} x2={200 + (k - 1) * 12} y2={140} stroke={WATER} strokeWidth="6" strokeLinecap="round" animate={{ y: [0, 60], opacity: [1, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: k * 0.25 }} />
          ))}
          <Pop delay={0.3}><Hand x={160} y={340} s={1.7} /><Hand x={250} y={340} s={1.7} /></Pop>
          {[[120, 250, 16], [200, 230, 22], [290, 260, 14], [170, 290, 12], [250, 280, 18]].map(([cx, cy, r], k) => (
            <motion.circle key={k} cx={cx} cy={cy} r={r} fill="#fff" stroke="#BFDDF2" strokeWidth="3" animate={{ y: [0, -10, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.2 }} />
          ))}
        </g>
      )
    case 'bath':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={200} y={420} s={1.7} armL={30} armR={30} shirt="#fff" /></Pop>
          <Pop delay={0.1}><path d="M120 60 H280 L260 100 H140Z" fill={GRAY} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></Pop>
          {[150, 180, 210, 240, 270].map((x, k) => (
            <motion.line key={x} x1={x - 10} y1={110} x2={x - 14} y2={140} stroke={WATER} strokeWidth="5" strokeLinecap="round" animate={{ y: [0, 150], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: k * 0.18 }} />
          ))}
        </g>
      )
    case 'nailcut':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Hand x={170} y={300} s={2.2} /></Pop>
          <Pop delay={0.5}>
            <g transform="translate(300 190) rotate(-30)">
              <rect x="-40" y="-8" width="80" height="16" rx="8" fill={GRAY} stroke={INK} strokeWidth="3" />
              <rect x="-40" y="-26" width="80" height="14" rx="7" fill={TEAL} />
            </g>
            <Check x={330} y={340} r={28} />
          </Pop>
        </g>
      )
    case 'clothes':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <path d="M200 90 q0 -30 22 -34" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M70 130 L200 100 L330 130" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <path d="M80 140 L150 120 Q200 160 250 120 L320 140 L350 220 L300 250 L280 220 V400 H120 V220 L100 250 L50 220Z" fill={LILAC} />
          </Pop>
          {[[110, 330], [300, 190], [260, 350]].map(([cx, cy], k) => (
            <motion.path key={k} d={`M${cx} ${Number(cy) - 18} l5 13 l13 5 l-13 5 l-5 13 l-5 -13 l-13 -5 l13 -5Z`} fill={SUN} animate={{ scale: [0.6, 1.2, 0.6] }} transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.4 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          ))}
        </g>
      )
    case 'body':
      return <Body c={c} />
    case 'syl':
      return <Syl c={c} />
    case 'food':
      return c === 'bad' ? (
        <g>
          <Grid items={FOODS.bad} gap={125} s={1.1} />
          <Pop delay={0.8}><Cross x={200} y={250} r={48} /></Pop>
        </g>
      ) : (
        <Grid items={FOODS[c] ?? ['apple', 'carrot', 'milk', 'rice']} cols={c === '3' ? 2 : 2} gap={c === '2' ? 112 : 125} s={c === '3' ? 1.7 : 1.1} y0={c === '2' ? 250 : 250} />
      )
    case 'move':
      return <Move c={c} />
    case 'push':
      return <Push />
    case 'pull':
      return <Push pull />
    case 'cap':
      return <Cap c={c} />
    case 'punc':
      return <Punc c={c} />
    default:
      return <Grid items={['apple', 'carrot', 'milk', 'rice']} />
  }
}

/* ---------------------------------------------------------------- Seni Rupa */

const Paper = ({ x, y, s = 1, color = '#fff', r = 0 }: { x: number; y: number; s?: number; color?: string; r?: number }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-44" y="-56" width="88" height="112" rx="5" fill={color} stroke="#C7D2E4" strokeWidth="3" />
  </G>
)

const Pencil = ({ x, y, s = 1, r = 0, color = SUN }: { x: number; y: number; s?: number; r?: number; color?: string }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-9" y="-56" width="18" height="86" rx="3" fill={color} />
    <path d="M-9 30 L0 54 L9 30Z" fill={SKIN} />
    <path d="M-3.5 45 L0 54 L3.5 45Z" fill={INK} />
    <rect x="-9" y="-64" width="18" height="12" rx="3" fill={PINK} />
  </G>
)

function Scissors({ x, y, s = 1, r = 0, numbered = false }: { x: number; y: number; s?: number; r?: number; numbered?: boolean }) {
  return (
    <G x={x} y={y} s={s} r={r}>
      <path d="M-6 -4 L-32 -78 L-20 -78 L6 -4Z M6 -4 L32 -78 L20 -78 L-6 -4Z" fill={GRAY} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="-26" cy="26" r="22" fill="none" stroke={CORAL} strokeWidth="9" />
      <circle cx="26" cy="26" r="22" fill="none" stroke={TEAL} strokeWidth="9" />
      <path d="M-14 8 L6 -4 M14 8 L-6 -4" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {numbered && (
        <>
          <Label x={-26} y={36} text="1" size={26} color={CORAL} />
          <Label x={26} y={36} text="2" size={26} color={TEAL} />
        </>
      )}
    </G>
  )
}

const Brush = ({ x, y, s = 1, r = 0, color = CORAL }: { x: number; y: number; s?: number; r?: number; color?: string }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-6" y="-50" width="12" height="64" rx="5" fill={WOOD} />
    <rect x="-8" y="10" width="16" height="16" fill={GRAY} />
    <path d="M-8 26 Q0 60 8 26Z" fill={color} />
  </G>
)

const Palette = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    <path d="M-52 0 Q-56 -44 0 -46 Q56 -44 54 -4 Q52 26 22 22 Q4 20 8 36 Q-4 52 -34 40 Q-54 30 -52 0Z" fill="#F3DDB6" stroke={WOOD} strokeWidth="4" />
    {[[-30, -14, CORAL], [-6, -26, SUN], [20, -20, TEAL], [34, 0, LILAC]].map(([cx, cy, c], k) => <circle key={k} cx={Number(cx)} cy={Number(cy)} r="9" fill={String(c)} />)}
  </G>
)

const Ruler = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-60" y="-14" width="120" height="28" rx="4" fill={SUN} />
    {Array.from({ length: 9 }, (_, k) => <line key={k} x1={-50 + k * 12.5} y1={-14} x2={-50 + k * 12.5} y2={k % 2 ? -4 : 2} stroke={INK} strokeWidth="2" />)}
  </G>
)

const Eraser = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-36" y="-18" width="72" height="36" rx="8" fill={PINK} />
    <rect x="-36" y="-18" width="26" height="36" rx="8" fill={BLUE} />
  </G>
)

const Crayon = ({ x, y, s = 1, r = 0, color }: { x: number; y: number; s?: number; r?: number; color: string }) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x="-9" y="-40" width="18" height="70" rx="3" fill={color} />
    <path d="M-9 30 L0 46 L9 30Z" fill={color} />
    <rect x="-9" y="-20" width="18" height="28" fill="#fff" opacity="0.5" />
  </G>
)

const Tube = ({ x, y, s = 1, r = 0, color }: { x: number; y: number; s?: number; r?: number; color: string }) => (
  <G x={x} y={y} s={s} r={r}>
    <path d="M-16 -44 H16 L12 36 H-12Z" fill={color} />
    <rect x="-8" y="-58" width="16" height="16" rx="3" fill={GRAY} />
    <rect x="-14" y="-10" width="28" height="22" fill="#fff" opacity="0.6" />
  </G>
)

const Glue = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    <rect x="-22" y="-30" width="44" height="70" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
    <rect x="-10" y="-52" width="20" height="24" rx="6" fill={CORAL} />
    <rect x="-22" y="-8" width="44" height="26" fill={BLUE} />
  </G>
)

const LeafShape = ({ x, y, s = 1, r = 0, color = GREEN, veins = '#2F7D45' }: { x: number; y: number; s?: number; r?: number; color?: string; veins?: string }) => (
  <G x={x} y={y} s={s} r={r}>
    <path d="M0 70 Q-60 20 0 -70 Q60 20 0 70Z" fill={color} />
    <path d="M0 70 V-50 M0 30 L-26 10 M0 30 L26 10 M0 0 L-24 -20 M0 0 L24 -20 M0 -28 L-14 -40 M0 -28 L14 -40" stroke={veins} strokeWidth="4" strokeLinecap="round" fill="none" />
  </G>
)

const Cloth = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    <path d="M-48 -34 Q-24 -46 0 -34 Q24 -22 48 -34 V34 Q24 46 0 34 Q-24 22 -48 34Z" fill={LILAC} />
    <path d="M-48 0 H48 M-16 -34 V34 M16 -34 V34" stroke="#fff" strokeWidth="3" opacity="0.5" />
  </G>
)

const Board = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    <rect x="-52" y="-34" width="104" height="68" rx="6" fill={WOOD} />
    <path d="M-40 -14 Q-10 -24 20 -12 M-44 12 Q-14 20 40 10" fill="none" stroke="#A9743F" strokeWidth="3" />
  </G>
)

const Seed = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    {[[-18, -8], [8, -14], [24, 6], [-6, 14], [14, 24], [-26, 18]].map(([cx, cy], k) => <ellipse key={k} cx={cx} cy={cy} rx="9" ry="6" fill={['#7A9E3E', '#C9A24A', '#8A5A34'][k % 3]} />)}
  </G>
)

const Origami = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <G x={x} y={y} s={s}>
    <rect x="-34" y="-34" width="68" height="68" rx="4" fill={CORAL} transform="rotate(8)" />
    <path d="M-34 -34 H34 L-34 34Z" fill={SUN} transform="rotate(8)" />
  </G>
)

function Tri({ items }: { items: ReactNode[] }) {
  const cols = items.length > 4 ? 3 : 2
  const rows = Math.ceil(items.length / cols)
  const gx = cols === 3 ? 125 : 150
  return (
    <g>
      <Glow x={200} y={250} r={155} color="#fff" />
      {items.map((it, k) => (
        <Pop key={k} delay={0.1 + k * 0.12}>
          <g transform={`translate(${200 + ((k % cols) - (cols - 1) / 2) * gx - 0} ${250 + (Math.floor(k / cols) - (rows - 1) / 2) * 140}) scale(${cols === 3 ? 0.9 : 1.2})`}>{it}</g>
        </Pop>
      ))}
    </g>
  )
}

function SrArt({ b }: { b: string }) {
  switch (b) {
    case 'three':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          {[
            [70, 'Media', <Paper key="a" x={0} y={0} s={0.9} />],
            [200, 'Alat', <Pencil key="b" x={0} y={0} s={1.2} r={20} />],
            [330, 'Bahan', <Tube key="c" x={0} y={0} s={1.1} color={CORAL} />],
          ].map(([x, t, ic], k) => (
            <Pop key={k} delay={0.1 + k * 0.25}>
              <g transform={`translate(${Number(x)} 240)`}>{ic as ReactNode}</g>
              <Label x={Number(x)} y={350} text={String(t)} size={30} color={TEAL} />
            </Pop>
          ))}
        </g>
      )
    case 'media':
      return <Tri items={[<Paper key="a" x={0} y={0} s={0.9} />, <Paper key="b" x={0} y={0} s={0.9} color="#E8B26A" />, <Cloth key="c" x={0} y={0} />, <Board key="d" x={0} y={0} />]} />
    case 'tool':
      return <Tri items={[<Pencil key="a" x={0} y={0} s={0.9} r={20} />, <Eraser key="b" x={0} y={0} />, <Ruler key="c" x={0} y={0} s={0.8} r={-20} />, <Scissors key="d" x={0} y={10} s={0.8} />, <Brush key="e" x={0} y={0} s={0.9} />, <Palette key="f" x={0} y={0} />]} />
    case 'material':
      return <Tri items={[<g key="a"><Crayon x={-16} y={0} color={CORAL} r={-12} /><Crayon x={8} y={0} color={TEAL} r={4} /><Crayon x={30} y={0} color={SUN} r={18} /></g>, <g key="b"><Pencil x={-12} y={0} s={0.8} color={BLUE} r={-10} /><Pencil x={16} y={0} s={0.8} color={LEAF} r={14} /></g>, <Tube key="c" x={0} y={0} color={LILAC} />, <Glue key="d" x={0} y={0} />, <Origami key="e" x={0} y={0} />, <g key="f"><LeafShape x={-14} y={0} s={0.5} r={-20} color="#C9A24A" veins="#8A5A34" /><Seed x={30} y={10} s={0.9} /></g>]} />
    case 'dry':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Paper x={200} y={290} s={2.2} /></Pop>
          <motion.path d="M130 300 Q160 250 190 300 T250 300 T290 280" fill="none" stroke={CORAL} strokeWidth="12" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.4 }} />
          <Pop delay={0.3}><Crayon x={80} y={130} s={1.5} color={CORAL} r={-30} /><Pencil x={320} y={130} s={1.1} color={TEAL} r={30} /></Pop>
        </g>
      )
    case 'wet':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Palette x={140} y={330} s={2} /></Pop>
          <Pop delay={0.3}><Brush x={300} y={250} s={1.7} r={30} color={LILAC} /></Pop>
          <Pop delay={0.5}><Cup x={300} y={380} s={1.2} fill="#9FD0F0" /></Pop>
          <motion.circle cx={278} cy={190} r={8} fill={LILAC} animate={{ y: [0, 40], opacity: [1, 0] }} transition={{ duration: 1.2, repeat: Infinity }} />
        </g>
      )
    case 'grip':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Pencil x={200} y={260} s={3} r={25} /></Pop>
          {[[150, 'a'], [182, 'b'], [212, 'c']].map(([t], k) => (
            <Pop key={k} delay={0.5 + k * 0.2}>
              <circle cx={268 - k * 28} cy={316 - k * 14 + 20} r="26" fill={SKIN} stroke="#D89B6F" strokeWidth="4" />
              <Label x={268 - k * 28} y={316 - k * 14 + 29} text={String(k + 1)} size={26} color={CORAL} />
              {t && null}
            </Pop>
          ))}
        </g>
      )
    case 'press':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Paper x={200} y={260} s={2.6} /></Pop>
          <motion.path d="M110 210 H290" stroke="#B9C4D6" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.8 }} />
          <motion.path d="M110 320 H290" stroke={INK} strokeWidth="14" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.8 }} />
          <Label x={200} y={180} text="tipis" size={30} color={TEAL} />
          <Label x={200} y={370} text="tebal" size={30} color={CORAL} />
        </g>
      )
    case 'scissors':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Scissors x={200} y={290} s={2.6} numbered /></Pop>
        </g>
      )
    case 'cut':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><Paper x={200} y={330} s={2.2} color="#FFE9C2" /></Pop>
          <path d="M120 300 H280" stroke={CORAL} strokeWidth="5" strokeDasharray="10 10" />
          <Pop delay={0.4}><Scissors x={200} y={250} s={1.6} r={0} /></Pop>
          <motion.g animate={{ y: [0, -14, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>
            <path d="M330 150 V60 M306 86 L330 58 L354 86" fill="none" stroke={TEAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </g>
      )
    case 'collage': {
      const pieces: [number, number, string, string][] = [[110, 250, 'c', CORAL], [150, 200, 't', SUN], [200, 190, 'c', TEAL], [250, 205, 't', LILAC], [290, 250, 'c', ORANGE], [250, 295, 't', PINK], [200, 310, 'c', LEAF], [150, 300, 't', BLUE]]
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          {pieces.map(([px, py, kind, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.12}>
              {kind === 'c' ? <circle cx={px} cy={py} r="30" fill={col} /> : <path d={`M${px} ${py - 32} L${px + 32} ${py + 26} H${px - 32}Z`} fill={col} />}
            </Pop>
          ))}
          <Pop delay={1.1}><Glue x={330} y={410} s={1.1} /><LeafShape x={70} y={400} s={0.7} r={-30} /></Pop>
        </g>
      )
    }
    case 'leaf':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}><LeafShape x={110} y={200} s={1.5} r={-20} /></Pop>
          <Pop delay={0.3}><Brush x={60} y={380} s={1.4} r={-40} color={GREEN} /></Pop>
          <Pop delay={0.6}>
            <Paper x={290} y={320} s={1.9} />
            <LeafShape x={290} y={320} s={1.1} r={15} color="#9ED36B" veins="#6BBF59" />
          </Pop>
        </g>
      )
    default:
      return <rect width="1" height="1" fill={LEAF} />
  }
}

export function IdSrArt({ a, b, c }: { a: string; b: string; c: string }) {
  return a === 'sr' ? <SrArt b={b} /> : <IdArt b={b} c={c} />
}
