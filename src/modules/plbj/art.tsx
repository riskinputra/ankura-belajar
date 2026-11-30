import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ActorSide, Actor, Check, Cloud, Cross, Glow, Ground, Heart, Label, Person, Pop, Sun, Tree } from '../../shared/art-kit'
import { SOFT, tones, shadeOf, lightOf, mix } from '../../shared/design/soft'
import { CORAL, TEAL, SUN, WATER, LEAF, BLUE, LILAC, ORANGE, PINK, WOOD, GRAY } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'

/* Gaya soft flat: tanpa garis tepi, nada dasar + bayangan (+ sorot), bayangan lantai hanya untuk benda yang menapak. */

const G = ({ x, y, s = 1, r = 0, children }: { x: number; y: number; s?: number; r?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>
)
const Floor = ({ x, y, rx, o = 0.5 }: { x: number; y: number; rx: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.13} fill={SOFT.floor} opacity={o} />

const GOLD = tones('#E9A94B')
const BROWN = tones('#B8733E')
const CREAM = tones('#F6E3B4')
const BANANA = tones('#6FBF5E')
const ROAD = tones('#8E97B0')
const MUD = tones('#A88B62')
const FLOOD = '#8FB3C9'

/* ------------------------------------------------------------------ wadah */

/** Piring putih; (x,y) = tengah permukaan. */
function Plate({ x, y, s = 1, leaf = false }: { x: number; y: number; s?: number; leaf?: boolean }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={20} rx={118} />
      <ellipse cx="0" cy="8" rx="120" ry="30" fill={SOFT.white.shade} />
      <ellipse cx="0" cy="2" rx="116" ry="27" fill={SOFT.white.base} />
      <ellipse cx="0" cy="2" rx="86" ry="18" fill={SOFT.white.shade} opacity="0.55" />
      {leaf && (
        <g>
          <path d="M-100 0 Q-40 -26 40 -18 Q90 -12 104 2 Q50 20 -20 18 Q-80 14 -100 0Z" fill={BANANA.shade} />
          <path d="M-96 -2 Q-40 -22 38 -16 Q86 -10 100 0 Q40 8 -96 -2Z" fill={BANANA.base} />
          <path d="M-96 0 Q0 -4 102 2" stroke={BANANA.light} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
    </G>
  )
}

/** Stoples kaca bertutup; isi digambar di dalamnya. (x,y) = dasar tengah. */
function Jar({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={0} rx={78} />
      <rect x="-70" y="-170" width="140" height="170" rx="26" fill="#DDEFF7" opacity="0.75" />
      <g>{children}</g>
      <rect x="-70" y="-170" width="140" height="170" rx="26" fill="#fff" opacity="0.18" />
      <rect x="-56" y="-150" width="14" height="110" rx="7" fill="#fff" opacity="0.6" />
      <rect x="-62" y="-196" width="124" height="34" rx="10" fill={shadeOf(CORAL)} />
      <rect x="-62" y="-196" width="92" height="34" rx="10" fill={CORAL} />
      <rect x="-50" y="-204" width="100" height="14" rx="7" fill={lightOf(CORAL)} />
    </G>
  )
}

/* ------------------------------------------------------------- kue kering */

/** Akar kelapa: batang panjang bergerigi. */
function Akar({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  const teeth = Array.from({ length: 9 }, (_, k) => `L${-64 + k * 16 + 8} -14 L${-64 + (k + 1) * 16} -4`).join(' ')
  return (
    <G x={x} y={y} s={s} r={r}>
      <path d={`M-66 6 Q-70 -4 -64 -4 ${teeth} Q70 -4 66 6 Q0 14 -66 6Z`} fill={GOLD.shade} />
      <path d={`M-62 2 Q-66 -2 -60 -3 ${teeth.replace(/-14/g, '-11')} Q62 -2 60 2 Q0 6 -62 2Z`} fill={GOLD.base} />
      <path d="M-52 -2 H50" stroke={GOLD.light} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </G>
  )
}

/** Kembang goyang: bunga berkelopak dengan lubang, bertabur wijen. */
function Kembang({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  const petals = Array.from({ length: 8 }, (_, k) => k * 45)
  return (
    <G x={x} y={y} s={s} r={r}>
      {petals.map((a) => (
        <ellipse key={a} cx="0" cy="-34" rx="17" ry="24" fill={GOLD.shade} transform={`rotate(${a})`} />
      ))}
      {petals.map((a) => (
        <g key={`p${a}`} transform={`rotate(${a})`}>
          <ellipse cx="-1.5" cy="-35" rx="14" ry="21" fill={GOLD.base} />
          <ellipse cx="0" cy="-36" rx="5.5" ry="9" fill={mix(GOLD.base, '#ffffff', 0.55)} />
        </g>
      ))}
      <circle r="20" fill={GOLD.shade} />
      <circle r="17" cx="-1.5" cy="-1.5" fill={GOLD.light} />
      {[[-6, -4], [5, -7], [7, 4], [-3, 7], [0, 0]].map(([a, b], k) => (
        <ellipse key={k} cx={a} cy={b} rx="2.2" ry="1.3" fill="#FFF7E2" transform={`rotate(${k * 40} ${a} ${b})`} />
      ))}
    </G>
  )
}

/** Biji ketapang: potongan kecil lonjong. */
function Ketapang({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <G x={x} y={y} s={s} r={r}>
      <path d="M-22 0 Q-14 -13 0 -13 Q14 -13 22 0 Q14 13 0 13 Q-14 13 -22 0Z" fill={BROWN.base} />
      <path d="M-18 -2 Q-10 -10 0 -10 Q10 -10 16 -3 Q4 -6 -18 -2Z" fill={lightOf(BROWN.base)} />
      <path d="M-20 3 Q0 14 20 3 Q14 13 0 13 Q-14 13 -20 3Z" fill={BROWN.shade} />
    </G>
  )
}

/** Rengginang: cakram nasi ketan bertekstur butir. */
function Rengginang({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const grains: [number, number, number][] = []
  for (let a = 0; a < 360; a += 26) for (const rr of [12, 26, 38]) grains.push([Math.cos((a + rr) * 0.0175) * rr, Math.sin((a + rr) * 0.0175) * rr * 0.92, a + rr * 3])
  return (
    <G x={x} y={y} s={s}>
      <ellipse cx="0" cy="4" rx="50" ry="46" fill={CREAM.shade} />
      <ellipse cx="-2" cy="0" rx="48" ry="44" fill={CREAM.base} />
      {grains.map(([gx, gy, a], k) => (
        <ellipse key={k} cx={gx} cy={gy} rx="6" ry="3.2" fill={k % 3 === 0 ? CREAM.shade : CREAM.light} transform={`rotate(${a} ${gx} ${gy})`} />
      ))}
      <ellipse cx="-14" cy="-16" rx="16" ry="9" fill="#fff" opacity="0.35" />
    </G>
  )
}

/* -------------------------------------------------------------- kue basah */

/** Kue cucur: bulat pipih cokelat gula merah, tengah tebal, pinggir berenda. */
function Cucur({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const fr = Array.from({ length: 22 }, (_, k) => (k * 360) / 22)
  const c = tones('#9C5A2C')
  return (
    <G x={x} y={y} s={s}>
      {fr.map((a) => (
        <ellipse key={a} cx={Math.cos(a * 0.01745) * 52} cy={Math.sin(a * 0.01745) * 20 + 6} rx="11" ry="7" fill={c.shade} />
      ))}
      <ellipse cx="0" cy="6" rx="54" ry="22" fill={c.shade} />
      <ellipse cx="-2" cy="2" rx="50" ry="19" fill={c.base} />
      <ellipse cx="0" cy="-6" rx="26" ry="14" fill={c.shade} />
      <ellipse cx="-2" cy="-9" rx="22" ry="11" fill={lightOf(c.base)} />
      <ellipse cx="-8" cy="-12" rx="8" ry="3.5" fill="#fff" opacity="0.3" />
    </G>
  )
}

/** Kue pepe: kue lapis kenyal berwarna-warni. */
function Pepe({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const layers = ['#F28DB2', '#FFF3E0', '#7CC98A', '#FFF3E0', '#F28DB2', '#FFF3E0', '#7CC98A']
  return (
    <G x={x} y={y} s={s}>
      <path d="M-40 -20 L30 -36 L50 -20 L-20 -4Z" fill={lightOf(layers[0])} />
      {layers.map((c, k) => (
        <g key={k}>
          <path d={`M-40 ${-20 + k * 9} L-20 ${-4 + k * 9} L-20 ${5 + k * 9} L-40 ${-11 + k * 9}Z`} fill={shadeOf(c)} />
          <path d={`M-20 ${-4 + k * 9} L50 ${-20 + k * 9} L50 ${-11 + k * 9} L-20 ${5 + k * 9}Z`} fill={c} />
        </g>
      ))}
      <path d="M-14 -10 L30 -22" stroke="#fff" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
    </G>
  )
}

/** Kue dongkal: kerucut seperti tumpeng, gula aren di dalam, taburan kelapa parut. */
function Dongkal({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const c = tones('#E9D7B8')
  return (
    <G x={x} y={y} s={s}>
      <path d="M0 -130 Q10 -128 74 -6 Q0 10 -74 -6 Q-10 -128 0 -130Z" fill={c.shade} />
      <path d="M0 -130 Q-8 -128 -74 -6 Q-20 2 18 2 Q-2 -60 0 -130Z" fill={c.base} />
      <path d="M-30 -60 Q-8 -54 14 -64 Q10 -40 -4 -30 Q-24 -36 -30 -60Z" fill="#7A4421" opacity="0.85" />
      <path d="M-46 -32 Q-20 -24 6 -34" stroke="#7A4421" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      {[[-8, -104], [12, -90], [-22, -74], [24, -50], [-40, -20], [40, -18], [0, -12], [-56, -8], [56, -6], [18, -24]].map(([a, b], k) => (
        <rect key={k} x={a} y={b} width="9" height="3.4" rx="1.7" fill="#fff" transform={`rotate(${k * 37} ${a} ${b})`} />
      ))}
    </G>
  )
}

/** Kue rangi: kue panggang kecil bergaris, disiram saus gula merah. */
function Rangi({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const c = tones('#E8C690')
  return (
    <G x={x} y={y} s={s}>
      <path d="M-46 0 Q-46 -26 0 -26 Q46 -26 46 0Z" fill={c.shade} />
      <path d="M-42 -2 Q-42 -22 -2 -23 Q38 -22 38 -6Z" fill={c.base} />
      {[-26, -10, 6, 22].map((gx) => (
        <path key={gx} d={`M${gx} -20 V-2`} stroke={c.shade} strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M-34 -18 Q-14 -30 18 -24 Q30 -20 32 -12 Q22 -8 20 2 Q14 -6 6 -10 Q-4 -6 -8 2 Q-12 -10 -22 -10 Q-30 -10 -34 -18Z" fill="#7A3E1D" />
      <path d="M-22 -20 Q-8 -26 10 -24" stroke="#A35A2C" strokeWidth="3" strokeLinecap="round" fill="none" />
    </G>
  )
}

/** Kue pancong: setengah lingkaran, bawah kecokelatan, bertabur gula pasir. */
function Pancong({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  const c = tones('#FBEFD6')
  return (
    <G x={x} y={y} s={s} r={r}>
      <path d="M-40 0 A40 40 0 0 1 40 0Z" fill={c.shade} />
      <path d="M-36 -2 A36 36 0 0 1 30 -16 Q4 -10 -36 -2Z" fill={c.base} />
      <path d="M-40 0 H40 Q40 6 34 6 H-34 Q-40 6 -40 0Z" fill={GOLD.shade} />
      {[[-18, -20], [-4, -28], [10, -22], [-24, -8], [20, -10], [0, -14]].map(([a, b], k) => (
        <rect key={k} x={a} y={b} width="4" height="4" rx="1" fill="#fff" transform={`rotate(30 ${a} ${b})`} />
      ))}
    </G>
  )
}

/* ------------------------------------------------------------- kendaraan */

function Wheel({ x, y, r = 16 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#3A3550" />
      <circle cx={x} cy={y} r={r * 0.5} fill="#C9CCE6" />
      <circle cx={x} cy={y} r={r * 0.18} fill="#3A3550" />
    </g>
  )
}

/** Kotak kendaraan bernada: badan dasar + sisi bawah lebih gelap + jendela. */
function Body({ d, color, light = true }: { d: string; color: string; light?: boolean }) {
  const t = tones(color)
  return (
    <g>
      <path d={d} fill={t.shade} />
      <path d={d} fill={t.base} transform="translate(0 -4)" />
      {light && <path d={d} fill="#fff" opacity="0.08" />}
    </g>
  )
}

const WIN = '#CDEAF4'
const WIN_S = '#A9CFE0'

function Car({ x, y, s = 1, color = CORAL }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={78} />
      <Body d="M-78 -14 Q-80 -40 -60 -42 L-40 -44 L-20 -72 H34 L58 -44 L74 -40 Q82 -38 80 -14 Z" color={color} />
      <path d="M-14 -66 H8 V-46 H-34Z" fill={WIN} />
      <path d="M14 -66 H30 L48 -46 H14Z" fill={WIN} />
      <path d="M14 -66 H22 L26 -46 H14Z" fill={WIN_S} />
      <rect x="64" y="-38" width="12" height="8" rx="4" fill={SUN} />
      <Wheel x={-46} y={-12} />
      <Wheel x={48} y={-12} />
    </G>
  )
}

function Motor({ x, y, s = 1, color = TEAL, rider, helmet = SUN }: { x: number; y: number; s?: number; color?: string; rider?: boolean; helmet?: string }) {
  const t = tones(color)
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={60} />
      <path d="M-52 -20 Q-46 -44 -10 -44 H22 L40 -30 Q48 -22 44 -16 H-44Z" fill={t.shade} />
      <path d="M-48 -24 Q-42 -42 -10 -42 H20 L34 -30 Q30 -26 -48 -24Z" fill={t.base} />
      <rect x="-30" y="-52" width="32" height="10" rx="5" fill="#3A3550" />
      {rider && (
        <g>
          {/* pinggul tepat di atas jok, tangan menggenggam setang, kaki bertumpu di papan pijakan */}
          <ActorSide x={-14} y={-58.75} s={0.75} shirt={color} shadow={false} grounded={false} bend={24} hipN={70} kneeN={62} hipF={62} kneeF={52} shN={70} elN={2} shF={66} elF={4} />
          <path d="M-12 -108 Q-14 -136 11 -136 Q36 -134 36 -108 Q12 -112 -12 -108Z" fill={helmet} />
          <path d="M-12 -108 Q12 -112 36 -108 L36 -104 Q12 -108 -12 -104Z" fill={shadeOf(helmet)} />
        </g>
      )}
      <path d="M34 -16 L22 -58" stroke="#5A5470" strokeWidth="6" strokeLinecap="round" />
      <rect x="14" y="-65" width="18" height="7" rx="3.5" fill="#3A3550" />
      <Wheel x={-38} y={-14} r={15} />
      <Wheel x={40} y={-14} r={15} />
    </G>
  )
}

/** Bus panjang. stripe = warna strip bawah. */
function Bus({ x, y, s = 1, color = BLUE, stripe = '#fff', lane = false }: { x: number; y: number; s?: number; color?: string; stripe?: string; lane?: boolean }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={140} />
      <Body d="M-140 -16 V-104 Q-140 -116 -128 -116 H124 Q140 -116 140 -100 V-16 Z" color={color} />
      {[-118, -76, -34, 8, 50].map((wx) => (
        <rect key={wx} x={wx} y="-102" width="36" height="32" rx="6" fill={WIN} />
      ))}
      <path d="M96 -104 H128 Q134 -104 134 -96 V-58 H96Z" fill={WIN} />
      <path d="M118 -104 H128 Q134 -104 134 -96 V-58 H118Z" fill={WIN_S} />
      <rect x="-140" y="-54" width="280" height="12" fill={stripe} />
      <rect x="70" y="-62" width="22" height="46" rx="4" fill={shadeOf(color)} />
      <Wheel x={-88} y={-14} r={18} />
      <Wheel x={86} y={-14} r={18} />
      {lane && <rect x="-170" y="6" width="340" height="10" rx="5" fill={SUN} opacity="0.9" />}
    </G>
  )
}

/** Satu gerbong kereta, hidung di kanan. */
function Train({ x, y, s = 1, color = '#F4F5FA', stripe = CORAL, accent = SUN, cars = 2 }: { x: number; y: number; s?: number; color?: string; stripe?: string; accent?: string; cars?: number }) {
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: cars }, (_, k) => {
        const ox = -k * 200
        const nose = k === 0
        return (
          <g key={k} transform={`translate(${ox} 0)`}>
            <Body d={nose ? 'M-96 -16 V-108 Q-96 -118 -86 -118 H60 Q92 -116 100 -80 V-16 Z' : 'M-96 -16 V-108 Q-96 -118 -86 -118 H96 Q104 -118 104 -108 V-16 Z'} color={color} />
            {[-82, -40, 2].map((wx) => (
              <rect key={wx} x={wx} y="-100" width="34" height="34" rx="7" fill={WIN} />
            ))}
            {nose && <path d="M50 -100 H70 Q86 -98 92 -72 H50Z" fill={WIN} />}
            {!nose && <rect x="44" y="-100" width="34" height="34" rx="7" fill={WIN} />}
            <rect x="-96" y="-56" width={nose ? 194 : 200} height="10" fill={stripe} />
            <rect x="-96" y="-44" width={nose ? 194 : 200} height="6" fill={accent} />
            <rect x="-12" y="-98" width="20" height="78" rx="4" fill={shadeOf(color)} opacity="0.7" />
            <Wheel x={-60} y={-12} r={11} />
            <Wheel x={60} y={-12} r={11} />
          </g>
        )
      })}
    </G>
  )
}

function Rails({ y, x0 = -40, x1 = 440 }: { y: number; x0?: number; x1?: number }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, k) => (
        <rect key={k} x={x0 + k * 32} y={y - 2} width="16" height="10" rx="2" fill={MUD.shade} />
      ))}
      <rect x={x0} y={y - 4} width={x1 - x0} height="5" rx="2" fill="#7A7F96" />
    </g>
  )
}

function Ship({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <path d="M-120 -30 H124 L100 22 Q0 34 -100 22Z" fill={shadeOf(BLUE)} />
      <path d="M-120 -30 H124 L112 -6 H-112Z" fill={BLUE} />
      <rect x="-80" y="-80" width="140" height="50" rx="8" fill={SOFT.white.shade} />
      <rect x="-80" y="-80" width="112" height="50" rx="8" fill={SOFT.white.base} />
      {[-66, -36, -6, 24].map((wx) => (
        <circle key={wx} cx={wx + 10} cy={-56} r="9" fill={WIN} />
      ))}
      <rect x="-40" y="-112" width="60" height="32" rx="6" fill={SOFT.white.base} />
      <rect x="-4" y="-132" width="18" height="24" rx="4" fill={CORAL} />
    </G>
  )
}

function Plane({ x, y, s = 1, r = -8 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <G x={x} y={y} s={s} r={r}>
      <path d="M-20 0 L-70 50 H-44 L20 4Z" fill={SOFT.white.shade} />
      <path d="M-120 -6 Q-120 -22 -96 -22 H96 Q130 -20 132 -2 Q130 14 96 14 H-96 Q-120 14 -120 -6Z" fill={SOFT.white.shade} />
      <path d="M-120 -8 Q-120 -22 -96 -22 H96 Q126 -20 130 -6 Z" fill={SOFT.white.base} />
      <path d="M-104 -20 L-126 -62 H-104 L-74 -20Z" fill={CORAL} />
      <path d="M-20 -6 L-60 -48 H-36 L20 -8Z" fill={SOFT.white.base} />
      {[-60, -36, -12, 12, 36, 60].map((wx) => (
        <circle key={wx} cx={wx} cy="-6" r="5" fill={WIN_S} />
      ))}
      <path d="M100 -16 Q122 -14 128 -4 H100Z" fill={WIN} />
      <rect x="-120" y="2" width="240" height="5" fill={CORAL} opacity="0.85" />
    </G>
  )
}

function Horse({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const c = tones('#A8693A')
  return (
    <G x={x} y={y} s={s}>
      <rect x="-40" y="-56" width="10" height="56" rx="5" fill={c.shade} />
      <rect x="22" y="-56" width="10" height="56" rx="5" fill={c.shade} />
      <ellipse cx="-4" cy="-70" rx="50" ry="26" fill={c.base} />
      <rect x="-28" y="-56" width="10" height="56" rx="5" fill={c.base} />
      <rect x="34" y="-56" width="10" height="56" rx="5" fill={c.base} />
      <path d="M30 -88 L48 -128 Q56 -140 70 -134 L80 -116 Q84 -106 74 -104 L58 -104 L46 -70Z" fill={c.base} />
      <path d="M48 -128 L40 -144 L56 -136Z" fill={c.shade} />
      <path d="M44 -126 Q30 -110 32 -86 Q24 -100 30 -116Z" fill="#3A2A22" />
      <circle cx="64" cy="-124" r="3" fill={SOFT.eye} />
      <path d="M-52 -78 Q-70 -70 -64 -40" stroke="#3A2A22" strokeWidth="8" strokeLinecap="round" fill="none" />
      {[-40, -28, 22, 34].map((hx) => (
        <rect key={hx} x={hx - 1} y="-6" width="12" height="7" rx="2" fill="#3A2A22" />
      ))}
    </G>
  )
}

function Delman({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={10} y={2} rx={150} />
      <Horse x={92} y={0} s={0.9} />
      <path d="M-24 -70 L58 -64" stroke={WOOD} strokeWidth="6" strokeLinecap="round" />
      <Body d="M-110 -40 H-10 Q0 -40 0 -50 V-86 H-110 Z" color="#C64B4B" />
      <path d="M-120 -86 Q-60 -140 6 -86 Z" fill={shadeOf(SUN)} />
      <path d="M-120 -86 Q-70 -132 -10 -96 Q-40 -96 -120 -86Z" fill={SUN} />
      <rect x="-104" y="-86" width="6" height="46" fill={WOOD} />
      <rect x="-14" y="-86" width="6" height="46" fill={WOOD} />
      <circle cx="-60" cy="-34" r="34" fill="none" stroke={shadeOf(WOOD)} strokeWidth="7" />
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1="-60" y1="-34" x2={-60 + 30 * Math.cos(a * 0.01745)} y2={-34 + 30 * Math.sin(a * 0.01745)} stroke={WOOD} strokeWidth="4" transform={`rotate(0)`} />
      ))}
      {[0, 45, 90, 135].map((a) => (
        <line key={`b${a}`} x1="-60" y1="-34" x2={-60 - 30 * Math.cos(a * 0.01745)} y2={-34 - 30 * Math.sin(a * 0.01745)} stroke={WOOD} strokeWidth="4" />
      ))}
      <circle cx="-60" cy="-34" r="7" fill={shadeOf(WOOD)} />
    </G>
  )
}

function Becak({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={110} />
      {/* rangka, pedal, dan setang di depan pengayuh */}
      <path d="M-84 -18 L-82 -66" stroke="#5A5470" strokeWidth="6" strokeLinecap="round" />
      <path d="M-82 -66 L-62 -30 L40 -30" stroke="#5A5470" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M-50 -30 L-52 -80" stroke="#5A5470" strokeWidth="6" strokeLinecap="round" />
      <rect x="-97" y="-70" width="28" height="8" rx="4" fill="#3A3550" />
      {/* pengayuh duduk di jok, tangan di setang, kaki di pedal */}
      <ActorSide x={-84} y={-76.3} s={0.7} shirt={ORANGE} shadow={false} grounded={false} bend={18} hipN={72} kneeN={72} hipF={10} kneeF={0} shN={60} elN={34} shF={56} elF={36} />
      <rect x="-62" y="-47" width="14" height="5" rx="2.5" fill="#3A3550" />
      <rect x="-60" y="-84" width="16" height="6" rx="3" fill="#3A3550" />
      <Body d="M0 -30 Q0 -84 30 -86 H80 Q96 -84 96 -64 V-30 Z" color={CORAL} />
      <path d="M10 -86 Q40 -150 100 -110 L96 -82 Q60 -112 30 -86Z" fill={shadeOf(BLUE)} />
      <path d="M14 -86 Q40 -140 92 -110 Q56 -118 30 -90Z" fill={BLUE} />
      <rect x="20" y="-60" width="70" height="12" rx="6" fill={lightOf(CORAL)} />
      <Wheel x={-84} y={-18} r={20} />
      <Wheel x={30} y={-18} r={20} />
      <Wheel x={80} y={-18} r={20} />
    </G>
  )
}

function Bemo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={90} />
      <Body d="M-90 -18 V-96 Q-90 -106 -80 -106 H30 Q60 -104 76 -70 L90 -44 V-18 Z" color="#3F8FC9" />
      <path d="M36 -96 Q56 -92 68 -68 H36Z" fill={WIN} />
      <rect x="-78" y="-94" width="40" height="30" rx="6" fill={WIN} />
      <rect x="-30" y="-94" width="40" height="30" rx="6" fill={WIN} />
      <rect x="-90" y="-44" width="180" height="8" fill="#fff" opacity="0.85" />
      <circle cx="86" cy="-56" r="6" fill={SUN} />
      <Wheel x={-58} y={-16} r={15} />
      <Wheel x={66} y={-16} r={15} />
    </G>
  )
}

