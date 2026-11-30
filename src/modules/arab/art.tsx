import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { CORAL, EARTH, Glow, INK, LEAF, Label, Person, Pop, SUN, TEAL, WATER, type Role } from '../../shared/art-kit'

import { BLUE, GRAY, LILAC, PINK, AR_FONT } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'

const AR = AR_FONT

const ROLE: Record<string, Role> = { ab: 'ayah', um: 'ibu', jad: 'kakek', jada: 'nenek', akh: 'kakak', ukh: 'girl', am: 'paman', amma: 'bibi' }
const MALE = ['ab', 'jad', 'akh', 'am']

function Bub({ x, y, w = 240, h = 84, text, color = '#fff', ink = INK, size = 46, tail = 'down' }: { x: number; y: number; w?: number; h?: number; text: string; color?: string; ink?: string; size?: number; tail?: 'down' | 'left' | 'right' }) {
  const tx = tail === 'left' ? x - w / 2 + 30 : tail === 'right' ? x + w / 2 - 30 : x
  return (
    <Pop delay={0.2}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="24" fill={color} />
      <path d={`M${tx - 14} ${y + h / 2 - 2} L${tx} ${y + h / 2 + 22} L${tx + 14} ${y + h / 2 - 2}Z`} fill={color} />
      <text x={x} y={y + size * 0.3} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize={size} fill={ink}>
        {text}
      </text>
    </Pop>
  )
}

function Fam({ c }: { c: string }) {
  const role = ROLE[c] ?? 'ayah'
  return (
    <g>
      <Glow x={200} y={260} r={170} color="#fff" />
      <Pop delay={0.1}>
        <Person x={200} y={350} s={2.1} role={role} />
      </Pop>
    </g>
  )
}

function This({ c }: { c: string }) {
  const male = MALE.includes(c)
  const role = ROLE[c] ?? 'ayah'
  return (
    <g>
      <Glow x={200} y={270} r={170} color="#fff" />
      <Bub x={200} y={86} w={200} text={male ? 'هٰذَا' : 'هٰذِهِ'} color={male ? BLUE : CORAL} ink="#fff" size={54} />
      <Pop delay={0.4}>
        <Person x={200} y={370} s={1.75} role={role} />
      </Pop>
    </g>
  )
}

function Num({ c }: { c: string }) {
  const n = Number(c) || 11
  const ind = String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      <Pop delay={0.1}>
        <rect x="50" y="110" width="300" height="190" rx="30" fill="#fff" />
        <text x="200" y="250" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize={ind.length > 1 ? 150 : 130} fill={CORAL}>
          {ind}
        </text>
      </Pop>
      <Pop delay={0.5}>
        <rect x="120" y="330" width="160" height="90" rx="24" fill={TEAL} />
        <text x="200" y="395" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="64" fill="#fff">
          {n}
        </text>
      </Pop>
    </g>
  )
}

function Card({ x, y, ch, bar = false, size = 80 }: { x: number; y: number; ch: string; bar?: boolean; size?: number }) {
  return (
    <g>
      <rect x={x - 48} y={y - 62} width="96" height="124" rx="20" fill="#fff" />
      <text x={x} y={y + 26} textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize={size} fill={INK}>
        {ch}
      </text>
      {bar && <rect x={x - 54} y={y - 44} width="9" height="88" rx="4" fill={CORAL} />}
    </g>
  )
}

