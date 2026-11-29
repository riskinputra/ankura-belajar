import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, CORAL, Cross, Glow, Ground, Heart, INK, Label, LEAF, Person, Pop, SKIN, Head, lookOf, type Role, SUN, TEAL, WATER, Cloud } from './artkit'
import { Tooth } from './ArtEng'

const GRAY = '#D3DAE6'
const PINK = '#F59FB0'
const BLUE = '#3F7FB8'
const LILAC = '#8FA9E6'
const WOOD = '#C98F58'
const SCREEN = '#CDEAF4'

/* ---------------------------------------------------------------- tokoh bergerak */

interface ActorProps {
  x: number
  y: number
  s?: number
  shirt?: string
  who?: Role
  /** Sudut lengan ke luar, 0 = tergantung, 180 = lurus ke atas. */
  armL?: number
  armR?: number
  legL?: number
  legR?: number
  tilt?: number
  children?: ReactNode
}

export function Actor({ x, y, s = 1, who, shirt = CORAL, armL = 8, armR = 8, legL = 4, legR = 4, tilt = 0, children }: ActorProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      <g transform={`translate(-12 -6) rotate(${legL})`}>
        <rect x="-9" y="0" width="18" height="46" rx="9" fill="#2E3F73" />
        <ellipse cx="0" cy="46" rx="14" ry="7" fill={INK} />
      </g>
      <g transform={`translate(12 -6) rotate(${-legR})`}>
        <rect x="-9" y="0" width="18" height="46" rx="9" fill="#2E3F73" />
        <ellipse cx="0" cy="46" rx="14" ry="7" fill={INK} />
      </g>
      <g transform={`translate(-24 -46) rotate(${armL})`}>
        <rect x="-8" y="-6" width="16" height="50" rx="8" fill={shirt} />
        <circle cy="46" r="9" fill={SKIN} />
      </g>
      <g transform={`translate(24 -46) rotate(${-armR})`}>
        <rect x="-8" y="-6" width="16" height="50" rx="8" fill={shirt} />
        <circle cy="46" r="9" fill={SKIN} />
      </g>
      <rect x="-26" y="-56" width="52" height="64" rx="20" fill={shirt} />
      <Head look={{ ...lookOf(who ?? (shirt === PINK || shirt === TEAL ? 'girl' : 'kakak')), shirt }} />
      {children}
    </g>
  )
}

const Ball = ({ x, y, r = 16, color = CORAL }: { x: number; y: number; r?: number; color?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={color} />
    <path d={`M0 ${-r} Q${-r * 0.7} 0 0 ${r} M0 ${-r} Q${r * 0.7} 0 0 ${r} M${-r} 0 H${r}`} fill="none" stroke="#fff" strokeWidth={Math.max(2, r / 6)} />
  </g>
)

const Soccer = ({ x, y, r = 20 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" stroke={INK} strokeWidth="3" />
    <path d={`M0 ${-r * 0.45} L${r * 0.43} ${-r * 0.14} L${r * 0.27} ${r * 0.36} L${-r * 0.27} ${r * 0.36} L${-r * 0.43} ${-r * 0.14}Z`} fill={INK} />
  </g>
)

const Path = ({ d, delay = 0 }: { d: string; delay?: number }) => (
  <motion.path d={d} fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay }} />
)