function Oplet({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={2} rx={100} />
      <Body d="M-100 -18 V-92 Q-100 -104 -88 -104 H24 Q34 -104 38 -94 L44 -62 H86 Q100 -60 100 -44 V-18 Z" color="#4FA36B" />
      <path d="M44 -62 H86 Q98 -58 100 -40 H44Z" fill={lightOf('#4FA36B')} opacity="0.5" />
      {[-88, -54, -20].map((wx) => (
        <rect key={wx} x={wx} y="-92" width="28" height="28" rx="5" fill={WIN} />
      ))}
      <path d="M14 -92 H26 L32 -66 H14Z" fill={WIN} />
      <rect x="-100" y="-50" width="140" height="8" fill="#F4F0E0" />
      <circle cx="94" cy="-50" r="6" fill={SUN} />
      <rect x="86" y="-40" width="18" height="6" rx="3" fill="#C9CCE6" />
      <Wheel x={-66} y={-16} r={17} />
      <Wheel x={62} y={-16} r={17} />
    </G>
  )
}

function Phone({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) {
  return (
    <G x={x} y={y} s={s}>
      <rect x="-44" y="-80" width="88" height="160" rx="16" fill="#3A3550" />
      <rect x="-38" y="-70" width="76" height="140" rx="10" fill="#EAF5F0" />
      {children}
      <rect x="-14" y="-76" width="28" height="4" rx="2" fill="#5A5470" />
    </G>
  )
}

function Pin({ x, y, s = 1, color = CORAL }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <G x={x} y={y} s={s}>
      <path d="M0 0 Q-20 -24 -20 -36 A20 20 0 0 1 20 -36 Q20 -24 0 0Z" fill={color} />
      <circle cx="0" cy="-36" r="7" fill="#fff" />
    </G>
  )
}