function Connect({ c }: { c: string }) {
  if (c === 'six')
    return (
      <g>
        <Glow x={200} y={250} r={170} color="#fff" />
        {['ا', 'د', 'ذ', 'ر', 'ز', 'و'].map((ch, i) => {
          const r = Math.floor(i / 3)
          const k = i % 3
          return (
            <Pop key={i} delay={0.1 + i * 0.15}>
              <Card x={310 - k * 110} y={190 + r * 170} ch={ch} bar />
            </Pop>
          )
        })}
        <Label x={200} y={470} text="tidak menyambung ke kiri" size={26} color={CORAL} />
      </g>
    )
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      {['ي', 'ب', 'أ'].map((ch, i) => (
        <Pop key={i} delay={0.1 + i * 0.2}>
          <Card x={70 + i * 130} y={160} ch={ch} />
        </Pop>
      ))}
      <Label x={135} y={170} text="+" size={44} color={CORAL} />
      <Label x={265} y={170} text="+" size={44} color={CORAL} />
      <Pop delay={0.9}>
        <rect x="70" y="270" width="260" height="150" rx="28" fill="#fff" />
        <text x="200" y="380" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="110" fill={TEAL}>
          أَبِي
        </text>
      </Pop>
    </g>
  )
}

/* ---------------------------------------------------------------- bermain */

function Ball({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke="#D8DDF2" strokeWidth="5" />
      <path d={`M${x} ${y - r * 0.38} l${r * 0.36} ${r * 0.28} l-${r * 0.14} ${r * 0.42} h-${r * 0.44} l-${r * 0.14} -${r * 0.42}Z`} fill={INK} />
      {[0, 72, 144, 216, 288].map((a) => (
        <line key={a} x1={x} y1={y} x2={x + r * 0.95 * Math.sin((a * Math.PI) / 180)} y2={y - r * 0.95 * Math.cos((a * Math.PI) / 180)} stroke={INK} strokeWidth="4" />
      ))}
    </g>
  )
}

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth="9" />
      <circle cx={x} cy={y} r="6" fill={INK} />
    </g>
  )
}

