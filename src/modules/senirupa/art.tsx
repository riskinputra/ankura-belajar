import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { CORAL, Glow, INK, LEAF, Label, Pop, SKIN, SUN, TEAL, Cup } from '../../shared/art-kit'

import { BLUE, GRAY, GREEN, LILAC, ORANGE, PINK, WOOD } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'


const G = ({ x, y, s = 1, r = 0, children }: { x: number; y: number; s?: number; r?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>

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
      <path d="M-6 -4 L-32 -78 L-20 -78 L6 -4Z M6 -4 L32 -78 L20 -78 L-6 -4Z" fill={GRAY} stroke="#BCD0D9" strokeWidth="3" strokeLinejoin="round" />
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
    <rect x="-22" y="-30" width="44" height="70" rx="10" fill="#fff" stroke="#D8DDF2" strokeWidth="3" />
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



export const senirupaArt: ArtEntry[] = [{ prefixes: ['sr'], Component: ({ b }: ArtProps) => <SrArt b={b ?? ''} /> }]