const Bat = ({ x, y, rot }: { x: number; y: number; rot: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-6" y="-70" width="12" height="80" rx="6" fill={LILAC} />
    <rect x="-9" y="-72" width="18" height="40" rx="9" fill={LILAC} />
  </g>
)

/* ---------------------------------------------------------------- PJOK */

function PjokArt({ b, c }: { b: string; c: string }) {
  return (
    <g>
      <Ground />
      <g transform="translate(0 -40)">
        <PjokInner b={b} c={c} />
      </g>
    </g>
  )
}

function PjokInner({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'throw': {
      const [aim, path] = c === 'lob' ? [[300, 150], 'M130 250 Q210 20 300 300'] : c === 'ground' ? [[300, 430], 'M130 420 L300 430'] : [[300, 260], 'M130 262 L300 262']
      void aim
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={90} y={430} s={1.5} armR={c === 'ground' ? 40 : 150} armL={20} shirt={CORAL} />
            <Actor x={320} y={430} s={1.3} shirt={TEAL} armL={70} armR={70} />
          </Pop>
          <Path d={path} delay={0.3} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Ball x={c === 'ground' ? 292 : 130} y={c === 'lob' ? 250 : c === 'ground' ? 430 : 262} r={14} />
          </motion.g>
        </g>
      )
    }
    case 'catch':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={200} y={430} s={1.9} armL={150} armR={150} shirt={TEAL} />
          </Pop>
          <Path d="M300 40 Q240 100 214 150" delay={0.2} />
          <motion.g animate={{ y: [0, 10, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <Ball x={206} y={118} r={16} />
          </motion.g>
          <Check x={330} y={150} r={26} />
        </g>
      )
    case 'hit':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={140} y={430} s={1.8} armR={115} armL={90} shirt={CORAL}>
              <g transform="translate(56 -92)">
                <Bat x={0} y={0} rot={30} />
              </g>
            </Actor>
          </Pop>
          <Ball x={260} y={210} r={15} color={SUN} />
          <Path d="M276 200 Q340 140 380 90" delay={0.5} />
        </g>
      )
    case 'kick':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={130} y={420} s={1.9} legR={55} armL={40} armR={30} shirt={BLUE} />
          </Pop>
          <Soccer x={290} y={470} r={26} />
          <Path d="M310 440 Q350 360 370 330" delay={0.4} />
          <g transform="translate(350 470)">
            <rect x="0" y="-60" width="46" height="90" fill="none" stroke={INK} strokeWidth="5" />
          </g>
        </g>
      )
    case 'dribble':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={130} y={420} s={1.9} legL={-18} legR={28} armL={30} armR={-25} shirt={TEAL} />
          </Pop>
          {[0, 1, 2].map((k) => (
            <motion.g key={k} animate={{ x: [0, 6, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: k * 0.15 }}>
              <Soccer x={230 + k * 46} y={478} r={20 - k * 3} />
            </motion.g>
          ))}
          <Path d="M200 484 H350" delay={0.3} />
        </g>
      )
    case 'warm':
      return (
        <g>
          <Sunny />
          <Pop delay={0.1}>
            <Actor x={200} y={430} s={2.1} armL={165} armR={165} shirt={PINK} />
          </Pop>
          <Pop delay={0.6}>
            <Label x={200} y={70} text="Bismillah" size={36} color={TEAL} />
          </Pop>
        </g>
      )
    case 'sport':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={110} y={430} s={1.8} shirt={CORAL} armL={160} armR={20} />
            <Actor x={290} y={430} s={1.8} shirt={TEAL} armL={30} armR={120} />
          </Pop>
          <Pop delay={0.6}>
            <Heart x={200} y={130} s={2} />
          </Pop>
        </g>
      )
    case 'safe':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={110} y={430} s={1.7} shirt={CORAL} armL={50} armR={50} />
            <Actor x={290} y={430} s={1.7} shirt={TEAL} armL={50} armR={50} />
          </Pop>
          <Pop delay={0.6}>
            <Check x={200} y={140} r={40} />
          </Pop>
        </g>
      )
    case 'ball':
      return (
        <g>
          <Glow x={200} y={260} r={150} color="#fff" />
          <Pop delay={0.1}>
            <Soccer x={130} y={330} r={56} />
          </Pop>
          <Pop delay={0.3}>
            <Ball x={290} y={320} r={34} color={SUN} />
            <Bat x={340} y={430} rot={-20} />
          </Pop>
        </g>
      )
    case 'small':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <Ball x={110} y={200} r={26} color={SUN} />
            <g transform="translate(290 190) rotate(-20)">
              <rect x="-6" y="0" width="12" height="60" rx="6" fill={WOOD} />
              <ellipse cy="-24" rx="38" ry="44" fill={CORAL} />
              <circle cy="-24" r="22" fill="none" stroke="#fff" strokeWidth="3" />
            </g>
          </Pop>
          <Pop delay={0.35}>
            <g transform="translate(110 360)">
              <path d="M0 0 L-16 -50 H16Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <ellipse cy="6" rx="14" ry="10" fill={CORAL} />
            </g>
            <g transform="translate(290 360) rotate(30)">
              <ellipse cy="-30" rx="34" ry="42" fill="none" stroke={INK} strokeWidth="5" />
              <path d="M-20 -30 H20 M0 -66 V6" stroke={INK} strokeWidth="2" />
              <rect x="-5" y="10" width="10" height="56" rx="5" fill={LILAC} />
            </g>
          </Pop>
        </g>
      )
    case 'kasti':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={110} y={430} s={1.7} shirt={CORAL} armR={110} armL={80}>
              <g transform="translate(52 -88)">
                <Bat x={0} y={0} rot={25} />
              </g>
            </Actor>
          </Pop>
          <Ball x={250} y={300} r={18} color={SUN} />
          {[[300, 450], [340, 410], [370, 450]].map(([px, py], k) => (
            <Pop key={k} delay={0.4 + k * 0.1}>
              <rect x={Number(px) - 5} y={Number(py) - 50} width="10" height="50" rx="4" fill={WOOD} />
              <circle cx={px} cy={Number(py) - 54} r="7" fill={CORAL} />
            </Pop>
          ))}
        </g>
      )
    case 'basket':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={100} y={430} s={1.7} shirt={TEAL} armR={150} armL={20} />
          </Pop>
          <Pop delay={0.3}>
            <g transform="translate(310 430)">
              <path d="M-48 -70 H48 L36 0 H-36Z" fill={WOOD} />
              <path d="M-48 -70 H48" stroke={INK} strokeWidth="5" />
            </g>
          </Pop>
          <Path d="M130 250 Q220 40 310 330" delay={0.3} />
          <Ball x={140} y={232} r={14} color={SUN} />
        </g>
      )
    case 'bad': {
      const shuttle = (
        <g transform="translate(200 120) rotate(180)">
          <circle r="9" fill="#fff" stroke={INK} strokeWidth="2" />
          <path d="M-9 0 L-18 32 H18 L9 0Z" fill="#fff" stroke={INK} strokeWidth="2" />
        </g>
      )
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={90} y={430} s={1.5} shirt={CORAL} armR={140} armL={20}>
              <g transform="translate(46 -150) rotate(20)">
                <ellipse cy="-30" rx="22" ry="30" fill="none" stroke={INK} strokeWidth="4" />
                <rect x="-3" y="0" width="6" height="40" rx="3" fill={INK} />
              </g>
            </Actor>
            <Actor x={310} y={430} s={1.5} shirt={TEAL} armL={140} armR={20}>
              <g transform="translate(-46 -150) rotate(-20)">
                <ellipse cy="-30" rx="22" ry="30" fill="none" stroke={INK} strokeWidth="4" />
                <rect x="-3" y="0" width="6" height="40" rx="3" fill={INK} />
              </g>
            </Actor>
          </Pop>
          <g stroke={INK} strokeWidth="5" strokeLinecap="round">
            <line x1="170" y1="470" x2="170" y2="400" />
            <line x1="230" y1="470" x2="230" y2="400" />
            <path d="M170 404 Q200 420 230 404" fill="none" stroke={CORAL} />
          </g>
          <motion.g animate={{ y: [0, 20, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            {shuttle}
          </motion.g>
        </g>
      )
    }
    default:
      return <rect width="1" height="1" fill={LEAF} />
  }
}

