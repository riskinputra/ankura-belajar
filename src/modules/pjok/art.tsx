import { shadeOf, lightOf, SOFT } from '../../shared/design/soft'

import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Actor, ActorSide, SoccerBall, sideHand, sideFoot, type SidePose, CORAL, Check, Glow, Ground, Heart, INK, LEAF, Label, Pop, SUN, TEAL, Ball } from '../../shared/art-kit'

import { BLUE, LILAC, PINK, WOOD } from '../../shared/design/tokens'
import type { ArtEntry, ArtProps } from '../../shared/core'



/** Bola sepak dari karakter referensi; (x, y) = titik tengah bola. */
const Soccer = ({ x, y, r = 20 }: { x: number; y: number; r?: number }) => <SoccerBall x={x} y={y + r * 1.08} s={(r * 2.25) / 100} />

const Path = ({ d, delay = 0 }: { d: string; delay?: number }) => (
  <motion.path d={d} fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay }} />
)

const Bat = ({ x, y, rot }: { x: number; y: number; rot: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-6" y="-70" width="12" height="80" rx="6" fill={shadeOf(LILAC)} />
    <rect x="-6" y="-70" width="8" height="80" rx="4" fill={LILAC} />
    <rect x="-9" y="-72" width="18" height="40" rx="9" fill={shadeOf(LILAC)} />
    <rect x="-9" y="-72" width="12" height="40" rx="6" fill={LILAC} />
  </g>
)

/* ---------------------------------------------------------------- PJOK */

/* Pose tampak samping (menghadap kanan). */
const THROW: SidePose = { bend: 8, hipN: 30, kneeN: 10, hipF: -24, kneeF: 6, shN: 92, elN: 6, shF: -30, elF: 20 }
const THROW_LOW: SidePose = { bend: 34, hipN: 40, kneeN: 50, hipF: -20, kneeF: 20, shN: 40, elN: 0, shF: -20, elF: 20 }
const CATCH_SIDE: SidePose = { hipN: 10, hipF: -10, shN: 80, elN: 40, shF: 74, elF: 44 }
const SWING: SidePose = { bend: 6, hipN: 22, kneeN: 14, hipF: -22, kneeF: 6, shN: 80, elN: 0, shF: 74, elF: 6 }
const KICK: SidePose = { bend: -10, hipN: 62, kneeN: 12, hipF: -4, kneeF: 8, shN: -40, elN: 30, shF: 60, elF: 30 }
const RUN1: SidePose = { bend: 10, hipN: 55, kneeN: 95, hipF: -12, kneeF: 14, shN: -40, elN: 85, shF: 60, elF: 75 }
const RUN2: SidePose = { bend: 10, hipN: -12, kneeN: 14, hipF: 55, kneeF: 95, shN: 60, elN: 75, shF: -40, elF: 85 }
const SHOOT: SidePose = { bend: 8, hipN: 8, kneeN: 14, hipF: -4, kneeF: 12, shN: 66, elN: 24, shF: 58, elF: 30 }

/** Dua pose bergantian (seperti buku bergerak). */
function Flip({ a, b, dur = 0.7 }: { a: ReactNode; b: ReactNode; dur?: number }) {
  const step = { duration: dur, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: 'linear' as const }
  return (
    <>
      <motion.g animate={{ opacity: [1, 1, 0, 0] }} transition={step}>{a}</motion.g>
      <motion.g animate={{ opacity: [0, 0, 1, 1] }} transition={step}>{b}</motion.g>
    </>
  )
}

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
      const pose = c === 'ground' ? THROW_LOW : THROW
      const hand = sideHand({ x: 96, y: 420, s: 1.36, ...pose })
      const catcher = sideHand({ x: 318, y: 420, s: 1.2, flip: true, ...CATCH_SIDE })
      const [tx, ty] = c === 'ground' ? [300, 470] : catcher
      const path = c === 'lob' ? `M${hand[0]} ${hand[1]} Q210 40 ${tx} ${ty}` : `M${hand[0]} ${hand[1]} L${tx} ${ty}`
      return (
        <g>
          <Pop delay={0.1}>
            <ActorSide x={96} y={420} s={1.36} shirt={CORAL} {...pose} />
            <ActorSide x={318} y={420} s={1.2} flip who="girl" shirt={TEAL} {...CATCH_SIDE} />
          </Pop>
          <Path d={path} delay={0.3} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Ball x={hand[0] + 6} y={c === 'ground' ? 466 : hand[1] - 4} r={14} shadow={c === 'ground'} />
          </motion.g>
        </g>
      )
    }
    case 'catch':
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={200} y={424} s={1.56} armL={150} armR={150} shirt={TEAL} />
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
            <ActorSide x={130} y={420} s={1.4} shirt={CORAL} {...SWING} hold={<Bat x={0} y={2} rot={145} />} />
          </Pop>
          <Ball x={270} y={250} r={15} color={SUN} />
          <Path d="M286 240 Q340 160 380 100" delay={0.5} />
        </g>
      )
    case 'kick': {
      const toe = sideFoot({ x: 120, y: 420, s: 1.4, ...KICK })
      return (
        <g>
          <Pop delay={0.1}>
            <ActorSide x={120} y={420} s={1.4} shirt={BLUE} {...KICK} />
          </Pop>
          <Soccer x={toe[0] + 24} y={toe[1] - 22} r={24} />
          <Path d={`M${toe[0] + 50} ${toe[1] - 30} Q340 360 360 330`} delay={0.4} />
          <g transform="translate(352 470)">
            <rect x="0" y="-60" width="44" height="90" fill="none" stroke={SOFT.white.deep} strokeWidth="6" />
          </g>
        </g>
      )
    }
    case 'dribble': {
      return (
        <g>
          <Pop delay={0.1}>
            <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 0.35, repeat: Infinity }}>
              <Flip a={<ActorSide x={130} y={420} s={1.4} shirt={TEAL} who="girl" shadow={false} {...RUN1} />} b={<ActorSide x={130} y={420} s={1.4} shirt={TEAL} who="girl" shadow={false} {...RUN2} />} />
            </motion.g>
            <ellipse cx="134" cy="478" rx="50" ry="7" fill={SOFT.floor} opacity="0.55" />
          </Pop>
          <motion.g animate={{ x: [0, 10, 0], rotate: [0, 40, 0] }} transition={{ duration: 0.7, repeat: Infinity }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Soccer x={232} y={456} r={22} />
          </motion.g>
          <Path d="M260 484 H370" delay={0.3} />
        </g>
      )
    }
    case 'warm':
      return (
        <g>
          <Sunny />
          <Pop delay={0.1}>
            <Actor x={200} y={416} s={1.72} armL={165} armR={165} shirt={PINK} />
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
            <Actor x={110} y={428} s={1.48} shirt={CORAL} armL={160} armR={20} />
            <Actor x={290} y={428} s={1.48} shirt={TEAL} armL={30} armR={120} />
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
            <Actor x={110} y={433} s={1.39} shirt={CORAL} armL={50} armR={50} />
            <Actor x={290} y={433} s={1.39} shirt={TEAL} armL={50} armR={50} />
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
              <path d="M0 0 L-16 -50 H16Z" fill="#fff" stroke="#D8DDF2" strokeWidth="3" strokeLinejoin="round" />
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
            <ActorSide x={100} y={425} s={1.3} shirt={CORAL} {...SWING} hold={<Bat x={0} y={2} rot={145} />} />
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
    case 'basket': {
      const hand = sideHand({ x: 100, y: 425, s: 1.3, ...SHOOT })
      return (
        <g>
          <Pop delay={0.1}>
            <ActorSide x={100} y={425} s={1.3} shirt={TEAL} who="girl" {...SHOOT} />
          </Pop>
          <Pop delay={0.3}>
            <g transform="translate(310 430)">
              <path d="M-48 -70 H48 L36 0 H-36Z" fill={shadeOf(WOOD)} />
              <path d="M-48 -70 H24 L16 0 H-36Z" fill={WOOD} />
              <rect x="-52" y="-76" width="104" height="10" rx="5" fill={lightOf(WOOD)} />
            </g>
          </Pop>
          <Path d={`M${hand[0] + 10} ${hand[1] - 16} Q220 40 310 330`} delay={0.3} />
          <Ball x={hand[0] + 8} y={hand[1] - 8} r={14} color={SUN} />
        </g>
      )
    }
    case 'bad': {
      const shuttle = (
        <g transform="translate(200 120) rotate(180)">
          <circle r="9" fill="#fff" stroke="#D8DDF2" strokeWidth="2" />
          <path d="M-9 0 L-18 32 H18 L9 0Z" fill="#fff" stroke="#D8DDF2" strokeWidth="2" />
        </g>
      )
      return (
        <g>
          <Pop delay={0.1}>
            <Actor x={90} y={430} s={1.5} shirt={CORAL} armR={140} armL={20} holdR={<g transform="rotate(-8)"><rect x="-3.5" y="-4" width="7" height="44" rx="3.5" fill="#5A4E8C" /><ellipse cy="72" rx="22" ry="30" fill="#fff" fillOpacity="0.35" stroke="#5A4E8C" strokeWidth="5" /><path d="M-14 62 H14 M-12 82 H12 M0 46 V100" stroke="#5A4E8C" strokeOpacity="0.35" strokeWidth="2" /></g>} />
            <Actor x={310} y={430} s={1.5} shirt={TEAL} armL={140} armR={20} holdL={<g transform="rotate(-8)"><rect x="-3.5" y="-4" width="7" height="44" rx="3.5" fill="#5A4E8C" /><ellipse cy="72" rx="22" ry="30" fill="#fff" fillOpacity="0.35" stroke="#5A4E8C" strokeWidth="5" /><path d="M-14 62 H14 M-12 82 H12 M0 46 V100" stroke="#5A4E8C" strokeOpacity="0.35" strokeWidth="2" /></g>} />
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



export const pjokArt: ArtEntry[] = [{ prefixes: ['pjok'], Component: ({ b, c }: ArtProps) => <PjokArt b={b ?? ''} c={c ?? ''} /> }]
