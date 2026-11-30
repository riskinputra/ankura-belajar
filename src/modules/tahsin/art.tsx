
import { motion } from 'motion/react'
import { CORAL, Glow, INK, Label, Pop, TEAL } from '../../shared/art-kit'

import { BLUE, GRAY, AR_FONT } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'

const AR = AR_FONT

const FA = 'َ'
const KA = 'ِ'
const DA = 'ُ'

/* ---------------------------------------------------------------- Tahsin */

const ROWS: [string, string][][] = [
  [['ا', 'Alif'], ['ب', 'Ba'], ['ت', 'Ta'], ['ث', 'Tsa'], ['ج', 'Jim']],
  [['ح', 'Ha'], ['خ', 'Kha'], ['د', 'Dal'], ['ذ', 'Dzal'], ['ر', 'Ra']],
  [['ز', 'Zai'], ['س', 'Sin'], ['ش', 'Syin'], ['ص', 'Shad'], ['ض', 'Dhad']],
  [['ط', 'Tha'], ['ظ', 'Zha'], ['ع', "'Ain"], ['غ', 'Ghain'], ['ف', 'Fa']],
  [['ق', 'Qaf'], ['ك', 'Kaf'], ['ل', 'Lam'], ['م', 'Mim'], ['ن', 'Nun']],
  [['و', 'Wawu'], ['ه', 'Ha'], ['ء', 'Hamzah'], ['ي', 'Ya']],
]

const SIM: [string, string][][] = [
  [['ب', 'Ba'], ['ت', 'Ta'], ['ث', 'Tsa']],
  [['ج', 'Jim'], ['ح', 'Ha'], ['خ', 'Kha']],
  [['د', 'Dal'], ['ذ', 'Dzal']],
  [['ر', 'Ra'], ['ز', 'Zai']],
  [['س', 'Sin'], ['ش', 'Syin']],
  [['ص', 'Shad'], ['ض', 'Dhad']],
  [['ط', 'Tha'], ['ظ', 'Zha']],
  [['ع', "'Ain"], ['غ', 'Ghain']],
]

const HK: [string, string, string][][] = [
  [['أ', 'a', ''], ['ب', 'b', ''], ['ت', 't', ''], ['ث', 'ts', '']],
  [['ج', 'j', ''], ['ح', 'h', ''], ['خ', 'kh', ''], ['د', 'd', '']],
  [['ذ', 'dz', ''], ['ر', 'r', ''], ['ز', 'z', ''], ['س', 's', '']],
  [['ش', 'sy', ''], ['ص', 'sh', ''], ['ض', 'dh', ''], ['ط', 'th', '']],
  [['ظ', 'zh', ''], ['ع', "'", ''], ['غ', 'gh', ''], ['ف', 'f', '']],
  [['ق', 'q', ''], ['ك', 'k', ''], ['ل', 'l', ''], ['م', 'm', '']],
  [['ن', 'n', ''], ['و', 'w', ''], ['ه', 'h', ''], ['ي', 'y', '']],
]

function Card({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="22" fill="#fff" />
}

function Letters({ items, size = 96 }: { items: [string, string][]; size?: number }) {
  const per = items.length > 3 ? 3 : items.length
  const rows = Math.ceil(items.length / per)
  const cw = 112
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      {items.map(([ar, name], i) => {
        const r = Math.floor(i / per)
        const inRow = r === rows - 1 ? items.length - r * per : per
        const c = i % per
        const cx = 200 + ((inRow - 1) / 2 - c) * (cw + 12)
        const cy = 250 + (r - (rows - 1) / 2) * 190
        return (
          <Pop key={i} delay={0.1 + i * 0.18}>
            <Card x={cx} y={cy} w={cw} h={170} />
            <text x={cx} y={cy + 20} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize={size} fill={INK}>
              {ar}
            </text>
            <Label x={cx} y={cy + 66} text={name} size={24} color={CORAL} />
          </Pop>
        )
      })}
    </g>
  )
}

