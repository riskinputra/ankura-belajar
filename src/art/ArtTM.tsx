import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { CORAL, Glow, INK, Label, LEAF, Pop, SUN, TEAL } from './artkit'

const BLUE = '#3F7FB8'
const LILAC = '#8FA9E6'
const PINK = '#F59FB0'
const ORANGE = '#FF9F3D'
const GRAY = '#D3DAE6'
const AR = "'Amiri', 'Noto Naskh Arabic', serif"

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

/* ---------------------------------------------------------------- Matematika */

const Cookie = ({ x, y, r = 24, off = false }: { x: number; y: number; r?: number; off?: boolean }) => (
  <motion.g animate={{ opacity: off ? 0.22 : 1 }} transition={{ delay: 1.1, duration: 0.5 }}>
    <circle cx={x} cy={y} r={r} fill="#E8B26A" />
    {[[-8, -6], [7, -9], [8, 8], [-9, 9], [0, 0]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r={r / 6} fill="#6B4A2B" />)}
  </motion.g>
)

function Eq({ a, b, r, y = 420 }: { a: number; b: number; r: number; y?: number }) {
  return (
    <Pop delay={1.3}>
      <rect x="60" y={y - 52} width="280" height="76" rx="22" fill="#fff" />
      <text x="200" y={y} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="52" fill={INK}>
        {a}
        <tspan fill={CORAL}> − </tspan>
        {b}
        <tspan fill={CORAL}> = </tspan>
        <tspan fill={TEAL}>{r}</tspan>
      </text>
    </Pop>
  )
}

function Cookies({ a, b, y0 = 190 }: { a: number; b: number; y0?: number }) {
  return (
    <g>
      {Array.from({ length: a }, (_, i) => {
        const row = Math.floor(i / 5)
        const col = i % 5
        const inRow = Math.min(5, a - row * 5)
        const x = 200 + (col - (inRow - 1) / 2) * 62
        const off = i >= a - b
        return (
          <Pop key={i} delay={0.05 + i * 0.07}>
            <Cookie x={x} y={y0 + row * 70} off={off} />
            {off && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                <path d={`M${x - 14} ${y0 + row * 70 - 14} L${x + 14} ${y0 + row * 70 + 14} M${x + 14} ${y0 + row * 70 - 14} L${x - 14} ${y0 + row * 70 + 14}`} stroke={CORAL} strokeWidth="6" strokeLinecap="round" />
              </motion.g>
            )}
          </Pop>
        )
      })}
    </g>
  )
}

function Bond({ n, a }: { n: number; a: number }) {
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      <path d="M200 160 L110 290 M200 160 L290 290" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {[[200, 130, n, SUN], [110, 320, a, CORAL], [290, 320, n - a, TEAL]].map(([x, y, v, col], i) => (
        <Pop key={i} delay={0.1 + i * 0.25}>
          <circle cx={Number(x)} cy={Number(y)} r="58" fill={String(col)} />
          <text x={Number(x)} y={Number(y) + 24} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="68" fill={i === 0 ? INK : '#fff'}>
            {String(v)}
          </text>
        </Pop>
      ))}
    </g>
  )
}

function Sign({ c }: { c: string }) {
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      <Pop delay={0.1}>
        <circle cx="200" cy="230" r="120" fill="#fff" />
        {c === 'minus' && <rect x="130" y="212" width="140" height="34" rx="17" fill={CORAL} />}
        {c === 'equal' && (
          <>
            <rect x="130" y="185" width="140" height="30" rx="15" fill={TEAL} />
            <rect x="130" y="248" width="140" height="30" rx="15" fill={TEAL} />
          </>
        )}
      </Pop>
      <Pop delay={0.5}>
        <Label x={200} y={420} text={c === 'minus' ? 'dikurangi' : 'sama dengan'} size={40} color={INK} />
      </Pop>
    </g>
  )
}

/* bangun datar */