/** Jalan raya mendatar di bawah kendaraan. */
const Road = ({ y = 430 }: { y?: number }) => (
  <g>
    <rect x="-80" y={y} width="560" height="80" fill={ROAD.base} />
    <rect x="-80" y={y} width="560" height="8" fill={ROAD.shade} />
    {Array.from({ length: 8 }, (_, k) => (
      <rect key={k} x={-40 + k * 70} y={y + 34} width="38" height="7" rx="3.5" fill="#fff" opacity="0.8" />
    ))}
  </g>
)

const Sky = () => (
  <g>
    <Cloud x={90} y={90} s={0.8} />
    <Cloud x={320} y={140} s={0.6} />
  </g>
)

const Water = ({ y, color = WATER }: { y: number; color?: string }) => (
  <g>
    <motion.path d={`M-80 ${y} q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V600 H-80Z`} fill={color} animate={{ x: [0, -50, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
    <motion.path d={`M-80 ${y + 22} q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V600 H-80Z`} fill={shadeOf(color)} opacity="0.6" animate={{ x: [-50, 0, -50] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
  </g>
)

/* ------------------------------------------------------------- lingkungan */

function Rain({ n = 14, x0 = 30, x1 = 370, y0 = 120 }: { n?: number; x0?: number; x1?: number; y0?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const rx = x0 + ((x1 - x0) * k) / n + (k % 2) * 12
        return <motion.line key={k} x1={rx} y1={y0} x2={rx - 8} y2={y0 + 22} stroke="#7FB2DA" strokeWidth="5" strokeLinecap="round" animate={{ y: [0, 120], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: (k % 5) * 0.2 }} />
      })}
    </g>
  )
}

const RainCloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g>
    <Cloud x={x} y={y + 4} s={s} color="#9FA7C4" />
    <Cloud x={x - 4} y={y} s={s * 0.96} color="#B9C0D9" />
  </g>
)

function HouseS({ x, y, s = 1, roof = CORAL, wall = '#FFF3D6' }: { x: number; y: number; s?: number; roof?: string; wall?: string }) {
  return (
    <G x={x} y={y} s={s}>
      <rect x="-90" y="-90" width="180" height="90" rx="8" fill={shadeOf(wall)} />
      <rect x="-90" y="-90" width="140" height="90" rx="8" fill={wall} />
      <path d="M-108 -86 L0 -170 L108 -86Z" fill={shadeOf(roof)} />
      <path d="M-108 -86 L0 -170 L40 -138 L-60 -86Z" fill={roof} />
      <rect x="-20" y="-60" width="40" height="60" rx="6" fill={WOOD} />
      <rect x="-76" y="-66" width="36" height="32" rx="6" fill={WIN} />
      <rect x="40" y="-66" width="36" height="32" rx="6" fill={WIN} />
    </G>
  )
}

function Bin({ x, y, s = 1, color = TEAL }: { x: number; y: number; s?: number; color?: string }) {
  const t = tones(color)
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={0} rx={46} />
      <path d="M-38 -96 H38 L30 0 H-30Z" fill={t.shade} />
      <path d="M-38 -96 H16 L10 0 H-30Z" fill={t.base} />
      <rect x="-46" y="-108" width="92" height="16" rx="8" fill={t.light} />
      <rect x="-12" y="-116" width="24" height="10" rx="5" fill={t.shade} />
      {[-16, 0, 16].map((lx) => (
        <rect key={lx} x={lx - 3} y="-80" width="6" height="64" rx="3" fill={t.shade} opacity="0.6" />
      ))}
    </G>
  )
}