function Sunny() {
  return (
    <g>
      <Glow x={330} y={90} r={70} />
      <circle cx="330" cy="90" r="30" fill={SUN} />
    </g>
  )
}

/* ---------------------------------------------------------------- Informatika */

const Phone = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-26" y="-48" width="52" height="96" rx="10" fill={INK} />
    <rect x="-21" y="-40" width="42" height="80" rx="5" fill={SCREEN} />
  </g>
)
const Tablet = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-46" y="-34" width="92" height="68" rx="8" fill={INK} />
    <rect x="-40" y="-28" width="80" height="56" rx="4" fill={SCREEN} />
  </g>
)
const Laptop = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-42" y="-38" width="84" height="54" rx="5" fill={INK} />
    <rect x="-37" y="-33" width="74" height="44" rx="2" fill={SCREEN} />
    <path d="M-56 22 H56 L48 16 H-48Z" fill={GRAY} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </g>
)
const Tv = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-52" y="-36" width="104" height="68" rx="6" fill={INK} />
    <rect x="-46" y="-30" width="92" height="56" rx="3" fill={SCREEN} />
    <path d="M-18 44 H18 M0 32 V44" stroke={INK} strokeWidth="5" strokeLinecap="round" />
  </g>
)
const Radio = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M20 -24 L44 -56" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <rect x="-42" y="-26" width="84" height="52" rx="10" fill={CORAL} />
    <circle cx="-16" cy="0" r="14" fill="#fff" />
    <circle cx="-16" cy="0" r="6" fill={CORAL} />
    <path d="M10 -8 H32 M10 2 H32 M10 12 H32" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </g>
)
const Remote = ({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x="-16" y="-44" width="32" height="88" rx="10" fill={TEAL} />
    <circle cy="-26" r="6" fill={CORAL} />
    {[-8, 6, 20].map((yy) => (
      <g key={yy}>
        <circle cx="-7" cy={yy} r="4" fill="#fff" />
        <circle cx="7" cy={yy} r="4" fill="#fff" />
      </g>
    ))}
  </g>
)
const Router = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 -8 L-34 -50 M26 -8 L34 -50" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <rect x="-46" y="-12" width="92" height="28" rx="8" fill={INK} />
    {[-24, -8, 8].map((cx) => (
      <circle key={cx} cx={cx} cy="2" r="4" fill={TEAL} />
    ))}
  </g>
)
const Tower = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 L0 -150 L30 0 M-22 -40 H22 M-14 -80 H14 M-24 -40 L14 -80 M24 -40 L-14 -80" fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    <circle cy="-156" r="10" fill={CORAL} />
  </g>
)