function Shape({ k, x, y, s = 1, color }: { k: string; x: number; y: number; s?: number; color: string }) {
  const t = `translate(${x} ${y}) scale(${s})`
  switch (k) {
    case 'tri':
      return <path transform={t} d="M0 -60 L64 50 H-64Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth="8" />
    case 'sq':
      return <rect transform={t} x="-52" y="-52" width="104" height="104" rx="6" fill={color} />
    case 'rect':
      return <rect transform={t} x="-70" y="-42" width="140" height="84" rx="6" fill={color} />
    case 'circle':
      return <circle transform={t} r="56" fill={color} />
    case 'pent':
      return <path transform={t} d="M0 -56 L54 -16 L34 48 H-34 L-54 -16Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth="6" />
    case 'hex':
      return <path transform={t} d="M-28 -50 H28 L56 0 L28 50 H-28 L-56 0Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth="6" />
    default:
      return null
  }
}

function Shapes({ c }: { c: string }) {
  if (c === 'all')
    return (
      <g>
        <Glow x={200} y={250} r={160} color="#fff" />
        <Pop delay={0.1}><Shape k="tri" x={110} y={150} s={0.9} color={LILAC} /></Pop>
        <Pop delay={0.3}><Shape k="sq" x={290} y={150} s={0.9} color={CORAL} /></Pop>
        <Pop delay={0.5}><Shape k="circle" x={110} y={340} s={0.9} color={TEAL} /></Pop>
        <Pop delay={0.7}><Shape k="pent" x={290} y={340} s={0.9} color={SUN} /></Pop>
      </g>
    )
  const dots = (pts: [number, number][]) =>
    pts.map(([px, py], i) => (
      <Pop key={i} delay={0.6 + i * 0.12}>
        <circle cx={px} cy={py} r="11" fill={INK} />
      </Pop>
    ))
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      {c === 'tri' && (
        <>
          <Pop delay={0.1}><Shape k="tri" x={200} y={230} s={1.7} color={LILAC} /></Pop>
          {dots([[200, 128], [91, 317], [309, 317]])}
          <Label x={200} y={430} text="3 sisi, 3 sudut" size={34} color={INK} />
        </>
      )}
      {c === 'sq' && (
        <>
          <Pop delay={0.1}><Shape k="sq" x={130} y={170} s={1.1} color={CORAL} /></Pop>
          <Pop delay={0.3}><Shape k="rect" x={230} y={330} s={1.2} color={TEAL} /></Pop>
          {dots([[73, 113], [187, 113], [73, 227], [187, 227]])}
          {dots([[146, 280], [314, 280], [146, 380], [314, 380]])}
          <Label x={200} y={450} text="4 sisi, 4 sudut" size={34} color={INK} />
        </>
      )}
      {c === 'circle' && (
        <>
          <Pop delay={0.1}><Shape k="circle" x={200} y={230} s={2.2} color={TEAL} /></Pop>
          <Label x={200} y={420} text="1 sisi melengkung" size={32} color={INK} />
          <Label x={200} y={462} text="tanpa sudut" size={32} color={CORAL} />
        </>
      )}
      {c === 'poly' && (
        <>
          <Pop delay={0.1}><Shape k="pent" x={110} y={230} s={1.2} color={SUN} /></Pop>
          <Pop delay={0.4}><Shape k="hex" x={290} y={230} s={1.2} color={PINK} /></Pop>
          <Label x={110} y={340} text="segi lima" size={26} color={INK} />
          <Label x={290} y={340} text="segi enam" size={26} color={INK} />
        </>
      )}
    </g>
  )
}

function Basket({ x, y, label, children }: { x: number; y: number; label: string; children?: ReactNode }) {
  return (
    <g>
      <Pop delay={0.1}>
        <path d={`M${x - 80} ${y - 60} H${x + 80} L${x + 66} ${y + 70} H${x - 66}Z`} fill="#fff" stroke={GRAY} strokeWidth="4" />
      </Pop>
      {children}
      <Label x={x} y={y + 112} text={label} size={26} color={TEAL} />
    </g>
  )
}

