import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { pop } from '../lib/motion'

export const INK = '#1B2A4E'
export const CORAL = '#FF6A57'
export const TEAL = '#1FA38A'
export const SUN = '#FFC83D'
export const SKIN = '#F1BE96'
export const EARTH = '#B9794B'
export const LEAF = '#4DB36B'
export const WATER = '#5B9BD5'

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

export const HIJAB = '#8E6CE0'

export type Role = 'ayah' | 'ibu' | 'kakak' | 'adik' | 'girl' | 'kakek' | 'nenek' | 'paman' | 'bibi' | 'bayi'

type Look = { shirt: string; hair: string; skin: string; h: number; style: string; cover?: string }

const LOOK: Record<Role, Look> = {
  ayah: { shirt: '#3F7FB8', hair: '#2B2B3A', skin: '#E9B58B', h: 1.08, style: 'side' },
  ibu: { shirt: '#E47F9A', hair: '#2B2B3A', skin: '#F1BE96', h: 1.0, style: 'hijab', cover: '#8E6CE0' },
  kakak: { shirt: CORAL, hair: '#3A2A24', skin: '#F1BE96', h: 0.86, style: 'spiky' },
  adik: { shirt: SUN, hair: '#4A3128', skin: '#F4C7A3', h: 0.68, style: 'bowl' },
  girl: { shirt: '#F59FB0', hair: '#3A2A24', skin: '#F1BE96', h: 0.84, style: 'pigtail' },
  kakek: { shirt: '#8C7B5A', hair: '#E6E6EA', skin: '#DDA479', h: 1.02, style: 'elder' },
  nenek: { shirt: '#7FB5A0', hair: '#E6E6EA', skin: '#EBB68C', h: 0.98, style: 'hijab', cover: '#B8A9E8' },
  paman: { shirt: '#4DB36B', hair: '#2B2B3A', skin: '#D99D72', h: 1.06, style: 'crew' },
  bibi: { shirt: '#F2B84B', hair: '#2B2B3A', skin: '#F1BE96', h: 1.0, style: 'hijab', cover: '#3FA6A6' },
  bayi: { shirt: '#FFE9C2', hair: '#4A3128', skin: '#F6CBA8', h: 0.5, style: 'tuft' },
}