function Arrow({ dir, y, color = CORAL }: { dir: 'l' | 'r'; y: number; color?: string }) {
  const x1 = dir === 'l' ? 340 : 60
  const x2 = dir === 'l' ? 60 : 340
  const s = dir === 'l' ? 1 : -1
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
      <path d={`M${x1} ${y} H${x2}`} stroke={color} strokeWidth="9" strokeLinecap="round" />
      <path d={`M${x2 + 24 * s} ${y - 22} L${x2} ${y} L${x2 + 24 * s} ${y + 22}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  )
}

function Dir({ c }: { c: string }) {
  const rtl = (y: number) => (
    <Pop delay={0.1}>
      <Card x={200} y={y} w={340} h={130} />
      <text x="200" y={y + 30} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="96" fill={INK}>
        ا ب ت
      </text>
    </Pop>
  )
  const ltr = (y: number) => (
    <Pop delay={0.1}>
      <Card x={200} y={y} w={340} h={130} />
      <text x="200" y={y + 28} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="84" fill={INK}>
        A B C
      </text>
    </Pop>
  )
  if (c === 'rtl')
    return (
      <g>
        {rtl(220)}
        <Arrow dir="l" y={340} />
        <Label x={200} y={420} text="kanan ke kiri" size={32} color={TEAL} />
      </g>
    )
  if (c === 'book')
    return (
      <g>
        <Glow x={200} y={250} r={160} color="#fff" />
        <Pop delay={0.1}>
          <path d="M200 140 Q120 110 40 140 V380 Q120 350 200 380Z" fill="#fff" stroke={GRAY} strokeWidth="4" />
          <path d="M200 140 Q280 110 360 140 V380 Q280 350 200 380Z" fill="#FFF3D6" stroke={GRAY} strokeWidth="4" />
        </Pop>
        <Label x={280} y={280} text="1" size={90} color={CORAL} />
        <Arrow dir="l" y={430} />
      </g>
    )
  return (
    <g>
      {ltr(110)}
      <Arrow dir="r" y={200} color={BLUE} />
      <Label x={200} y={246} text="kiri ke kanan" size={26} color={BLUE} />
      {rtl(320)}
      <Arrow dir="l" y={410} />
      <Label x={200} y={456} text="kanan ke kiri" size={26} color={CORAL} />
    </g>
  )
}

function Harakat({ c }: { c: string }) {
  const forms: [string, string, string][] = [
    ['ب' + FA, 'ba', 'Fathah'],
    ['ب' + KA, 'bi', 'Kasrah'],
    ['ب' + DA, 'bu', 'Dhammah'],
  ]
  const show = c === 'a' ? [forms[0]] : c === 'i' ? [forms[1]] : c === 'u' ? [forms[2]] : forms
  const one = show.length === 1
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      {show.map(([ar, lat, nm], i) => {
        const cy = one ? 250 : 110 + i * 150
        return (
          <Pop key={i} delay={0.1 + i * 0.25}>
            <Card x={200} y={cy} w={one ? 260 : 340} h={one ? 330 : 130} />
            <text x={one ? 200 : 290} y={one ? cy + 70 : cy + 36} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize={one ? 200 : 100} fill={INK}>
              {ar}
            </text>
            <Label x={one ? 200 : 130} y={one ? cy + 140 : cy - 4} text={lat} size={one ? 56 : 44} color={CORAL} />
            {!one && <Label x={130} y={cy + 40} text={nm} size={24} color={TEAL} />}
            {one && <Label x={200} y={cy - 110} text={nm} size={34} color={TEAL} />}
          </Pop>
        )
      })}
    </g>
  )
}

function Grid({ g }: { g: number }) {
  const rows = HK[g] ?? HK[0]
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      {rows.map(([ar, lat], r) => {
        const cy = 78 + r * 118
        const forms: [string, string][] = [
          [ar + FA, lat + 'a'],
          [ar + KA, lat + 'i'],
          [ar + DA, lat + 'u'],
        ]
        return (
          <Pop key={r} delay={0.1 + r * 0.18}>
            {forms.map(([f, l], k) => {
              const cx = 335 - k * 135
              const tx = ar === 'أ' ? [f.replace('أ', k === 1 ? 'إ' : 'أ'), l === 'aa' ? 'a' : l === 'ai' ? 'i' : l === 'au' ? 'u' : l] : [f, l]
              return (
                <g key={k}>
                  <Card x={cx} y={cy} w={122} h={104} />
                  <text x={cx} y={cy - 2} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="48" fill={INK}>
                    {tx[0]}
                  </text>
                  <Label x={cx} y={cy + 44} text={tx[1]} size={20} color={CORAL} />
                </g>
              )
            })}
          </Pop>
        )
      })}
    </g>
  )
}

function Mouths() {
  const m = [
    { x: 80, l: 'a', body: <ellipse cx="0" cy="0" rx="34" ry="40" fill={CORAL} /> },
    { x: 200, l: 'i', body: <path d="M-52 -6 Q0 24 52 -6 Q0 36 -52 -6Z" fill={CORAL} /> },
    { x: 320, l: 'u', body: <circle r="18" fill={CORAL} /> },
  ]
  return (
    <g>
      {m.map((it, i) => (
        <Pop key={i} delay={0.1 + i * 0.25}>
          <circle cx={it.x} cy="230" r="58" fill="#fff" />
          <g transform={`translate(${it.x} 230)`}>{it.body}</g>
          <Label x={it.x} y={350} text={it.l} size={64} color={TEAL} />
        </Pop>
      ))}
    </g>
  )
}

export function TahArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'row':
      return <Letters items={ROWS[Number(c)] ?? ROWS[0]} />
    case 'sim':
      return <Letters items={SIM[Number(c)] ?? SIM[0]} size={110} />
    case 'dir':
      return <Dir c={c} />
    case 'hk':
      return <Harakat c={c} />
    case 'grid':
      return <Grid g={Number(c)} />
    case 'mouth':
      return <Mouths />
    default:
      return <Letters items={ROWS[0]} />
  }
}



export const tahsinArt: ArtEntry[] = [{ prefixes: ['tah'], Component: ({ b, c }: ArtProps) => <TahArt b={b ?? ''} c={c ?? ''} /> }]