function Arcs({ x, y, rot = 0, s = 1, color = TEAL, n = 3 }: { x: number; y: number; rot?: number; s?: number; color?: string; n?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {Array.from({ length: n }, (_, k) => {
        const r = 22 + k * 20
        return (
          <motion.path
            key={k}
            d={`M${r * 0.7} ${-r * 0.7} A${r} ${r} 0 0 1 ${r * 0.7} ${r * 0.7}`}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ opacity: [0.15, 1, 0.15] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.28 }}
          />
        )
      })}
    </g>
  )
}

function Bars({ x, y, n, s = 1 }: { x: number; y: number; n: number; s?: number }) {
  const col = n >= 3 ? TEAL : n >= 1 ? CORAL : GRAY
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={k * 14} y={-(k + 1) * 10} width="10" height={(k + 1) * 10} rx="3" fill={k < n ? col : GRAY} />
      ))}
    </g>
  )
}

const Envelope = () => (
  <g>
    <rect x="-18" y="-12" width="36" height="24" rx="4" fill="#fff" stroke={INK} strokeWidth="3" />
    <path d="M-18 -10 L0 4 L18 -10" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </g>
)

const Num = ({ x, y, n, color = INK }: { x: number; y: number; n: number | string; color?: string }) => <Label x={x} y={y + 9} text={String(n)} size={28} color={color} />

function Card({ x, y, w = 76, h = 76, color = '#fff', children }: { x: number; y: number; w?: number; h?: number; color?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="16" fill={color} />
      {children}
    </g>
  )
}

