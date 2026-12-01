import { SOFT, shadeOf, lightOf } from '../../shared/design/soft'
import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Actor, ActorSide, sideHand, type SidePose, CORAL, Check, Cross, Glow, Ground, INK, LEAF, Label, Pop, SKIN, SUN, TEAL, WATER, Cup, G } from '../../shared/art-kit'

import { BLUE, GRAY, GREEN, LILAC, ORANGE, PINK, WOOD } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'

/* Lengan kanan dilipat di siku, tangan menutup mulut (koordinat tubuh Actor: pinggul 0,0). */
function SneezeArm() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M21 -44 L38 -30 L-8 -62" stroke={CORAL} strokeWidth={16} />
      <path d="M21 -44 L38 -30 L-8 -62" stroke={shadeOf(CORAL)} strokeWidth={3} opacity={0.35} transform="translate(3 0)" />
      <circle cx={-10} cy={-62} r={11} fill={SKIN} />
    </g>
  )
}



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


function Icon({ k, x, y, s = 1 }: { k: string; x: number; y: number; s?: number }) {
  switch (k) {
    case 'rice':
      return <G x={x} y={y} s={s}><path d="M-44 -4 H44 Q40 44 0 44 Q-40 44 -44 -4Z" fill="#fff" stroke="#D8DDF2" strokeWidth="4" /><path d="M-36 -4 Q0 -50 36 -4Z" fill="#fff" stroke="#D8DDF2" strokeWidth="3" /></G>
    case 'bread':
      return <G x={x} y={y} s={s}><rect x="-44" y="-26" width="88" height="56" rx="26" fill="#E8B26A" /><path d="M-20 -22 V26 M4 -24 V28 M26 -20 V24" stroke="#C98F58" strokeWidth="4" strokeLinecap="round" /></G>
    case 'corn':
      return <G x={x} y={y} s={s} r={-20}><ellipse rx="22" ry="48" fill={SUN} />{[-24, -8, 8, 24].map((cy) => <path key={cy} d={`M-16 ${cy} H16`} stroke="#E5A92C" strokeWidth="3" />)}<path d="M-6 50 Q-30 20 -18 -4 Q-4 20 0 50Z M6 50 Q30 20 18 -4 Q4 20 0 50Z" fill={LEAF} /></G>
    case 'potato':
      return <G x={x} y={y} s={s}><ellipse rx="42" ry="30" fill="#C9966B" /><circle cx="-14" cy="-6" r="3" fill="#8A5A34" /><circle cx="12" cy="8" r="3" fill="#8A5A34" /><circle cx="18" cy="-10" r="3" fill="#8A5A34" /></G>
    case 'fish':
      return <G x={x} y={y} s={s}><ellipse rx="36" ry="22" fill={LILAC} /><path d="M30 0 L56 -22 V22Z" fill={LILAC} /><circle cx="-18" cy="-4" r="4" fill={INK} /></G>
    case 'egg':
      return <G x={x} y={y} s={s}><path d="M-44 4 Q-40 -34 -4 -32 Q40 -40 44 -2 Q46 36 6 36 Q-44 40 -44 4Z" fill="#fff" stroke="#D8DDF2" strokeWidth="3" /><circle cx="2" cy="0" r="16" fill={SUN} /></G>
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
      return <G x={x} y={y} s={s}><rect x="-3" y="10" width="6" height="42" fill="#fff" stroke="#D8DDF2" strokeWidth="2" /><circle cy="-14" r="30" fill={LILAC} /><path d="M0 -14 m-20 0 a20 20 0 1 1 20 20 a12 12 0 1 1 -12 -12" fill="none" stroke="#fff" strokeWidth="5" /></G>
    case 'fly':
      return <G x={x} y={y} s={s}><ellipse cx="-16" cy="-14" rx="20" ry="11" fill="#E8F1FA" stroke="#CBEBF4" strokeWidth="2" /><ellipse cx="16" cy="-14" rx="20" ry="11" fill="#E8F1FA" stroke="#CBEBF4" strokeWidth="2" /><ellipse rx="14" ry="20" fill={INK} /></G>
    case 'plate':
      return <G x={x} y={y} s={s}><ellipse rx="52" ry="26" fill="#fff" stroke="#D8DDF2" strokeWidth="4" /><ellipse rx="34" ry="16" fill="#F7F1E4" /></G>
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
            <path d="M40 250 Q200 120 360 250 Q200 380 40 250Z" fill="#fff" stroke="#D8DDF2" strokeWidth="6" />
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

/** Bayangan di tanah yang mengecil saat tokoh naik. Tetap di tanah, tidak ikut melompat. */
function HopShadow({ x, y, rx, dur, delay = 0 }: { x: number; y: number; rx: number; dur: number; delay?: number }) {
  return (
    <motion.ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={rx * 0.14}
      fill={SOFT.floor}
      animate={{ rx: [rx, rx * 0.6, rx], opacity: [0.6, 0.3, 0.6] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

/** Dua pose yang bergantian (seperti buku bergerak). */
function Flip({ a, b, dur = 0.7 }: { a: ReactNode; b: ReactNode; dur?: number }) {
  const step = { duration: dur, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: 'linear' as const }
  return (
    <>
      <motion.g animate={{ opacity: [1, 1, 0, 0] }} transition={step}>{a}</motion.g>
      <motion.g animate={{ opacity: [0, 0, 1, 1] }} transition={step}>{b}</motion.g>
    </>
  )
}

/** Panah yang bergerak utuh (batang dan kepala). dir 1 = ke kanan, -1 = ke kiri. */
function Arrow({ x, y, len = 70, dir = 1 }: { x: number; y: number; len?: number; dir?: 1 | -1 }) {
  return (
    <motion.g animate={{ x: [0, 12 * dir, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
      <g transform={`translate(${x} ${y}) scale(${dir} 1)`} fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M0 0 H${len}`} />
        <path d={`M${len - 20} -18 L${len} 0 L${len - 20} 18`} />
      </g>
    </motion.g>
  )
}

/* Pose tampak samping (menghadap kanan) untuk gerak dasar. */
const RUN_A: SidePose = { bend: 10, hipN: 55, kneeN: 95, hipF: -12, kneeF: 14, shN: -40, elN: 85, shF: 60, elF: 75 }
const RUN_B: SidePose = { bend: 10, hipN: -12, kneeN: 14, hipF: 55, kneeF: 95, shN: 60, elN: 75, shF: -40, elF: 85 }
const HOP: SidePose = { bend: 4, hipN: 40, kneeN: 95, hipF: 0, kneeF: 4, shN: 85, elN: 40, shF: -35, elF: 30 }
const LEAP: SidePose = { bend: 6, hipN: 30, kneeN: 55, hipF: 22, kneeF: 55, shN: 96, elN: 34, shF: 88, elF: 40 }
const BOW: SidePose = { bend: 75, nod: -12, shN: 72, shF: 66, elN: 5, elF: 5 }
const SQUAT: SidePose = { bend: 22, hipN: 85, kneeN: 125, hipF: 80, kneeF: 125, shN: 72, elN: 12, shF: 66, elF: 14 }

function Move({ c }: { c: string }) {
  switch (c) {
    case 'run':
      return (
        <g>
          <Ground />
          <g stroke={SOFT.white.deep} strokeWidth="6" strokeLinecap="round">
            <line x1="40" y1="300" x2="96" y2="300" />
            <line x1="56" y1="336" x2="112" y2="336" />
            <line x1="40" y1="372" x2="96" y2="372" />
          </g>
          <Pop delay={0.1}>
            <ellipse cx="214" cy="480" rx="60" ry="8" fill={SOFT.floor} opacity="0.55" />
            <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 0.35, repeat: Infinity, ease: 'easeOut' }}>
              <Flip dur={0.7} a={<ActorSide x={210} y={404} s={1.62} shirt={CORAL} shadow={false} {...RUN_A} />} b={<ActorSide x={210} y={404} s={1.62} shirt={CORAL} shadow={false} {...RUN_B} />} />
            </motion.g>
          </Pop>
        </g>
      )
    case 'jump':
      return (
        <g>
          <Ground />
          <HopShadow x={104} y={480} rx={46} dur={0.8} />
          <HopShadow x={300} y={480} rx={46} dur={1.1} />
          <motion.g animate={{ y: [0, -34, 0] }} transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}>
            <ActorSide x={98} y={412} s={1.3} shirt={CORAL} shadow={false} grounded={false} {...HOP} />
          </motion.g>
          <motion.g animate={{ y: [0, -56, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}>
            <ActorSide x={294} y={400} s={1.3} who="girl" shirt={TEAL} shadow={false} grounded={false} {...LEAP} />
          </motion.g>
          <Label x={100} y={120} text="1 kaki" size={22} color={SOFT.eye} />
          <Label x={300} y={120} text="2 kaki" size={22} color={SOFT.eye} />
        </g>
      )
    case 'bend':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <ActorSide x={96} y={412} s={1.32} who="girl" shirt={LILAC} {...BOW} />
          </Pop>
          <Pop delay={0.3}>
            <ActorSide x={290} y={412} s={1.32} shirt={ORANGE} {...SQUAT} />
          </Pop>
          <Label x={110} y={150} text="membungkuk" size={20} color={SOFT.eye} />
          <Label x={296} y={150} text="menekuk" size={20} color={SOFT.eye} />
        </g>
      )
    case 'swing':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Flip
              dur={1.4}
              a={<Actor x={200} y={408} s={1.56} shirt={PINK} tilt={-8} armL={60} armR={130} />}
              b={<Actor x={200} y={408} s={1.56} shirt={PINK} tilt={8} armL={130} armR={60} />}
            />
          </Pop>
          <motion.path d="M90 170 Q200 90 310 170" fill="none" stroke={CORAL} strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" opacity="0.6" />
        </g>
      )
    default:
      return <Push />
  }
}

/** Kardus: dasar kayu, sisi kanan lebih gelap, tutup lebih terang. */
function Box({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={shadeOf(WOOD)} />
      <rect x={x} y={y} width={w * 0.72} height={h} rx="8" fill={WOOD} />
      <rect x={x} y={y} width={w} height="14" rx="6" fill={lightOf(WOOD)} />
    </g>
  )
}

const PUSH: SidePose = { bend: 16, hipN: 24, kneeN: 22, hipF: -34, kneeF: 6, shN: 66, elN: 0, shF: 62, elF: 4 }
const PULL: SidePose = { bend: -16, hipN: 30, kneeN: 14, hipF: -12, kneeF: 4, shN: 92, elN: 14, shF: 88, elF: 18 }

/** Mendorong: tangan menempel di kardus, badan condong ke depan. Menarik: tangan memegang tali, badan condong ke belakang. Tampak samping. */
function Push({ pull = false, s = 1 }: { pull?: boolean; s?: number }) {
  const pose = pull ? PULL : PUSH
  const ax = pull ? 104 : 120
  const hand = sideHand({ x: ax, y: 412, s: 1.42, ...pose })
  const boxX = pull ? 262 : hand[0] - 2
  return (
    <g transform={`scale(${s})`}>
      <Ground />
      <Pop delay={0.3}>
        <ellipse cx={boxX + 56} cy="478" rx="64" ry="8" fill={SOFT.floor} opacity="0.5" />
        {pull ? <Box x={boxX} y={396} w={110} h={82} /> : <Box x={boxX} y={380} w={116} h={98} />}
      </Pop>
      {pull && <path d={`M${hand[0] + 4} ${hand[1]} Q${(hand[0] + boxX) / 2} ${hand[1] + 30} ${boxX + 2} 430`} fill="none" stroke={shadeOf(WOOD)} strokeWidth="5" strokeLinecap="round" />}
      <Pop delay={0.1}>
        <ActorSide x={ax} y={412} s={1.42} shirt={pull ? CORAL : TEAL} who={pull ? 'boy' : 'girl'} {...pose} />
      </Pop>
      {pull ? <Arrow x={360} y={350} len={80} dir={-1} /> : <Arrow x={boxX + 34} y={330} len={64} />}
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
          <Pop delay={0.1}>
            <Actor x={170} y={413} s={1.56} armL={20} armR={-12} shirt={CORAL}>
              <SneezeArm />
            </Actor>
          </Pop>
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
            <Pop delay={0.1}><Actor x={140} y={413} s={1.56} armR={150} armL={10} shirt={TEAL} /></Pop>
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
          <Pop delay={0.1}><Actor x={200} y={433} s={1.39} armL={30} armR={30} shirt="#fff" /></Pop>
          <Pop delay={0.1}><path d="M120 60 H280 L260 100 H140Z" fill={GRAY} stroke="#BCD0D9" strokeWidth="4" strokeLinejoin="round" /></Pop>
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
              <rect x="-40" y="-8" width="80" height="16" rx="8" fill={GRAY} stroke="#BCD0D9" strokeWidth="3" />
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



export const indonesiaArt: ArtEntry[] = [{ prefixes: ['ind'], Component: ({ b, c }: ArtProps) => <IdArt b={b ?? ''} c={c ?? ''} /> }]