function Play({ c }: { c: string }) {
  const g = (n: ReactNode) => (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      <Pop delay={0.1}>{n}</Pop>
    </g>
  )
  switch (c) {
    case 'ball':
      return g(<Ball x={200} y={250} r={120} />)
    case 'doll':
      return g(
        <g>
          <path d="M110 330 L290 330 L250 250 L150 250Z" fill={PINK} />
          <rect x="165" y="290" width="26" height="110" rx="13" fill="#F1BE96" />
          <rect x="209" y="290" width="26" height="110" rx="13" fill="#F1BE96" />
          <rect x="125" y="230" width="150" height="30" rx="15" fill={PINK} />
          <circle cx="200" cy="170" r="64" fill="#F1BE96" />
          <path d="M136 170 Q140 96 200 100 Q260 96 264 170 Q230 130 200 130 Q170 130 136 170Z" fill="#3A2A24" />
          <circle cx="178" cy="178" r="6" fill={INK} />
          <circle cx="222" cy="178" r="6" fill={INK} />
          <path d="M184 204 Q200 218 216 204" fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round" />
        </g>,
      )
    case 'bike':
      return g(
        <g>
          <Wheel x={110} y={330} r={62} />
          <Wheel x={300} y={330} r={62} />
          <path d="M110 330 L170 220 L260 220 L300 330 M170 220 L210 330 L260 220 M170 220 L150 190 H190 M260 220 L250 170 H290" fill="none" stroke={CORAL} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>,
      )
    case 'kite':
      return g(
        <g>
          <path d="M200 60 L290 190 L200 330 L110 190Z" fill={CORAL} />
          <path d="M200 60 V330 M110 190 H290" stroke="#fff" strokeWidth="5" />
          <path d="M200 330 Q180 380 210 410 Q240 440 200 470" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          {[[196, 384], [212, 424]].map(([bx, by], i) => <path key={i} d={`M${bx - 18} ${by - 12} L${bx + 18} ${by + 12} L${bx - 18} ${by + 12} L${bx + 18} ${by - 12}Z`} fill={SUN} />)}
        </g>,
      )
    case 'car':
      return g(
        <g>
          <rect x="60" y="270" width="280" height="90" rx="22" fill={LILAC} />
          <path d="M120 270 L150 200 H260 L290 270Z" fill={LILAC} />
          <path d="M138 266 L160 212 H196 V266Z M206 266 V212 H252 L276 266Z" fill="#CDEAF4" />
          <Wheel x={130} y={360} r={34} />
          <Wheel x={270} y={360} r={34} />
        </g>,
      )
    case 'rope':
      return g(
        <g>
          <path d="M90 140 Q80 420 200 440 Q320 420 310 140" fill="none" stroke={CORAL} strokeWidth="12" strokeLinecap="round" />
          <rect x="70" y="100" width="40" height="86" rx="16" fill={SUN} />
          <rect x="290" y="100" width="40" height="86" rx="16" fill={SUN} />
        </g>,
      )
    case 'field':
      return g(
        <g>
          <rect x="30" y="130" width="340" height="270" rx="16" fill={LEAF} />
          <rect x="50" y="150" width="300" height="230" fill="none" stroke="#fff" strokeWidth="5" />
          <path d="M200 150 V380" stroke="#fff" strokeWidth="5" />
          <circle cx="200" cy="265" r="42" fill="none" stroke="#fff" strokeWidth="5" />
          <Ball x={200} y={265} r={18} />
        </g>,
      )
    case 'garden':
      return g(
        <g>
          <rect x="30" y="360" width="340" height="60" rx="14" fill={LEAF} />
          <rect x="100" y="230" width="28" height="140" rx="10" fill={EARTH} />
          <circle cx="114" cy="190" r="80" fill="#3FA860" />
          {[[260, 340, CORAL], [310, 350, SUN], [220, 352, PINK]].map(([fx, fy, col], i) => (
            <g key={i}>
              <rect x={Number(fx) - 3} y={Number(fy)} width="6" height="40" fill="#2F8A4A" />
              <circle cx={Number(fx)} cy={Number(fy)} r="16" fill={String(col)} />
              <circle cx={Number(fx)} cy={Number(fy)} r="6" fill="#fff" />
            </g>
          ))}
        </g>,
      )
    case 'yard':
      return g(
        <g>
          <rect x="60" y="190" width="280" height="170" fill="#F4C27B" />
          <path d="M40 190 L200 100 L360 190Z" fill={CORAL} />
          <rect x="170" y="270" width="60" height="90" rx="6" fill={EARTH} />
          {[90, 270].map((wx) => <rect key={wx} x={wx} y="230" width="44" height="44" fill="#CDEAF4" />)}
          <rect x="30" y="360" width="340" height="60" rx="14" fill={GRAY} />
          <rect x="360" y="110" width="6" height="250" fill={INK} />
          <path d="M366 110 H396 V140 H366Z" fill={CORAL} />
        </g>,
      )
    default:
      return g(
        <g>
          <Person x={120} y={360} s={1.5} role="kakak" />
          <Person x={280} y={360} s={1.5} role={c === 'girl' ? 'girl' : 'adik'} />
          <path d="M165 250 Q200 220 235 250" fill="none" stroke={CORAL} strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="215" r="0" />
        </g>,
      )
  }
}

function Talk({ c }: { c: string }) {
  const bubbles: Record<string, [string, string]> = {
    call: ['هَيَّا نَلْعَبْ', 'نَعَمْ'],
    greet: ['السَّلَامُ عَلَيْكُمْ', 'وَعَلَيْكُمُ السَّلَامُ'],
    ask: ['مَنْ هٰذَا؟', 'هٰذَا أَبِي'],
    where: ['أَيْنَ نَلْعَبُ؟', 'فِي الْمَلْعَبِ'],
  }
  const [l, r] = bubbles[c] ?? bubbles.call
  return (
    <g>
      <Glow x={200} y={270} r={170} color="#fff" />
      <Bub x={150} y={90} w={250} h={80} text={l} size={36} tail="left" color={BLUE} ink="#fff" />
      <Bub x={250} y={200} w={250} h={80} text={r} size={36} tail="right" color={CORAL} ink="#fff" />
      <Person x={95} y={440} s={1.1} role="kakak" />
      <Person x={305} y={440} s={1.1} role="adik" />
    </g>
  )
}

