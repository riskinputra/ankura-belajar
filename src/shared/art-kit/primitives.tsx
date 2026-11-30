import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { pop } from '../lib/motion'
import { SOFT, tones } from '../design/soft'
import { INK, CORAL, TEAL, SUN, SKIN, EARTH, LEAF, WATER, HIJAB } from '../design/tokens'

export { INK, CORAL, TEAL, SUN, SKIN, EARTH, LEAF, WATER, HIJAB }


export type Pt = [number, number]

/* ------------------------------------------------------------ primitives */

export function Pop({ delay = 0, children, from = 0.4 }: { delay?: number; children: ReactNode; from?: number }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: from }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...pop, delay }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      {children}
    </motion.g>
  )
}

export function Glow({ x, y, r, color = SUN }: { x: number; y: number; r: number; color?: string }) {
  return (
    <motion.circle
      cx={x}
      cy={y}
      r={r}
      fill={color}
      opacity={0.3}
      animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0.18, 0.3] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    />
  )
}

export function Flame({ x, y, s = 1, color = CORAL, inner = '#FFC83D' }: { x: number; y: number; s?: number; color?: string; inner?: string }) {
  const d = 'M0 -62 C22 -32 42 -12 32 24 C26 46 8 56 0 56 C-8 56 -26 46 -32 24 C-42 -12 -14 -38 0 -62Z'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill={color} />
      <path d={d} fill={inner} transform="translate(0 16) scale(.55)" />
    </g>
  )
}

export function Mound({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-76 0 C-66 -44 -32 -60 0 -60 C32 -60 66 -44 76 0Z" fill={EARTH} />
      <circle cx="-26" cy="-22" r="5" fill="#9C6238" />
      <circle cx="18" cy="-34" r="6" fill="#9C6238" />
      <circle cx="34" cy="-12" r="4" fill="#9C6238" />
    </g>
  )
}

export function Cloud({ x, y, s = 1, color = '#fff' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <ellipse cx="0" cy="0" rx="46" ry="24" />
      <circle cx="-24" cy="-14" r="22" />
      <circle cx="14" cy="-24" r="28" />
    </g>
  )
}

export function Sun({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Glow x={x} y={y} r={r * 1.7} />
      <circle cx={x} cy={y} r={r} fill={SUN} />
    </g>
  )
}

export function Tree({ x, y, s = 1, fruit = true, bitten = false }: { x: number; y: number; s?: number; fruit?: boolean; bitten?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-14" y="-90" width="28" height="90" rx="10" fill="#8A5A34" />
      <circle cx="-44" cy="-120" r="48" fill={LEAF} />
      <circle cx="44" cy="-120" r="48" fill={LEAF} />
      <circle cx="0" cy="-158" r="56" fill="#3FA25E" />
      {fruit && (
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ ...pop, delay: 0.5 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <circle cx="-22" cy="-116" r="15" fill={CORAL} />
          <circle cx="34" cy="-138" r="15" fill={CORAL} />
          {bitten ? <circle cx="40" cy="-146" r="8" fill="#3FA25E" /> : null}
        </motion.g>
      )}
    </g>
  )
}

export function Ark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-110 0 L110 0 L84 52 Q0 66 -84 52Z" fill="#8A5A34" />
      <rect x="-62" y="-52" width="124" height="52" rx="8" fill="#C98F58" />
      <path d="M-76 -52 L0 -92 L76 -52Z" fill={CORAL} />
      <rect x="-12" y="-30" width="24" height="30" rx="6" fill="#8A5A34" />
      <rect x="-48" y="-34" width="20" height="18" rx="4" fill="#fff" />
      <rect x="28" y="-34" width="20" height="18" rx="4" fill="#fff" />
    </g>
  )
}