function Seq({ n, kind }: { n: number; kind: 'num' | 'split' }) {
  const per = n === 5 ? 3 : Math.min(n, 4)
  const rows = Math.ceil(n / per)
  const gap = 90
  const cols = per
  const items = Array.from({ length: n }, (_, k) => ({ cx: 200 + ((k % per) - (cols - 1) / 2) * gap, cy: 250 + (Math.floor(k / per) - (rows - 1) / 2) * gap }))
  const colors = [CORAL, TEAL, SUN, LILAC, PINK, BLUE, LEAF, WATER]
  return (
    <g>
      {items.map((p, k) => (
        <motion.g key={k} initial={kind === 'split' ? { x: 200 - p.cx, y: 250 - p.cy, scale: 1.6 } : { scale: 0, opacity: 0 }} animate={{ x: 0, y: 0, scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.25 + k * 0.12 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <rect x={p.cx - 36} y={p.cy - 36} width="72" height="72" rx="16" fill={colors[k % colors.length]} />
          <Num x={p.cx} y={p.cy} n={k + 1} color="#fff" />
        </motion.g>
      ))}
    </g>
  )
}

function Dot({ x, y, kind, color }: { x: number; y: number; kind: 'c' | 't' | 'q'; color: string }) {
  if (kind === 'q') return (
    <g>
      <circle cx={x} cy={y} r="26" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="6 8" />
      <Label x={x} y={y + 12} text="?" size={34} color={CORAL} />
    </g>
  )
  return kind === 'c' ? <circle cx={x} cy={y} r="26" fill={color} /> : <path d={`M${x} ${y - 28} L${x + 28} ${y + 22} H${x - 28}Z`} fill={color} strokeLinejoin="round" stroke={color} strokeWidth="6" />
}

function InfArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'wave':
      return (
        <g>
          <Pop delay={0.1}>
            <Phone x={70} y={290} s={1.2} />
            <Phone x={330} y={290} s={1.2} />
          </Pop>
          <Arcs x={104} y={290} s={0.9} />
          <Arcs x={296} y={290} rot={180} s={0.9} />
          <motion.g initial={{ x: 130, y: 220 }} animate={{ x: [130, 270], y: 220 }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <Envelope />
          </motion.g>
        </g>
      )
    case 'devices':
      return (
        <g>
          <Glow x={200} y={250} r={160} color="#fff" />
          <Pop delay={0.1}><Tv x={110} y={130} s={1.2} /></Pop>
          <Pop delay={0.25}><Laptop x={300} y={140} s={1.2} /></Pop>
          <Pop delay={0.4}><Phone x={70} y={340} s={1.2} /></Pop>
          <Pop delay={0.55}><Tablet x={200} y={350} s={1.1} /></Pop>
          <Pop delay={0.7}><Radio x={330} y={350} s={1} /></Pop>
          <Arcs x={200} y={250} s={0.7} />
        </g>
      )
    case 'cell':
      return (
        <g>
          <Ground />
          <Tower x={200} y={300} s={1.2} />
          <Arcs x={216} y={120} rot={-30} s={0.9} />
          <Arcs x={184} y={120} rot={210} s={0.9} />
          <Pop delay={0.1}>
            <Person x={70} y={470} s={1.4} role="ayah" />
            <g transform="translate(112 410)"><Phone x={0} y={0} s={0.55} /></g>
          </Pop>
          <Pop delay={0.3}>
            <Person x={330} y={470} s={1.4} role="ibu" />
            <g transform="translate(288 410)"><Phone x={0} y={0} s={0.55} /></g>
          </Pop>
        </g>
      )
    case 'wifi':
      return (
        <g>
          <Pop delay={0.1}><Router x={200} y={430} s={1.6} /></Pop>
          <Arcs x={200} y={400} rot={-90} s={1.3} />
          <Pop delay={0.3}><Tablet x={90} y={220} s={0.9} /></Pop>
          <Pop delay={0.4}><Laptop x={310} y={220} s={0.9} /></Pop>
        </g>
      )
    case 'remote':
      return (
        <g>
          <Pop delay={0.1}><Tv x={290} y={260} s={1.5} /></Pop>
          <Pop delay={0.2}><Remote x={80} y={310} s={1.4} rot={70} /></Pop>
          <Arcs x={130} y={290} s={1} color={CORAL} />
          <Check x={290} y={140} r={26} />
        </g>
      )
    case 'bars': {
      const n = Number(c)
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <g transform="translate(200 270) scale(3)">
              <rect x="-26" y="-48" width="52" height="96" rx="10" fill={INK} />
              <rect x="-21" y="-40" width="42" height="80" rx="5" fill={SCREEN} />
              <Bars x={4} y={-28} n={n} s={0.38} />
            </g>
          </Pop>
          <Pop delay={0.5}>
            {n >= 3 && <Check x={330} y={120} r={32} />}
            {n === 1 && (
              <motion.g animate={{ rotate: 360 }} transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '330px 130px' }}>
                <path d="M330 100 A30 30 0 1 1 300 130" fill="none" stroke={CORAL} strokeWidth="8" strokeLinecap="round" />
              </motion.g>
            )}
            {n === 0 && <Cross x={330} y={120} r={32} />}
          </Pop>
        </g>
      )
    }
    case 'tower':
      return (
        <g>
          <Ground />
          <Tower x={90} y={460} s={1.6} />
          <Arcs x={106} y={230} s={0.9} rot={-20} />
          <Pop delay={0.2}>
            <Phone x={230} y={410} s={1.1} />
            <Bars x={216} y={365} n={4} s={0.55} />
          </Pop>
          <Pop delay={0.4}>
            <Phone x={350} y={290} s={0.8} />
            <Bars x={340} y={256} n={1} s={0.4} />
          </Pop>
        </g>
      )
    case 'block':
      return (
        <g>
          <Ground />
          <Tower x={70} y={460} s={1.3} />
          <Arcs x={84} y={280} s={0.8} />
          <Pop delay={0.2}>
            <g transform="translate(200 470)">
              <rect x="-18" y="-190" width="36" height="190" fill="#C86F52" />
              {[-150, -110, -70, -30].map((yy) => <path key={yy} d={`M-18 ${yy} H18`} stroke="#fff" strokeWidth="3" />)}
            </g>
          </Pop>
          <Pop delay={0.4}>
            <Phone x={320} y={400} s={1.1} />
            <Bars x={306} y={355} n={1} s={0.55} />
          </Pop>
        </g>
      )
    case 'storm':
      return (
        <g>
          <Ground />
          <Tower x={90} y={460} s={1.4} />
          <Pop delay={0.1}>
            <Cloud x={250} y={120} s={2.2} color="#9AA8C4" />
            <path d="M250 150 L230 210 H252 L238 260 L280 190 H256Z" fill={SUN} />
          </Pop>
          {[200, 240, 280, 320].map((rx, k) => (
            <motion.line key={rx} x1={rx} y1={170} x2={rx - 10} y2={200} stroke={WATER} strokeWidth="5" strokeLinecap="round" animate={{ y: [0, 80], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: k * 0.2 }} />
          ))}
          <Pop delay={0.4}>
            <Phone x={300} y={420} s={1.1} />
            <Bars x={286} y={375} n={1} s={0.55} />
          </Pop>
        </g>
      )
    case 'think':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Person x={170} y={450} s={2.4} role="girl" /></Pop>
          <Pop delay={0.5}>
            <circle cx="270" cy="270" r="9" fill="#fff" />
            <circle cx="300" cy="220" r="14" fill="#fff" />
            <ellipse cx="300" cy="120" rx="80" ry="64" fill="#fff" />
            <circle cx="300" cy="112" r="26" fill={SUN} />
            <rect x="288" y="136" width="24" height="16" rx="5" fill={INK} />
          </Pop>
        </g>
      )
    case 'steps':
      return <Seq n={Number(c) || 4} kind="num" />
    case 'decomp':
      return <Seq n={Number(c) === 1 ? 5 : 4} kind="split" />
    case 'sort':
      return c === '0' ? (
        <g>
          <Pop delay={0.1}>
            <rect x="40" y="340" width="130" height="60" rx="14" fill={TEAL} />
            <g transform="translate(70 250) rotate(-20)"><rect width="12" height="70" rx="3" fill={SUN} /><path d="M0 0 L6 -14 L12 0Z" fill={INK} /></g>
            <rect x="100" y="260" width="36" height="22" rx="5" fill={PINK} />
            <rect x="120" y="235" width="14" height="90" rx="3" fill={LILAC} transform="rotate(12 127 280)" />
          </Pop>
          <Pop delay={0.4}>
            <rect x="230" y="330" width="130" height="130" rx="22" fill={BLUE} />
            <rect x="250" y="260" width="90" height="22" rx="4" fill={CORAL} />
            <rect x="254" y="236" width="82" height="22" rx="4" fill={SUN} />
          </Pop>
          <motion.path d="M170 290 L230 360" stroke={INK} strokeOpacity="0.4" strokeWidth="0" />
        </g>
      ) : (
        <g>
          <Pop delay={0.1}>
            <g transform="translate(110 420)"><path d="M-56 -120 H56 L44 0 H-44Z" fill={LEAF} /><path d="M-64 -120 H64" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>
            <path d="M80 220 q20 -40 50 -10 q-10 30 -50 10Z" fill={LEAF} />
            <circle cx="140" cy="250" r="18" fill={CORAL} />
          </Pop>
          <Pop delay={0.4}>
            <g transform="translate(290 420)"><path d="M-56 -120 H56 L44 0 H-44Z" fill={BLUE} /><path d="M-64 -120 H64" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>
            <rect x="270" y="190" width="34" height="70" rx="12" fill={SCREEN} stroke={INK} strokeWidth="3" />
            <rect x="320" y="220" width="50" height="40" rx="4" fill="#fff" stroke={INK} strokeWidth="3" />
          </Pop>
        </g>
      )
    case 'pencil':
      return (
        <g>
          <Pop delay={0.1}>
            <g transform="translate(120 250) rotate(-25)"><rect x="-50" y="-9" width="70" height="18" rx="3" fill={SUN} /></g>
            <g transform="translate(190 300) rotate(20)"><rect x="-10" y="-9" width="60" height="18" rx="3" fill={SUN} /><path d="M50 -9 L76 0 L50 9Z" fill={SKIN} /><path d="M66 -4 L76 0 L66 4Z" fill={INK} /></g>
          </Pop>
          <Pop delay={0.5}>
            <g transform="translate(300 380)"><rect x="-34" y="-22" width="68" height="44" rx="8" fill={TEAL} /><circle cx="-10" cy="0" r="8" fill="#fff" /></g>
            <Check x={330} y={190} r={30} />
          </Pop>
        </g>
      )
    case 'pattern': {
      const k = Number(c)
      const seq: ('c' | 't')[] = k === 2 ? ['c', 't', 'c', 't', 'c'] : ['c', 'c', 'c', 'c', 'c']
      const colors = k === 0 ? [CORAL, SUN, CORAL, SUN, CORAL] : k === 1 ? ['#1B2A4E', SUN, '#FF9F3D', CORAL, LILAC] : [TEAL, CORAL, TEAL, CORAL, TEAL]
      const xs = [44, 104, 164, 224, 284]
      return (
        <g>
          {seq.map((kind, i) => (
            <Pop key={i} delay={0.1 + i * 0.12}><Dot x={xs[i]} y={250} kind={kind} color={colors[i]} /></Pop>
          ))}
          {k !== 1 && (
            <Pop delay={0.9}><Dot x={344} y={250} kind="q" color={INK} /></Pop>
          )}
        </g>
      )
    }
    case 'clap':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}><Actor x={200} y={430} s={2} armL={100} armR={100} shirt={LILAC} /></Pop>
          {[[90, 170], [310, 170]].map(([bx, by], k) => (
            <motion.g key={k} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: k * 0.4 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <rect x={Number(bx) - 52} y={Number(by) - 28} width="104" height="56" rx="28" fill="#fff" />
              <Label x={Number(bx)} y={Number(by) + 9} text="tep!" size={30} color={CORAL} />
            </motion.g>
          ))}
        </g>
      )
    case 'bag':
      return (
        <g>
          <Pop delay={0.1}>
            <rect x="90" y="190" width="150" height="190" rx="36" fill={BLUE} />
            <rect x="116" y="270" width="98" height="60" rx="14" fill="#2E5F8E" />
            <path d="M120 190 q45 -50 90 0" fill="none" stroke={INK} strokeWidth="9" />
            <rect x="110" y="120" width="60" height="64" rx="5" fill={CORAL} />
            <rect x="170" y="130" width="60" height="54" rx="5" fill={SUN} />
          </Pop>
          <Pop delay={0.5}>
            <Ball x={320} y={300} r={36} color={LILAC} />
            <Cross x={320} y={300} r={44} />
          </Pop>
        </g>
      )
    case 'house':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <path d="M80 250 L200 140 L320 250Z" fill={CORAL} />
            <rect x="100" y="250" width="200" height="170" fill="#FFE2B0" />
            <rect x="175" y="320" width="50" height="100" rx="6" fill={WOOD} />
            <rect x="120" y="280" width="46" height="46" rx="4" fill={SCREEN} />
            <rect x="236" y="280" width="46" height="46" rx="4" fill={SCREEN} />
          </Pop>
          <Pop delay={0.6}><Check x={340} y={170} r={30} /></Pop>
        </g>
      )
    case 'shoe':
      return (
        <g>
          {[0, 1, 2].map((k) => (
            <Pop key={k} delay={0.1 + k * 0.25}>
              <Card x={70 + k * 130} y={250} w={104} h={104} />
              <Num x={70 + k * 130} y={180} n={k + 1} color={CORAL} />
            </Pop>
          ))}
          <Pop delay={0.1}><path d="M60 214 h22 v34 q0 16 -16 20 h-18 q-10 0 -6 -12Z" fill={SUN} transform="translate(0 0)" /></Pop>
          <Pop delay={0.35}><path d="M170 272 v-44 q0 -10 10 -10 h16 q8 22 30 24 q16 3 16 18 v12Z" fill={INK} /></Pop>
          <Pop delay={0.6}><path d="M300 250 q-24 -30 -4 -40 q24 6 4 40 q24 -34 44 -22 q10 24 -44 22Z" fill={CORAL} /></Pop>
        </g>
      )
    case 'brush':
      return (
        <g>
          <Glow x={200} y={250} r={140} color="#fff" />
          <g transform="translate(-40 -10) scale(1.25)">
          <Pop delay={0.1}>
            <rect x="60" y="170" width="150" height="22" rx="11" fill={TEAL} />
            <rect x="170" y="148" width="60" height="22" rx="4" fill="#fff" stroke={INK} strokeWidth="3" />
          </Pop>
          <Pop delay={0.4}>
            <rect x="240" y="150" width="90" height="40" rx="10" fill={CORAL} />
            <rect x="326" y="160" width="20" height="20" rx="4" fill={INK} />
          </Pop>
          </g>
          <Pop delay={0.7}><g transform="translate(80 170) scale(0.6)"><Tooth /></g></Pop>
        </g>
      )
    default:
      return <rect width="1" height="1" fill={LEAF} />
  }
}

export function MiscArt({ a, b, c }: { a: string; b: string; c: string }) {
  return a === 'pjok' ? <PjokArt b={b} c={c} /> : <InfArt b={b} c={c} />
}