/** Sampah kecil: botol, kaleng, kertas remas. */
function Trash({ x, y, s = 1, k = 0, r = 0 }: { x: number; y: number; s?: number; k?: number; r?: number }) {
  return (
    <G x={x} y={y} s={s} r={r}>
      {k % 3 === 0 && (
        <g>
          <rect x="-8" y="-30" width="16" height="30" rx="6" fill="#A9D8E8" />
          <rect x="-4" y="-38" width="8" height="10" rx="2" fill={CORAL} />
        </g>
      )}
      {k % 3 === 1 && (
        <g>
          <rect x="-10" y="-24" width="20" height="24" rx="4" fill={shadeOf(SUN)} />
          <rect x="-10" y="-24" width="13" height="24" rx="4" fill={SUN} />
        </g>
      )}
      {k % 3 === 2 && <path d="M-12 0 Q-16 -14 -6 -18 Q4 -24 12 -14 Q18 -4 10 0Z" fill="#E9EAF2" />}
    </G>
  )
}

function Building({ x, y, w = 70, h = 180, color = '#B9C3D6' }: { x: number; y: number; w?: number; h?: number; color?: string }) {
  const t = tones(color)
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={t.shade} />
      <rect x={x - w / 2} y={y - h} width={w * 0.7} height={h} fill={t.base} />
      {Array.from({ length: Math.floor(h / 34) }, (_, r) =>
        [0, 1].map((c) => <rect key={`${r}${c}`} x={x - w / 2 + 10 + c * (w / 2 - 4)} y={y - h + 14 + r * 34} width={w / 2 - 16} height="18" rx="3" fill={WIN} opacity="0.9" />),
      )}
    </g>
  )
}

function Pot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const t = tones('#C8714A')
  return (
    <G x={x} y={y} s={s}>
      <Floor x={0} y={0} rx={44} />
      <path d="M-34 -54 H34 L26 0 H-26Z" fill={t.shade} />
      <path d="M-34 -54 H14 L8 0 H-26Z" fill={t.base} />
      <rect x="-40" y="-66" width="80" height="16" rx="6" fill={t.light} />
      <rect x="-4" y="-130" width="8" height="70" rx="4" fill="#6B8F3A" />
      <ellipse cx="-24" cy="-118" rx="24" ry="12" fill={LEAF} transform="rotate(-24 -24 -118)" />
      <ellipse cx="24" cy="-104" rx="24" ry="12" fill={shadeOf(LEAF)} transform="rotate(24 24 -104)" />
      <ellipse cx="0" cy="-142" rx="14" ry="24" fill={LEAF} />
    </G>
  )
}