export function Waves({ y, color = WATER, h = 60 }: { y: number; color?: string; h?: number }) {
  return (
    <motion.path
      d={`M-160 ${y} q30 -22 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V${y + h + 200} H-160Z`}
      fill={color}
      animate={{ x: [0, -60, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export function Garden() {
  return (
    <>
      <Sun x={316} y={86} r={28} />
      <Cloud x={92} y={96} s={0.9} />
      <path d="M-80 400 Q100 340 200 380 T480 370 V600 H-80Z" fill={LEAF} />
      <path d="M-80 440 Q120 400 220 430 T480 420 V600 H-80Z" fill="#3FA25E" />
    </>
  )
}

export function Label({ x, y, text, size = 22, color = INK, weight = 700 }: { x: number; y: number; text: string; size?: number; color?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize={size} fontWeight={weight} fill={color}>
      {text}
    </text>
  )
}

/* ------------------------------------------------------------------- PKN */


import type { Role } from './characters/Person'
export type { Role }

export function Heart({ x, y, s = 1, color = CORAL }: { x: number; y: number; s?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 18 C-30 -4 -22 -30 0 -14 C22 -30 30 -4 0 18Z" fill={color} />
}

export function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-90" y="-90" width="180" height="90" rx="10" fill="#FFF3D6" />
      <path d="M-108 -86 L0 -170 L108 -86Z" fill={CORAL} />
      <rect x="-20" y="-60" width="40" height="60" rx="8" fill="#8A5A34" />
      <rect x="-76" y="-66" width="36" height="32" rx="6" fill="#CDEAF4" />
      <rect x="40" y="-66" width="36" height="32" rx="6" fill="#CDEAF4" />
    </g>
  )
}

export function Ground() {
  return <path d="M-80 420 Q100 390 200 410 T480 400 V600 H-80Z" fill={LEAF} />
}

export function Bubble({ x, y, w = 150, h = 56, color = '#fff', children }: { x: number; y: number; w?: number; h?: number; color?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={color} />
      <path d={`M${x - 14} ${y + h / 2 - 2} l-8 18 l26 -16Z`} fill={color} />
      {children}
    </g>
  )
}

/** Jam dinding. Jarum diputar dengan animateTransform supaya poros tepat di tengah (0,0). */
export function Clock({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const rim = tones('#9287CE')
  const hand = (len: number, color: string, dur: number) => (
    <g>
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${dur}s`} repeatCount="indefinite" />
      <line x1="0" y1="8" x2="0" y2={-len} stroke={color} strokeWidth="9" strokeLinecap="round" />
    </g>
  )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="94" fill={rim.shade} />
      <circle r="90" cx="-3" cy="-3" fill={rim.base} />
      <circle r="76" fill={SOFT.white.shade} />
      <circle r="73" cx="-2" cy="-2" fill={SOFT.white.base} />
      {[0, 90, 180, 270].map((d) => (
        <line key={d} x1="0" y1="-64" x2="0" y2="-54" stroke={rim.shade} strokeWidth="7" strokeLinecap="round" transform={`rotate(${d})`} />
      ))}
      {hand(50, SOFT.eye, 24)}
      {hand(34, CORAL, 120)}
      <circle r="10" fill={SOFT.eye} />
      <circle r="4" fill={rim.light} />
    </g>
  )
}

export function Check({ x, y, r = 22, color = TEAL }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={color} />
      <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.38} L${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={r * 0.28} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

export function Cross({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={CORAL} />
      <path d={`M${-r * 0.4} ${-r * 0.4} L${r * 0.4} ${r * 0.4} M${r * 0.4} ${-r * 0.4} L${-r * 0.4} ${r * 0.4}`} stroke="#fff" strokeWidth={r * 0.28} strokeLinecap="round" />
    </g>
  )
}

export function Shoe({ x, y, c = INK }: { x: number; y: number; c?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M-30 0 V-22 Q-6 -26 8 -14 L30 -10 Q36 -8 36 0Z" fill={c} />
}


/* ---- benda umum yang dipakai lebih dari satu modul ---- */

/** Bola polos. `shadow` hanya bila bola diam di lantai; bola yang melayang tanpa bayangan. */
export const Ball = ({ x, y, r = 16, color = CORAL, shadow = false }: { x: number; y: number; r?: number; color?: string; shadow?: boolean }) => {
  const t = tones(color)
  return (
    <g transform={`translate(${x} ${y})`}>
      {shadow && <ellipse cx="0" cy={r * 1.02} rx={r * 0.9} ry={r * 0.15} fill={SOFT.floor} opacity="0.5" />}
      <circle r={r} fill={t.shade} />
      <circle r={r * 0.92} cx={-r * 0.08} cy={-r * 0.08} fill={t.base} />
      <path d={`M0 ${-r} Q${-r * 0.7} 0 0 ${r} M0 ${-r} Q${r * 0.7} 0 0 ${r} M${-r} 0 H${r}`} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth={Math.max(2, r / 7)} strokeLinecap="round" />
      <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.2} ry={r * 0.12} fill="#fff" opacity="0.55" transform={`rotate(-35 ${-r * 0.4} ${-r * 0.5})`} />
    </g>
  )
}

export const Cup = ({ x, y, color = '#fff', fill = WATER, s = 1, shadow = false }: { x: number; y: number; color?: string; fill?: string; s?: number; shadow?: boolean }) => {
  const w = tones(fill)
  const glass = color === '#fff' ? SOFT.white : tones(color)
  const gBase = glass.base
  return (
    <G x={x} y={y} s={s}>
      {shadow && <ellipse cx="0" cy="46" rx="28" ry="5" fill={SOFT.floor} opacity="0.5" />}
      <path d="M-27 -50 H27 L21 42 Q20 46 16 46 H-16 Q-20 46 -21 42Z" fill={glass.shade} />
      <path d="M-27 -50 H15 L11 46 H-16 Q-20 46 -21 42Z" fill={gBase} />
      <path d="M-24 -22 H24 L21 38 Q20 42 16 42 H-16 Q-20 42 -21 38Z" fill={w.shade} />
      <path d="M-24 -22 H13 L10 42 H-16 Q-20 42 -21 38Z" fill={w.base} />
      <path d="M-18 -42 L-16 -26" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </G>
  )
}

export const G = ({ x, y, s = 1, r = 0, children }: { x: number; y: number; s?: number; r?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>