function Hayya({ c }: { c: string }) {
  const map: Record<string, [string, string]> = {
    '0': ['هَيَّا نَلْعَبْ مَعًا!', 'bersama'],
    '1': ['هَيَّا نَلْعَبْ كُرَةَ الْقَدَمِ!', 'sepak bola'],
    '2': ['هَيَّا نَلْعَبْ فِي الْمَلْعَبِ!', 'di lapangan'],
  }
  const [t] = map[c] ?? map['0']
  return (
    <g>
      <Glow x={200} y={270} r={170} color="#fff" />
      <Bub x={200} y={110} w={340} h={110} text={t} size={34} color={BLUE} ink="#fff" />
      <Pop delay={0.5}>
        <Person x={110} y={430} s={1.3} role="kakak" />
        <Person x={290} y={430} s={1.3} role="adik" />
      </Pop>
    </g>
  )
}

function Reply({ c }: { c: string }) {
  const map: Record<string, string> = { '0': 'نَعَمْ، هَيَّا بِنَا!', '1': 'بِكُلِّ سُرُوْرٍ!', '2': 'فِكْرَةٌ جَيِّدَةٌ!' }
  return (
    <g>
      <Glow x={200} y={270} r={170} color="#fff" />
      <Bub x={200} y={110} w={320} h={100} text={map[c] ?? map['0']} size={40} color={CORAL} ink="#fff" />
      <Pop delay={0.5}>
        <Person x={200} y={430} s={1.5} role="adik" />
      </Pop>
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: 'spring' }} style={{ transformOrigin: '320px 340px' }}>
        <circle cx="320" cy="340" r="30" fill={TEAL} />
        <path d="M304 340 L316 352 L338 328" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </g>
  )
}

function Mad() {
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      <Pop delay={0.1}>
        <rect x="40" y="110" width="320" height="170" rx="28" fill="#fff" />
        <text x="200" y="230" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="80" fill={INK}>
          دَرَّاجَةٌ
        </text>
      </Pop>
      <Pop delay={0.5}>
        <rect x="75" y="320" width="120" height="64" rx="18" fill={CORAL} />
        <text x="135" y="364" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="44" fill="#fff">رَّ</text>
        <Label x={135} y={414} text="ditekan" size={24} color={CORAL} />
        <rect x="205" y="320" width="120" height="64" rx="18" fill={TEAL} />
        <text x="265" y="364" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="44" fill="#fff">جَا</text>
        <Label x={265} y={414} text="panjang 2 ketukan" size={20} color={TEAL} />
      </Pop>
    </g>
  )
}

function Dir() {
  return (
    <g>
      <Glow x={200} y={250} r={170} color="#fff" />
      <Pop delay={0.1}>
        <rect x="40" y="170" width="320" height="130" rx="26" fill="#fff" />
        <text x="200" y="262" textAnchor="middle" fontFamily={AR} fontWeight="700" fontSize="70" fill={INK}>
          أُسْرَتِي
        </text>
      </Pop>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <path d="M340 340 H60" stroke={CORAL} strokeWidth="9" strokeLinecap="round" />
        <path d="M84 318 L60 340 L84 362" fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <Label x={200} y={420} text="kanan ke kiri" size={32} color={TEAL} />
    </g>
  )
}

export function ArArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'fam':
      return <Fam c={c} />
    case 'this':
      return <This c={c} />
    case 'num':
      return <Num c={c} />
    case 'conn':
      return <Connect c={c} />
    case 'play':
      return <Play c={c} />
    case 'talk':
      return <Talk c={c} />
    case 'hayya':
      return <Hayya c={c} />
    case 'reply':
      return <Reply c={c} />
    case 'mad':
      return <Mad />
    case 'dir':
      return <Dir />
    default:
      return <rect width="1" height="1" fill={WATER} />
  }
}


export const arabArt: ArtEntry[] = [{ prefixes: ['ar'], Component: ({ b, c }: ArtProps) => <ArArt b={b ?? ''} c={c ?? ''} /> }]