function Group({ c }: { c: string }) {
  if (c === 'shape')
    return (
      <g>
        <Basket x={105} y={250} label="lingkaran">
          <Pop delay={0.3}><circle cx="75" cy="230" r="22" fill={TEAL} /><circle cx="135" cy="230" r="22" fill={TEAL} /><circle cx="105" cy="285" r="22" fill={TEAL} /></Pop>
        </Basket>
        <Basket x={295} y={250} label="segi empat">
          <Pop delay={0.5}><rect x="253" y="208" width="44" height="44" fill={CORAL} /><rect x="303" y="208" width="44" height="44" fill={CORAL} /><rect x="274" y="262" width="52" height="44" fill={CORAL} /></Pop>
        </Basket>
      </g>
    )
  if (c === 'color')
    return (
      <g>
        {[[70, CORAL, 'merah'], [200, SUN, 'kuning'], [330, BLUE, 'biru']].map(([x, col, nm], i) => (
          <Basket key={i} x={Number(x)} y={260} label={String(nm)}>
            <Pop delay={0.3 + i * 0.2}>
              <circle cx={Number(x) - 20} cy="238" r="18" fill={String(col)} />
              <circle cx={Number(x) + 20} cy="238" r="18" fill={String(col)} />
              <circle cx={Number(x)} cy="282" r="18" fill={String(col)} />
            </Pop>
          </Basket>
        ))}
      </g>
    )
  return (
    <g>
      <Basket x={105} y={250} label="besar">
        <Pop delay={0.3}><circle cx="105" cy="250" r="56" fill={ORANGE} /><path d="M49 250 H161 M105 194 V306" stroke={INK} strokeWidth="4" /></Pop>
      </Basket>
      <Basket x={295} y={250} label="kecil">
        <Pop delay={0.5}><circle cx="295" cy="260" r="14" fill={LILAC} /><circle cx="270" cy="278" r="14" fill={TEAL} /><circle cx="322" cy="276" r="14" fill={CORAL} /></Pop>
      </Basket>
    </g>
  )
}

function Draw({ c }: { c: string }) {
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      <Pop delay={0.1}><rect x="60" y="110" width="280" height="300" rx="10" fill="#fff" stroke={GRAY} strokeWidth="4" /></Pop>
      {c === '0' && (
        <>
          <motion.circle cx="200" cy="260" r="70" fill="none" stroke={INK} strokeWidth="6" strokeDasharray="2 0" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1 }} />
          <Pop delay={0.2}><circle cx="290" cy="170" r="40" fill="#E8B26A" stroke="#C98F58" strokeWidth="4" /></Pop>
        </>
      )}
      {c === '1' && (
        <>
          {[[200, 160], [110, 340], [290, 340]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="9" fill={INK} />
          ))}
          <motion.path d="M200 160 L110 340 L290 340 Z" fill="none" stroke={CORAL} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2 }} />
        </>
      )}
      {c === '2' && (
        <>
          <motion.path d="M120 200 H280 V340 H120Z" fill="none" stroke={TEAL} strokeWidth="6" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2 }} />
          <Pop delay={0.2}>
            <rect x="110" y="365" width="190" height="34" rx="4" fill={SUN} />
            {Array.from({ length: 10 }, (_, k) => <line key={k} x1={122 + k * 18} y1={365} x2={122 + k * 18} y2={k % 2 ? 378 : 386} stroke={INK} strokeWidth="2" />)}
          </Pop>
        </>
      )}
    </g>
  )
}

function Pat({ c }: { c: string }) {
  const seq: ReactNode[] = []
  const xs = [44, 108, 172, 236, 300]
  const mk = (k: string, i: number, s = 0.5, col: string) => <Shape key={i} k={k} x={xs[i]} y={250} s={s} color={col} />
  if (c === '0') ['tri', 'circle', 'tri', 'circle', 'tri'].forEach((k, i) => seq.push(mk(k, i, 0.5, k === 'tri' ? LILAC : TEAL)))
  else if (c === '1') [0.5, 0.28, 0.5, 0.28, 0.5].forEach((sz, i) => seq.push(mk('sq', i, sz, CORAL)))
  else if (c === '2') ['tri', 'sq', 'circle', 'tri', 'sq'].forEach((k, i) => seq.push(mk(k, i, 0.5, k === 'tri' ? LILAC : k === 'sq' ? CORAL : TEAL)))
  else {
    ;['tri', 'circle', 'tri', 'circle'].forEach((k, i) => seq.push(mk(k, i, 0.4, k === 'tri' ? LILAC : TEAL)))
  }
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      {seq.map((s, i) => <Pop key={i} delay={0.1 + i * 0.15}>{s}</Pop>)}
      {c !== '3' && (
        <Pop delay={1}>
          <circle cx="364" cy="250" r="26" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="6 8" />
          <Label x={364} y={262} text="?" size={36} color={CORAL} />
        </Pop>
      )}
    </g>
  )
}