const shade = (hex: string, k = 0.88) => {
  const n = parseInt(hex.slice(1), 16)
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)))
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('')}`
}

/** Kepala + wajah + rambut, titik pusat kepala di (0, -78). Dipakai Person dan Actor. */
export function Head({ look }: { look: Look }) {
  const { hair, skin, style, cover } = look
  const sk = shade(skin, 0.9)
  const hijab = style === 'hijab'
  const elder = style === 'elder'
  return (
    <g>
      {/* lapisan belakang */}
      {style === 'pigtail' && (
        <>
          <circle cx="-31" cy="-92" r="12" fill={hair} />
          <circle cx="31" cy="-92" r="12" fill={hair} />
          <path d="M-30 -80 Q-38 -60 -30 -48 Q-24 -56 -24 -70Z M30 -80 Q38 -60 30 -48 Q24 -56 24 -70Z" fill={hair} />
        </>
      )}
      {hijab && (
        <>
          <path d="M-37 -78 Q-38 -120 0 -120 Q38 -120 37 -78 Q40 -56 32 -42 L-32 -42 Q-40 -56 -37 -78Z" fill={cover} />
          <path d="M-30 -58 Q-8 -50 8 -42 L-6 -42 Q-22 -48 -30 -58Z" fill={shade(cover ?? '#888888', 0.82)} />
        </>
      )}
      {/* leher + telinga */}
      <rect x="-9" y="-58" width="18" height="16" rx="6" fill={sk} />
      {!hijab && (
        <>
          <circle cx="-25" cy="-77" r="5.5" fill={skin} />
          <circle cx="25" cy="-77" r="5.5" fill={skin} />
          <circle cx="-25" cy="-77" r="2.4" fill={sk} />
          <circle cx="25" cy="-77" r="2.4" fill={sk} />
        </>
      )}
      {/* wajah */}
      <ellipse cx="0" cy="-77" rx={hijab ? 22 : 25} ry={hijab ? 24 : 27} fill={skin} />
      {/* rambut depan */}
      {style === 'side' && (
        <path d="M-26 -80 Q-30 -112 2 -112 Q30 -112 26 -80 Q24 -92 14 -96 Q-4 -88 -20 -92 Q-25 -88 -26 -80Z" fill={hair} />
      )}
      {style === 'crew' && <path d="M-25 -82 Q-27 -108 0 -108 Q27 -108 25 -82 Q20 -96 0 -97 Q-20 -96 -25 -82Z" fill={hair} />}
      {style === 'spiky' && (
        <path d="M-26 -82 Q-30 -100 -20 -108 L-14 -100 L-8 -114 L0 -102 L8 -114 L14 -100 L22 -108 Q30 -100 26 -82 Q20 -94 0 -94 Q-20 -94 -26 -82Z" fill={hair} />
      )}
      {style === 'bowl' && <path d="M-27 -76 Q-30 -108 0 -108 Q30 -108 27 -76 Q22 -90 14 -90 L-14 -90 Q-22 -90 -27 -76Z" fill={hair} />}
      {style === 'pigtail' && (
        <>
          <path d="M-26 -78 Q-28 -108 0 -108 Q28 -108 26 -78 Q18 -92 6 -94 Q-8 -88 -26 -78Z" fill={hair} />
          <circle cx="-31" cy="-78" r="3.5" fill="#FF6A57" />
          <circle cx="31" cy="-78" r="3.5" fill="#FF6A57" />
        </>
      )}
      {style === 'tuft' && <path d="M-8 -102 Q0 -118 10 -106 Q4 -104 2 -98 Q-2 -102 -8 -102Z" fill={hair} />}
      {elder && (
        <>
          <path d="M-26 -82 Q-30 -94 -24 -100 Q-26 -88 -22 -80Z M26 -82 Q30 -94 24 -100 Q26 -88 22 -80Z" fill={hair} />
          <path d="M-12 -62 Q0 -54 12 -62 Q8 -56 0 -55 Q-8 -56 -12 -62Z" fill={hair} />
        </>
      )}
      {hijab && <path d="M-23 -80 Q-20 -104 0 -104 Q20 -104 23 -80 Q12 -92 0 -92 Q-12 -92 -23 -80Z" fill={shade(cover ?? '#888888', 0.85)} />}
      {/* wajah */}
      <path d={`M-15 -87 Q-10 -91 -5 -88 M5 -88 Q10 -91 15 -87`} fill="none" stroke={elder || look.style === 'hijab' && look.hair === '#E6E6EA' ? '#9A9AA6' : hair} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-9" cy="-79" r="3.4" fill={INK} />
      <circle cx="9" cy="-79" r="3.4" fill={INK} />
      <circle cx="-8" cy="-80.2" r="1.1" fill="#fff" />
      <circle cx="10" cy="-80.2" r="1.1" fill="#fff" />
      <path d="M-1.5 -74 Q0 -70.5 1.5 -74" fill="none" stroke={sk} strokeWidth="2" strokeLinecap="round" />
      <path d="M-6 -66.5 Q0 -61 6 -66.5" fill="none" stroke="#C4523F" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="-15" cy="-69" r="4" fill="#FF8E7F" opacity="0.35" />
      <circle cx="15" cy="-69" r="4" fill="#FF8E7F" opacity="0.35" />
      {look.style === 'crew' && <path d="M-9 -71 Q0 -67 9 -71 Q4 -68 0 -68 Q-4 -68 -9 -71Z" fill={hair} />}
      {elder && <path d="M-9 -71 Q0 -66 9 -71 Q4 -68 0 -67 Q-4 -68 -9 -71Z" fill={hair} />}
      {look.style === 'hijab' && look.hair === '#E6E6EA' && (
        <g fill="none" stroke={INK} strokeWidth="1.8">
          <circle cx="-9" cy="-79" r="6.5" />
          <circle cx="9" cy="-79" r="6.5" />
          <path d="M-2.5 -79 H2.5" />
        </g>
      )}
    </g>
  )
}

export function lookOf(role: Role) {
  return LOOK[role]
}

export function Person({ x, y, s = 1, role }: { x: number; y: number; s?: number; role: Role }) {
  const l = LOOK[role]
  const pants = role === 'ibu' || role === 'bibi' || role === 'nenek' ? '#5A4B8F' : '#2E3F73'
  return (
    <g transform={`translate(${x} ${y}) scale(${s * l.h})`}>
      {/* kaki + sepatu */}
      <rect x="-20" y="-6" width="16" height="42" rx="8" fill={pants} />
      <rect x="4" y="-6" width="16" height="42" rx="8" fill={pants} />
      <ellipse cx="-12" cy="38" rx="13" ry="6.5" fill={INK} />
      <ellipse cx="12" cy="38" rx="13" ry="6.5" fill={INK} />
      {/* lengan + tangan */}
      <rect x="-40" y="-50" width="16" height="44" rx="8" fill={l.shirt} />
      <rect x="24" y="-50" width="16" height="44" rx="8" fill={l.shirt} />
      <circle cx="-32" cy="-3" r="8" fill={l.skin} />
      <circle cx="32" cy="-3" r="8" fill={l.skin} />
      {/* badan */}
      <rect x="-26" y="-56" width="52" height="64" rx="20" fill={l.shirt} />
      <path d="M-10 -56 Q0 -44 10 -56Z" fill={shade(l.skin, 0.9)} />
      <rect x="-26" y="2" width="52" height="6" rx="3" fill={shade(l.shirt, 0.88)} />
      <Head look={l} />
    </g>
  )
}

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

export function Clock({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="90" fill="#fff" stroke={INK} strokeWidth="10" />
      {[0, 90, 180, 270].map((d) => (
        <line key={d} x1="0" y1="-76" x2="0" y2="-62" stroke={INK} strokeWidth="6" strokeLinecap="round" transform={`rotate(${d})`} />
      ))}
      <motion.line x1="0" y1="0" x2="0" y2="-56" stroke={INK} strokeWidth="9" strokeLinecap="round" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} />
      <motion.line x1="0" y1="0" x2="0" y2="-38" stroke={CORAL} strokeWidth="9" strokeLinecap="round" animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: 'linear' }} />
      <circle r="9" fill={INK} />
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