function Tap({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <G x={x} y={y} s={s}>
      <rect x="-90" y="-16" width="70" height="30" rx="10" fill="#A6AEC8" />
      <rect x="-30" y="-24" width="70" height="40" rx="14" fill="#C9CCE6" />
      <rect x="20" y="0" width="26" height="40" rx="10" fill="#A6AEC8" />
      <rect x="-14" y="-46" width="28" height="24" rx="8" fill="#A6AEC8" />
      <rect x="-30" y="-56" width="60" height="14" rx="7" fill="#C9CCE6" />
      <motion.path d="M33 52 Q22 70 33 80 Q44 70 33 52Z" fill={WATER} animate={{ y: [0, 40], opacity: [1, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
    </G>
  )
}

/* ----------------------------------------------------------------- adegan */

function Snack({ c }: { c: string }) {
  switch (c) {
    case 'what':
      return (
        <g>
          <Glow x={200} y={250} r={160} color="#fff" />
          <Pop delay={0.1}>
            <Plate x={200} y={330} s={1.3} />
            <Kembang x={150} y={300} s={0.9} />
            <Cucur x={250} y={312} s={0.8} />
            <Pancong x={196} y={332} s={0.9} />
          </Pop>
          <Pop delay={0.4}>
            <g transform="translate(200 140)">
              <circle r="48" fill={LILAC} />
              <circle r="40" fill="#fff" />
              <path d="M0 0 V-26 M0 0 L18 10" stroke={SOFT.eye} strokeWidth="6" strokeLinecap="round" />
            </g>
          </Pop>
        </g>
      )
    case 'when':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={80} y={420} s={1.15} role="ayah" />
            <Person x={320} y={420} s={1.15} role="ibu" />
            <Person x={200} y={430} s={1.05} role="girl" act="nod" />
          </Pop>
          <Pop delay={0.4}>
            <rect x="120" y="440" width="160" height="16" rx="6" fill={WOOD} />
            <rect x="140" y="452" width="10" height="30" fill={shadeOf(WOOD)} />
            <rect x="250" y="452" width="10" height="30" fill={shadeOf(WOOD)} />
            <Plate x={200} y={436} s={0.55} />
            <Kembang x={180} y={426} s={0.4} />
            <Pancong x={218} y={430} s={0.45} />
          </Pop>
        </g>
      )
    case 'adab':
      return (
        <g>
          <Glow x={200} y={250} r={160} color="#fff" />
          <Pop delay={0.1}>
            <Tap x={120} y={130} s={0.9} />
          </Pop>
          <Pop delay={0.3}>
            <text x="250" y="250" textAnchor="middle" fontFamily="'Amiri', 'Noto Naskh Arabic', serif" fontSize="52" fill={TEAL}>
              بِسْمِ اللّٰهِ
            </text>
          </Pop>
          <Pop delay={0.5}>
            <Plate x={200} y={360} s={1.1} />
            <Ketapang x={170} y={350} />
            <Ketapang x={205} y={356} r={30} />
            <Ketapang x={236} y={348} r={-20} />
            <Check x={330} y={300} r={26} />
          </Pop>
        </g>
      )
    case 'two':
    case 'jar':
    case 'dry':
      return (
        <g>
          <Glow x={200} y={260} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Jar x={c === 'two' ? 120 : 200} y={420} s={c === 'two' ? 0.95 : 1.4}>
              <Kembang x={-22} y={-38} s={0.5} r={20} />
              <Akar x={14} y={-26} s={0.42} r={-20} />
              <Ketapang x={-20} y={-90} s={0.8} r={30} />
              <Ketapang x={28} y={-80} s={0.8} r={-10} />
              {c !== 'two' && <Rengginang x={22} y={-126} s={0.5} />}
              <Kembang x={-4} y={-128} s={0.44} r={-15} />
            </Jar>
          </Pop>
          {c === 'two' && (
            <Pop delay={0.3}>
              <Plate x={290} y={400} s={0.75} leaf />
              <Dongkal x={260} y={398} s={0.5} />
              <Cucur x={316} y={394} s={0.55} />
              <Pepe x={306} y={366} s={0.55} />
              <Label x={120} y={470} text="kering" size={22} color={SOFT.eye} />
              <Label x={290} y={470} text="basah" size={22} color={SOFT.eye} />
            </Pop>
          )}
        </g>
      )
    case 'wet':
    case 'plate':
      return (
        <g>
          <Glow x={200} y={260} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Plate x={200} y={350} s={1.45} leaf />
          </Pop>
          <Pop delay={0.3}>
            <Dongkal x={120} y={346} s={0.75} />
            <Pepe x={210} y={316} s={0.85} />
            <Cucur x={290} y={344} s={0.8} />
            {c === 'plate' && <Rangi x={180} y={372} s={0.75} />}
            {c === 'plate' && <Pancong x={250} y={384} s={0.8} />}
          </Pop>
        </g>
      )
    default:
      return null
  }
}

function Kue({ c }: { c: string }) {
  const one: Record<string, ReactNode> = {
    akar: (
      <g>
        <Akar x={200} y={240} s={1.6} r={-12} />
        <Akar x={190} y={300} s={1.5} r={6} />
        <Akar x={214} y={350} s={1.4} r={-4} />
      </g>
    ),
    kembang: (
      <g>
        <Kembang x={150} y={260} s={1.4} r={10} />
        <Kembang x={262} y={300} s={1.2} r={-20} />
      </g>
    ),
    ketapang: (
      <g>
        {[[140, 250, 20], [200, 236, -10], [258, 254, 40], [170, 300, -30], [232, 306, 10], [120, 330, 60], [200, 346, 0], [280, 336, -40]].map(([a, b, r], k) => (
          <Ketapang key={k} x={a} y={b} s={1.6} r={r} />
        ))}
      </g>
    ),
    rengginang: (
      <g>
        <Rengginang x={150} y={270} s={1.3} />
        <Rengginang x={262} y={300} s={1.15} />
      </g>
    ),
    cucur: (
      <g>
        <Cucur x={140} y={280} s={1.3} />
        <Cucur x={270} y={300} s={1.15} />
      </g>
    ),
    pepe: <Pepe x={200} y={290} s={1.7} />,
    dongkal: <Dongkal x={200} y={330} s={1.5} />,
    rangi: (
      <g>
        <Rangi x={140} y={300} s={1.4} />
        <Rangi x={262} y={316} s={1.3} />
      </g>
    ),
    pancong: (
      <g>
        <Pancong x={150} y={300} s={1.5} r={-6} />
        <Pancong x={260} y={312} s={1.4} r={8} />
      </g>
    ),
  }
  const wet = ['cucur', 'pepe', 'dongkal', 'rangi', 'pancong'].includes(c)
  return (
    <g>
      <Glow x={200} y={260} r={170} color="#fff" />
      <Pop delay={0.05}>
        <Plate x={200} y={360} s={1.45} leaf={wet} />
      </Pop>
      <Pop delay={0.2}>{one[c]}</Pop>
      <Pop delay={0.5}>
        <Label x={200} y={460} text={wet ? 'kue basah' : 'kue kering'} size={22} color={wet ? CORAL : TEAL} />
      </Pop>
    </g>
  )
}

function Move({ c }: { c: string }) {
  switch (c) {
    case 'what':
      return (
        <g>
          <Sky />
          <Ground />
          <Road y={418} />
          <Pop delay={0.1}>
            <HouseS x={70} y={418} s={0.62} />
          </Pop>
          <Pop delay={0.2}>
            <g transform="translate(330 418)">
              <rect x="-60" y="-120" width="120" height="120" rx="6" fill="#FBE3B0" />
              <rect x="-60" y="-120" width="90" height="120" rx="6" fill="#FFF1D2" />
              <path d="M-72 -118 H72 L60 -148 H-60Z" fill={TEAL} />
              <rect x="-16" y="-60" width="32" height="60" rx="4" fill={WOOD} />
              <Label x={0} y={-128} text="SD" size={20} color="#fff" />
            </g>
          </Pop>
          <motion.g animate={{ x: [0, 150] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}>
            <Car x={110} y={470} s={0.9} color={CORAL} />
          </motion.g>
        </g>
      )
    case 'use':
      return (
        <g>
          <Sky />
          <Ground />
          <Road y={430} />
          <Pop delay={0.1}>
            <Bus x={250} y={480} s={0.82} color={BLUE} />
          </Pop>
          <Pop delay={0.4}>
            <Person x={56} y={384} s={0.95} role="kakak" />
          </Pop>
        </g>
      )
    case 'three':
      return (
        <g>
          <rect x="-80" y="0" width="560" height="200" fill="#CFE9F3" />
          <Pop delay={0.1}>
            <Plane x={200} y={90} s={0.75} />
          </Pop>
          <Water y={210} />
          <Pop delay={0.3}>
            <Ship x={200} y={256} s={0.6} />
          </Pop>
          <path d="M-80 330 H480 V600 H-80Z" fill={LEAF} />
          <Road y={380} />
          <Pop delay={0.5}>
            <Car x={200} y={436} s={0.75} color={CORAL} />
          </Pop>
          <Label x={40} y={60} text="udara" size={18} color={SOFT.eye} />
          <Label x={40} y={232} text="air" size={18} color="#fff" />
          <Label x={44} y={362} text="darat" size={18} color="#fff" />
        </g>
      )
    case 'land':
      return (
        <g>
          <Sky />
          <Ground />
          <Road y={400} />
          <Rails y={300} />
          <Pop delay={0.1}>
            <Train x={330} y={296} s={0.62} color="#F4F5FA" stripe={CORAL} cars={2} />
          </Pop>
          <Pop delay={0.3}>
            <Car x={110} y={458} s={0.75} color={TEAL} />
            <Motor x={300} y={462} s={0.8} color={ORANGE} rider />
          </Pop>
        </g>
      )
    case 'water':
      return (
        <g>
          <Sky />
          <path d="M240 300 Q290 250 360 260 Q420 270 440 300Z" fill={LEAF} />
          <Tree x={330} y={290} s={0.35} fruit={false} />
          <Water y={300} />
          <motion.g animate={{ y: [0, -6, 0], rotate: [0, -1.5, 0] }} transition={{ duration: 2.6, repeat: Infinity }}>
            <Ship x={160} y={350} s={0.95} />
          </motion.g>
          <motion.g animate={{ y: [0, 5, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
            <G x={300} y={430} s={0.8}>
              <path d="M-70 -20 H74 L56 16 Q0 24 -56 16Z" fill={shadeOf(CORAL)} />
              <path d="M-70 -20 H74 L66 -4 H-66Z" fill={CORAL} />
              <rect x="-30" y="-44" width="44" height="24" rx="5" fill={SOFT.white.base} />
              <rect x="-62" y="-30" width="10" height="20" fill="#5A5470" />
            </G>
          </motion.g>
          <Label x={330} y={240} text="Kepulauan Seribu" size={16} color={SOFT.eye} />
        </g>
      )
    case 'air':
      return (
        <g>
          <Sky />
          <path d="M-80 420 H480 V600 H-80Z" fill={ROAD.base} />
          <rect x="-80" y="440" width="560" height="6" fill="#fff" opacity="0.6" />
          <motion.g animate={{ x: [-30, 20], y: [20, -20] }} transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}>
            <Plane x={200} y={230} s={1.25} r={-10} />
          </motion.g>
          <Pop delay={0.3}>
            <g transform="translate(330 420)">
              <rect x="-14" y="-120" width="28" height="120" fill="#C9CCE6" />
              <rect x="-34" y="-150" width="68" height="34" rx="8" fill={WIN} />
              <rect x="-38" y="-158" width="76" height="10" rx="5" fill="#A6AEC8" />
            </g>
          </Pop>
        </g>
      )
    case 'then':
      return (
        <g>
          <Sky />
          <Ground />
          <Pop delay={0.1}>
            <Becak x={180} y={250} s={0.78} />
          </Pop>
          <Label x={70} y={150} text="dulu" size={24} color={SOFT.eye} />
          <motion.g animate={{ y: [0, 8, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
            <path d="M200 280 V330 M182 314 L200 334 L218 314" fill="none" stroke={CORAL} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
          <Rails y={470} />
          <Pop delay={0.4}>
            <Train x={300} y={466} s={0.55} color="#EEF1F8" stripe="#2C66B5" accent="#7FB2DA" cars={2} />
          </Pop>
          <Label x={320} y={376} text="sekarang" size={24} color={SOFT.eye} />
        </g>
      )
    default:
      return null
  }
}

function Old({ c }: { c: string }) {
  const v: Record<string, ReactNode> = {
    delman: <Delman x={190} y={440} s={1.05} />,
    becak: <Becak x={200} y={440} s={1.25} />,
    bemo: <Bemo x={200} y={440} s={1.45} />,
    oplet: <Oplet x={200} y={440} s={1.35} />,
  }
  return (
    <g>
      <Sky />
      <Ground />
      <Road y={440} />
      <Pop delay={0.1}>{v[c]}</Pop>
      <rect x="-80" y="0" width="560" height="600" fill="#C9A86A" opacity="0.08" />
    </g>
  )
}

function New({ c }: { c: string }) {
  switch (c) {
    case 'tj':
      return (
        <g>
          <Sky />
          <Ground />
          <Road y={410} />
          <rect x="-80" y="410" width="560" height="44" fill={mix(ROAD.base, '#D85A4A', 0.35)} />
          <motion.g initial={{ x: 120 }} animate={{ x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }}>
            <Bus x={200} y={452} s={1.15} color="#2F6FB6" stripe="#fff" />
          </motion.g>
          <Pop delay={0.5}>
            <g transform="translate(70 400)">
              {Array.from({ length: 6 }, (_, k) => (
                <rect key={k} x={-40 + k * 48} y={-8} width="30" height="16" rx="4" fill={SUN} />
              ))}
            </g>
            <Car x={330} y={500} s={0.5} color={TEAL} />
            <Car x={60} y={500} s={0.5} color={ORANGE} />
          </Pop>
        </g>
      )
    case 'krl':
      return (
        <g>
          <Sky />
          <Ground />
          {[60, 200, 340].map((px) => (
            <rect key={px} x={px - 4} y="210" width="8" height="200" fill="#9AA0B8" />
          ))}
          <rect x="-80" y="206" width="560" height="6" fill="#7A7F96" />
          <Rails y={404} />
          <motion.g initial={{ x: 160 }} animate={{ x: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
            <Train x={300} y={400} s={0.9} color="#F2F3F8" stripe="#D8433B" accent={SUN} cars={2} />
          </motion.g>
        </g>
      )
    case 'mrt':
      return (
        <g>
          <Sky />
          <path d="M-80 300 H480 V600 H-80Z" fill={MUD.base} />
          <path d="M-80 300 H480 V318 H-80Z" fill={LEAF} />
          <rect x="-80" y="340" width="560" height="140" rx="0" fill={MUD.shade} />
          <rect x="-80" y="348" width="560" height="124" fill="#5E6278" />
          <Rails y={466} />
          <motion.g initial={{ x: 160 }} animate={{ x: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
            <Train x={300} y={462} s={0.82} color="#EEF1F8" stripe="#2C66B5" accent="#7FB2DA" cars={2} />
          </motion.g>
          <Pop delay={0.4}>
            <rect x="40" y="200" width="320" height="16" rx="4" fill="#C9CCE6" />
            {[80, 200, 320].map((px) => (
              <rect key={px} x={px - 8} y="216" width="16" height="84" fill="#A6AEC8" />
            ))}
            <Train x={330} y={198} s={0.42} color="#EEF1F8" stripe="#2C66B5" accent="#7FB2DA" cars={2} />
          </Pop>
          <Label x={200} y={330} text="bawah tanah dan layang" size={16} color="#fff" />
        </g>
      )
    case 'lrt':
      return (
        <g>
          <Sky />
          <Ground />
          <Road y={440} />
          <rect x="-80" y="250" width="560" height="26" rx="4" fill="#B5BBD2" />
          <rect x="-80" y="250" width="560" height="8" fill="#D9DCEB" />
          {[60, 200, 340].map((px) => (
            <path key={px} d={`M${px - 20} 276 H${px + 20} L${px + 12} 440 H${px - 12}Z`} fill="#A6AEC8" />
          ))}
          <motion.g initial={{ x: 140 }} animate={{ x: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
            <Train x={300} y={250} s={0.72} color="#F4F5FA" stripe="#D8433B" accent="#3A3550" cars={2} />
          </motion.g>
          <Car x={110} y={490} s={0.55} color={BLUE} />
        </g>
      )
    case 'online':
      return (
        <g>
          <Ground />
          <Road y={430} />
          <Pop delay={0.1}>
            <Phone x={110} y={210} s={1.1}>
              <path d="M-38 -20 H38 M-10 -70 V70 M-38 30 L38 10" stroke="#C9E4D7" strokeWidth="6" />
              <Pin x={6} y={-8} s={0.9} color={CORAL} />
              <rect x="-30" y="40" width="60" height="18" rx="9" fill={TEAL} />
            </Phone>
          </Pop>
          <Pop delay={0.4}>
            <Motor x={290} y={472} s={1.1} color={TEAL} rider helmet={TEAL} />
          </Pop>
        </g>
      )
    default:
      return null
  }
}

/* ------------------------------------------------------------------ banjir */

function Flood({ c }: { c: string }) {
  switch (c) {
    case 'what':
      return (
        <g>
          <RainCloud x={120} y={90} s={1} />
          <RainCloud x={300} y={70} s={0.8} />
          <Rain />
          <Ground />
          <HouseS x={110} y={420} s={0.85} />
          <HouseS x={310} y={420} s={0.7} roof={BLUE} />
          <motion.g initial={{ y: 70 }} animate={{ y: 0 }} transition={{ duration: 2, ease: 'easeOut' }}>
            <Water y={392} color={FLOOD} />
          </motion.g>
        </g>
      )
    case 'rain':
      return (
        <g>
          <rect x="-80" y="0" width="560" height="600" fill="#5E6E8C" opacity="0.15" />
          <RainCloud x={110} y={110} s={1.3} />
          <RainCloud x={290} y={90} s={1.1} />
          <Rain n={18} />
          <Rain n={14} y0={190} x0={50} x1={350} />
          <Ground />
          <ActorSide
            x={200}
            y={414}
            s={1.1}
            who="girl"
            shirt={SUN}
            shN={120}
            elN={60}
            shF={20}
            elF={30}
            hold={
              <g transform="rotate(180)">
                <rect x="-3" y="-80" width="6" height="84" rx="3" fill="#5A5470" />
                <path d="M-72 -78 Q0 -150 72 -78 Z" fill={shadeOf(CORAL)} />
                <path d="M-72 -78 Q-10 -144 40 -100 Q-10 -96 -72 -78Z" fill={CORAL} />
              </g>
            }
          />
        </g>
      )
    case 'trash':
      return (
        <g>
          <Ground />
          <rect x="-80" y="400" width="560" height="60" fill="#8E97B0" />
          <rect x="-80" y="410" width="560" height="40" fill="#5E6E8C" />
          <rect x="-80" y="426" width="560" height="24" fill={FLOOD} />
          {[[40, 446, 0, 20], [90, 440, 1, -30], [140, 444, 2, 10], [190, 446, 0, 70], [240, 440, 2, -10], [290, 446, 1, 40], [340, 444, 2, 0]].map(([a, b, k, r], i) => (
            <Pop key={i} delay={0.1 + i * 0.08}>
              <Trash x={a} y={b} k={k} r={r} s={1.1} />
            </Pop>
          ))}
          <Pop delay={0.6}>
            <Cross x={330} y={200} r={40} />
          </Pop>
          <Pop delay={0.3}>
            <ActorSide x={120} y={340} s={1.0} shirt={ORANGE} shN={50} elN={10} shF={20} elF={10} />
            <Trash x={168} y={348} k={0} r={60} />
          </Pop>
        </g>
      )
    case 'concrete':
      return (
        <g>
          <Sky />
          <path d="M-80 420 H200 V600 H-80Z" fill={LEAF} />
          <path d="M200 420 H480 V600 H200Z" fill="#A6AEC8" />
          <Tree x={60} y={420} s={0.6} fruit={false} />
          <Tree x={150} y={430} s={0.45} fruit={false} />
          <Building x={250} y={420} w={70} h={200} />
          <Building x={340} y={420} w={80} h={260} color="#C9B9D9" />
          <Rain n={10} y0={150} x0={20} x1={380} />
          {[60, 120].map((dx) => (
            <motion.path key={dx} d={`M${dx} 440 V500`} stroke={WATER} strokeWidth="6" strokeLinecap="round" strokeDasharray="6 10" animate={{ strokeDashoffset: [0, -32] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
          ))}
          <ellipse cx="300" cy="438" rx="90" ry="10" fill={FLOOD} />
          <Check x={100} y={480} r={20} />
          <Cross x={300} y={480} r={20} />
        </g>
      )
    case 'river':
      return (
        <g>
          <Sky />
          <path d="M-80 250 Q100 230 200 250 T480 240 V600 H-80Z" fill={LEAF} />
          <path d="M-80 330 Q120 300 200 330 T480 320 V600 H-80Z" fill={MUD.base} />
          <motion.g animate={{ y: [10, -14, 10] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <Water y={320} color="#93A8C0" />
          </motion.g>
          <path d="M-80 250 L60 160 L160 250Z" fill="#7FA36B" />
          <path d="M60 160 L84 176 L60 186 L38 176Z" fill="#fff" />
          <motion.path d="M90 210 Q140 260 200 300" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="4 12" strokeLinecap="round" animate={{ strokeDashoffset: [0, -32] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
          <HouseS x={330} y={330} s={0.55} />
          <Label x={80} y={130} text="dataran tinggi" size={16} color={SOFT.eye} />
        </g>
      )
    case 'rob':
      return (
        <g>
          <Sky />
          <Sun x={330} y={90} r={26} />
          <path d="M-80 380 H480 V600 H-80Z" fill="#E8D3A4" />
          <HouseS x={300} y={390} s={0.6} roof={TEAL} />
          <HouseS x={150} y={396} s={0.5} />
          <motion.g animate={{ x: [0, 60, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M-80 330 Q-20 310 40 330 T160 330 V600 H-80Z" fill={WATER} />
            <path d="M-80 360 Q-20 340 40 360 T160 364 Q220 380 260 392 V600 H-80Z" fill={shadeOf(WATER)} opacity="0.7" />
          </motion.g>
          <Label x={60} y={300} text="laut" size={18} color={SOFT.eye} />
        </g>
      )
    case 'school':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <g transform="translate(300 400)">
              <rect x="-80" y="-140" width="160" height="140" rx="6" fill="#FBE3B0" />
              <rect x="-80" y="-140" width="120" height="140" rx="6" fill="#FFF1D2" />
              <path d="M-96 -138 H96 L80 -174 H-80Z" fill={TEAL} />
              <rect x="-18" y="-70" width="36" height="70" rx="4" fill={WOOD} />
              <Label x={0} y={-150} text="SD" size={20} color="#fff" />
            </g>
          </Pop>
          <Water y={380} color={FLOOD} />
          <Pop delay={0.3}>
            <Actor x={110} y={330} s={1.0} who="boy" shirt={CORAL} armL={10} armR={40} />
          </Pop>
          <Pop delay={0.5}>
            <g transform="translate(170 200)">
              <rect x="-26" y="-34" width="52" height="60" rx="10" fill={shadeOf(BLUE)} />
              <rect x="-26" y="-34" width="38" height="60" rx="10" fill={BLUE} />
              <rect x="-14" y="-48" width="28" height="16" rx="8" fill="none" stroke={shadeOf(BLUE)} strokeWidth="5" />
            </g>
            <Cross x={210} y={160} r={20} />
          </Pop>
        </g>
      )
    case 'damage':
      return (
        <g>
          <rect x="-80" y="0" width="560" height="600" fill="#FFF3D6" />
          <rect x="-80" y="0" width="560" height="320" fill="#F6E7C3" />
          <rect x="60" y="90" width="100" height="80" rx="6" fill={WIN} />
          <Water y={300} color={FLOOD} />
          <motion.g animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
            <G x={120} y={330} s={1} r={-10}>
              <rect x="-40" y="-26" width="80" height="52" rx="4" fill={shadeOf(CORAL)} />
              <rect x="-40" y="-26" width="40" height="52" rx="4" fill={CORAL} />
              <rect x="0" y="-26" width="40" height="52" rx="4" fill={lightOf(CORAL)} />
              <rect x="-2" y="-26" width="4" height="52" fill="#fff" />
            </G>
          </motion.g>
          <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>
            <G x={280} y={300} s={1}>
              <rect x="-50" y="-60" width="100" height="16" rx="5" fill={WOOD} />
              <rect x="-40" y="-46" width="10" height="60" fill={shadeOf(WOOD)} />
              <rect x="30" y="-46" width="10" height="60" fill={shadeOf(WOOD)} />
              <rect x="-50" y="-120" width="12" height="70" rx="5" fill={WOOD} />
            </G>
          </motion.g>
          <Trash x={200} y={330} k={1} r={30} />
        </g>
      )
    case 'sick': {
      const germ = (gx: number, gy: number, r: number, k: number) => (
        <motion.g key={k} animate={{ y: [0, -8, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.3 }}>
          <g transform={`translate(${gx} ${gy})`}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle key={a} cx={Math.cos(a * 0.01745) * r * 1.2} cy={Math.sin(a * 0.01745) * r * 1.2} r={r * 0.28} fill={shadeOf('#7CC27A')} />
            ))}
            <circle r={r} fill={shadeOf('#7CC27A')} />
            <circle r={r * 0.9} cx={-r * 0.08} cy={-r * 0.08} fill="#7CC27A" />
            <circle cx={-r * 0.3} cy={-r * 0.1} r={r * 0.14} fill={SOFT.eye} />
            <circle cx={r * 0.3} cy={-r * 0.1} r={r * 0.14} fill={SOFT.eye} />
            <path d={`M${-r * 0.3} ${r * 0.4} Q0 ${r * 0.18} ${r * 0.3} ${r * 0.4}`} stroke={SOFT.eye} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
          </g>
        </motion.g>
      )
      return (
        <g>
          <Water y={360} color="#9BA98A" />
          {germ(100, 400, 26, 0)}
          {germ(220, 430, 20, 1)}
          {germ(320, 396, 24, 2)}
          <Pop delay={0.2}>
            <g transform="translate(130 200) rotate(-25)">
              <rect x="-11" y="-80" width="22" height="110" rx="11" fill={SOFT.white.shade} />
              <rect x="-11" y="-80" width="15" height="110" rx="8" fill="#fff" />
              <rect x="-4" y="-40" width="8" height="66" rx="4" fill={CORAL} />
              <circle cx="0" cy="34" r="16" fill={CORAL} />
            </g>
          </Pop>
          <Pop delay={0.4}>
            <g transform="translate(280 190)">
              <rect x="-40" y="-50" width="80" height="100" rx="14" fill={SOFT.white.shade} />
              <rect x="-40" y="-50" width="60" height="100" rx="14" fill="#fff" />
              <rect x="-44" y="-64" width="88" height="22" rx="8" fill={TEAL} />
              <rect x="-8" y="-24" width="16" height="44" rx="4" fill={CORAL} />
              <rect x="-22" y="-10" width="44" height="16" rx="4" fill={CORAL} />
            </g>
          </Pop>
        </g>
      )
    }
    case 'jam':
      return (
        <g>
          <Sky />
          <Road y={340} />
          <rect x="-80" y="420" width="560" height="180" fill={ROAD.base} />
          <Water y={400} color={FLOOD} />
          {[[70, 400, CORAL], [200, 404, TEAL], [330, 400, SUN], [130, 470, BLUE], [270, 474, ORANGE]].map(([a, b, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.1}>
              <Car x={Number(a)} y={Number(b)} s={0.7} color={String(col)} />
            </Pop>
          ))}
          <Pop delay={0.7}>
            <g transform="translate(200 160)">
              <path d="M0 -50 L52 40 H-52Z" fill={shadeOf(SUN)} />
              <path d="M0 -46 L46 36 H-46Z" fill={SUN} />
              <rect x="-5" y="-16" width="10" height="30" rx="5" fill={SOFT.eye} />
              <circle cx="0" cy="24" r="6" fill={SOFT.eye} />
            </g>
          </Pop>
        </g>
      )
    case 'clean':
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Heart x={200} y={170} s={3} color={CORAL} />
          </Pop>
          <Ground />
          <Pop delay={0.3}>
            <Actor x={120} y={420} s={1.0} shirt={TEAL} armL={30} armR={60} />
            <Actor x={280} y={420} s={1.0} who="boy" shirt={ORANGE} armL={60} armR={30} />
          </Pop>
          <Pop delay={0.5}>
            <Bin x={200} y={470} s={0.6} />
          </Pop>
        </g>
      )
    case 'bin':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Bin x={290} y={460} s={1.1} />
          </Pop>
          <Pop delay={0.2}>
            <ActorSide x={130} y={412} s={1.3} shirt={CORAL} shN={70} elN={20} shF={20} elF={10} hipN={14} hipF={-10} />
          </Pop>
          <motion.g initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: [0, 50, 90], y: [0, -40, 70], opacity: [1, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8 }}>
            <Trash x={196} y={316} k={0} r={70} s={1.1} />
          </motion.g>
          <Check x={340} y={240} r={28} />
        </g>
      )
    case 'gutter':
      return (
        <g>
          <Ground />
          <rect x="-80" y="430" width="560" height="50" fill="#8E97B0" />
          <rect x="-80" y="440" width="560" height="30" fill="#5E6E8C" />
          <motion.rect x="-80" y="448" width="560" height="22" fill={WATER} animate={{ x: [-30, 0] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
          <Pop delay={0.1}>
            <ActorSide x={90} y={400} s={1.05} shirt={TEAL} bend={40} shN={80} elN={10} shF={70} elF={14} hipN={10} hipF={-10} hold={<g transform="rotate(180)"><rect x="-3" y="-80" width="6" height="84" rx="3" fill={WOOD} /><path d="M-18 -84 H18 L12 -100 H-12Z" fill="#5A5470" /></g>} />
          </Pop>
          <Pop delay={0.3}>
            <Person x={220} y={360} s={1.05} role="ayah" />
          </Pop>
          <Pop delay={0.5}>
            <Bin x={330} y={430} s={0.75} color={ORANGE} />
          </Pop>
        </g>
      )
    case 'plant':
      return (
        <g>
          <Sky />
          <Sun x={330} y={80} r={26} />
          <Ground />
          <Tree x={80} y={430} s={0.8} fruit={false} />
          <Pop delay={0.2}>
            <Pot x={280} y={440} s={1.1} />
          </Pop>
          <Pop delay={0.4}>
            <ActorSide x={190} y={418} s={1.15} who="girl" shirt={PINK} bend={30} shN={70} elN={20} shF={60} elF={30} hipN={20} kneeN={30} hipF={-10} />
          </Pop>
          <Rain n={6} x0={240} x1={340} y0={200} />
        </g>
      )
    case 'biopori':
      return (
        <g>
          <Sky />
          <Rain n={10} y0={120} />
          <path d="M-80 320 H480 V600 H-80Z" fill={MUD.base} />
          <path d="M-80 320 H480 V340 H-80Z" fill={LEAF} />
          {[110, 290].map((hx) => (
            <g key={hx}>
              <rect x={hx - 16} y="320" width="32" height="150" rx="10" fill={MUD.shade} />
              <rect x={hx - 10} y="330" width="20" height="134" rx="8" fill="#7A5A3A" />
              <motion.rect x={hx - 8} y="340" width="16" height="30" rx="8" fill={WATER} animate={{ y: [0, 90], opacity: [1, 0.2] }} transition={{ duration: 1.6, repeat: Infinity }} />
              <circle cx={hx} cy="320" r="20" fill="#A6AEC8" />
              <circle cx={hx} cy="320" r="12" fill="#5E6278" />
            </g>
          ))}
          {[[60, 400], [200, 420], [350, 380], [170, 480], [250, 360]].map(([a, b], k) => (
            <circle key={k} cx={a} cy={b} r="6" fill={MUD.shade} />
          ))}
        </g>
      )
    case 'save':
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Tap x={200} y={200} s={1.6} />
          </Pop>
          <Pop delay={0.4}>
            <g transform="translate(250 400)">
              <path d="M-50 -60 H50 L40 20 H-40Z" fill={shadeOf(BLUE)} />
              <path d="M-50 -60 H20 L14 20 H-40Z" fill={BLUE} />
              <path d="M-44 -20 H44 L40 20 H-40Z" fill={WATER} opacity="0.85" />
            </g>
            <Check x={110} y={380} r={30} />
          </Pop>
        </g>
      )
    default:
      return null
  }
}

function PlbjArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'snack':
      return <Snack c={c} />
    case 'kue':
      return <Kue c={c} />
    case 'move':
      return <Move c={c} />
    case 'old':
      return <Old c={c} />
    case 'new':
      return <New c={c} />
    case 'flood':
      return <Flood c={c} />
    default:
      return <rect width="1" height="1" fill={GRAY} />
  }
}

export const plbjArt: ArtEntry[] = [{ prefixes: ['jkt'], Component: ({ b, c }: ArtProps) => <PlbjArt b={b ?? ''} c={c ?? ''} /> }]