function Comp({ c }: { c: string }) {
  const part = (delay: number, from: [number, number], children: ReactNode) => (
    <motion.g initial={{ x: from[0], y: from[1], opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 70, damping: 14, delay }}>
      {children}
    </motion.g>
  )
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      {c === 'house' && (
        <>
          {part(0.2, [0, -120], <path d="M70 250 L200 130 L330 250Z" fill={CORAL} />)}
          {part(0.5, [0, 120], <rect x="90" y="250" width="220" height="150" fill={SUN} />)}
          {part(1, [0, 0], <><rect x="175" y="320" width="50" height="80" fill="#C98F58" /><rect x="110" y="280" width="44" height="44" fill="#CDEAF4" /><rect x="246" y="280" width="44" height="44" fill="#CDEAF4" /></>)}
        </>
      )}
      {c === 'car' && (
        <>
          {part(0.2, [0, -120], <rect x="60" y="260" width="280" height="90" rx="10" fill={CORAL} />)}
          {part(0.5, [-120, 0], <rect x="120" y="190" width="150" height="70" rx="8" fill={LILAC} />)}
          {part(0.8, [0, 120], <><circle cx="130" cy="360" r="38" fill={INK} /><circle cx="270" cy="360" r="38" fill={INK} /><circle cx="130" cy="360" r="14" fill="#fff" /><circle cx="270" cy="360" r="14" fill="#fff" /></>)}
        </>
      )}
      {c === 'ice' && (
        <>
          {part(0.2, [0, 120], <path d="M120 270 L200 440 L280 270Z" fill="#E8B26A" />)}
          {part(0.6, [0, -120], <circle cx="200" cy="215" r="80" fill={PINK} />)}
          {part(1, [0, 0], <circle cx="200" cy="150" r="10" fill={CORAL} />)}
        </>
      )}
    </g>
  )
}

function Dec({ c }: { c: string }) {
  return (
    <g>
      <Glow x={200} y={250} r={160} color="#fff" />
      {c === '0' ? (
        <>
          <motion.path d="M100 130 H300 V330 Z" fill={CORAL} initial={{ x: 0, y: 0 }} animate={{ x: 16, y: -14 }} transition={{ delay: 0.8, duration: 0.6 }} />
          <motion.path d="M100 130 V330 H300 Z" fill={TEAL} initial={{ x: 0, y: 0 }} animate={{ x: -16, y: 14 }} transition={{ delay: 0.8, duration: 0.6 }} />
        </>
      ) : (
        <>
          <motion.rect x="60" y="190" width="130" height="130" fill={CORAL} initial={{ x: 0 }} animate={{ x: -10 }} transition={{ delay: 0.8, duration: 0.6 }} />
          <motion.rect x="190" y="190" width="130" height="130" fill={TEAL} initial={{ x: 0 }} animate={{ x: 10 }} transition={{ delay: 0.8, duration: 0.6 }} />
        </>
      )}
      <Label x={200} y={440} text={c === '0' ? '1 persegi = 2 segitiga' : '1 persegi panjang = 2 persegi'} size={26} color={INK} />
    </g>
  )
}

export function MatArt({ b, c, d }: { b: string; c: string; d: string }) {
  switch (b) {
    case 'sub': {
      const a = Number(c) || 5
      const n = Number(d) || 2
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Cookies a={a} b={n} />
          <Eq a={a} b={n} r={a - n} />
        </g>
      )
    }
    case 'zero': {
      const a = Number(c) || 4
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Cookies a={a} b={0} />
          <Eq a={a} b={0} r={a} />
        </g>
      )
    }
    case 'self': {
      const a = Number(c) || 5
      return (
        <g>
          <Glow x={200} y={250} r={170} color="#fff" />
          <Cookies a={a} b={a} />
          <Eq a={a} b={a} r={0} />
        </g>
      )
    }
    case 'pair':
      return <Bond n={Number(c) || 7} a={Number(d) || 4} />
    case 'sign':
      return <Sign c={c} />
    case 'shape':
      return <Shapes c={c} />
    case 'group':
      return <Group c={c} />
    case 'draw':
      return <Draw c={c} />
    case 'pat':
      return <Pat c={c} />
    case 'comp':
      return <Comp c={c} />
    case 'dec':
      return <Dec c={c} />
    default:
      return <rect width="1" height="1" fill={LEAF} />
  }
}
