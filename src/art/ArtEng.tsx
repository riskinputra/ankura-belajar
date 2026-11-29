import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Bubble, Check, CORAL, Glow, Ground, Heart, INK, Label, LEAF, Person, Pop, SKIN, SUN, TEAL, WATER, type Role } from './artkit'

const BLUE = '#3F7FB8'
const PINK = '#F59FB0'
const LILAC = '#8FA9E6'
const ORANGE = '#FF9F3D'

/* ------------------------------------------------------------------ mainan */

function Toy({ name, x, y, s = 1 }: { name: string; x: number; y: number; s?: number }) {
  let body: ReactNode = null
  switch (name) {
    case 'ball':
      body = (
        <g>
          <circle r="50" fill={CORAL} />
          <path d="M0 -50 Q-34 0 0 50 M0 -50 Q34 0 0 50 M-50 0 H50" fill="none" stroke="#fff" strokeWidth="6" />
          <path d="M-36 -34 Q-24 -46 -8 -48" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </g>
      )
      break
    case 'doll':
      body = (
        <g>
          <path d="M-34 70 L0 0 L34 70Z" fill={PINK} />
          <circle cy="-22" r="26" fill={SKIN} />
          <path d="M-28 -22 C-30 -62 30 -62 28 -22 C20 -40 -20 -40 -28 -22Z" fill="#7A4A2B" />
          <circle cx="-9" cy="-20" r="3" fill={INK} />
          <circle cx="9" cy="-20" r="3" fill={INK} />
          <path d="M-8 -9 Q0 -3 8 -9" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )
      break
    case 'toy car':
      body = (
        <g>
          <path d="M-70 10 L-60 -20 Q-50 -40 -30 -40 H20 Q40 -40 52 -20 L70 -8 V20 H-70Z" fill={CORAL} />
          <path d="M-40 -20 H-4 V-34 H-26 Q-36 -34 -40 -20Z M8 -20 H38 Q30 -34 16 -34 H8Z" fill="#CDEAF4" />
          <circle cx="-38" cy="22" r="18" fill={INK} />
          <circle cx="38" cy="22" r="18" fill={INK} />
          <circle cx="-38" cy="22" r="7" fill="#fff" />
          <circle cx="38" cy="22" r="7" fill="#fff" />
        </g>
      )
      break
    case 'bike':
      body = (
        <g fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-48" cy="20" r="34" />
          <circle cx="48" cy="20" r="34" />
          <path d="M-48 20 L-10 -20 H30 L48 20 M-10 -20 L0 20 H-48 M30 -20 L22 -42 H40 M-14 -32 H4" stroke={CORAL} />
        </g>
      )
      break
    case 'balloon':
      body = (
        <g>
          <path d="M0 80 q-10 -20 0 -40" fill="none" stroke={INK} strokeWidth="3" />
          <ellipse cy="-10" rx="40" ry="50" fill={LILAC} />
          <path d="M-8 40 L8 40 L0 32Z" fill={LILAC} />
          <ellipse cx="-14" cy="-26" rx="8" ry="14" fill="#fff" opacity="0.5" />
        </g>
      )
      break
    case 'marble':
      body = (
        <g>
          {[[-30, 10, '#5B9BD5'], [26, 0, ORANGE], [0, -30, TEAL]].map(([mx, my, c], i) => (
            <g key={i}>
              <circle cx={Number(mx)} cy={Number(my)} r="26" fill={String(c)} />
              <path d={`M${Number(mx) - 14} ${Number(my) - 6} q10 -14 24 -10`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
      break
    case 'kite':
      body = (
        <g>
          <path d="M0 -70 L44 -10 L0 40 L-44 -10Z" fill={SUN} />
          <path d="M0 -70 V40 M-44 -10 H44" stroke={CORAL} strokeWidth="5" />
          <path d="M0 40 q-20 20 0 36 q20 16 0 34" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="-6" cy="58" r="6" fill={CORAL} />
          <circle cx="8" cy="86" r="6" fill={TEAL} />
        </g>
      )
      break
    case 'yoyo':
      body = (
        <g>
          <path d="M0 -80 V-20" stroke={INK} strokeWidth="4" />
          <circle cy="20" r="42" fill={CORAL} />
          <circle cy="20" r="26" fill="#fff" />
          <circle cy="20" r="10" fill={CORAL} />
        </g>
      )
      break
    case 'robot':
      body = (
        <g>
          <path d="M0 -70 V-52" stroke={INK} strokeWidth="5" />
          <circle cy="-74" r="8" fill={CORAL} />
          <rect x="-34" y="-52" width="68" height="52" rx="12" fill={LILAC} />
          <circle cx="-14" cy="-28" r="8" fill="#fff" />
          <circle cx="14" cy="-28" r="8" fill="#fff" />
          <circle cx="-14" cy="-28" r="3.5" fill={INK} />
          <circle cx="14" cy="-28" r="3.5" fill={INK} />
          <rect x="-44" y="6" width="88" height="64" rx="12" fill={BLUE} />
          <rect x="-58" y="12" width="14" height="46" rx="7" fill={LILAC} />
          <rect x="44" y="12" width="14" height="46" rx="7" fill={LILAC} />
          <circle cy="38" r="9" fill={SUN} />
        </g>
      )
      break
    case 'blocks':
      body = (
        <g>
          {[[-44, 30, CORAL], [16, 30, SUN], [-14, -26, TEAL]].map(([bx, by, c], i) => (
            <rect key={i} x={Number(bx)} y={Number(by)} width="58" height="58" rx="8" fill={String(c)} />
          ))}
        </g>
      )
      break
    case 'teddy bear':
      body = (
        <g fill="#B9794B">
          <circle cx="-34" cy="-46" r="14" />
          <circle cx="34" cy="-46" r="14" />
          <ellipse cy="40" rx="42" ry="46" />
          <circle cy="-22" r="38" />
          <circle cx="-48" cy="40" r="16" />
          <circle cx="48" cy="40" r="16" />
          <ellipse cy="-10" rx="18" ry="14" fill="#F2D49B" />
          <circle cx="-13" cy="-28" r="4" fill={INK} />
          <circle cx="13" cy="-28" r="4" fill={INK} />
          <circle cy="-14" r="5" fill={INK} />
        </g>
      )
      break
    case 'jump rope':
      body = (
        <g>
          <rect x="-72" y="-10" width="16" height="60" rx="8" fill={CORAL} />
          <rect x="56" y="-10" width="16" height="60" rx="8" fill={CORAL} />
          <path d="M-64 -10 C-64 -80 64 -80 64 -10" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        </g>
      )
      break
    default:
      body = null
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{body}</g>
}

function Cat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="10" rx="34" ry="28" fill={ORANGE} />
      <circle cy="-26" r="26" fill={ORANGE} />
      <path d="M-22 -44 L-18 -64 L-4 -48Z M22 -44 L18 -64 L4 -48Z" fill={ORANGE} />
      <circle cx="-9" cy="-28" r="3" fill={INK} />
      <circle cx="9" cy="-28" r="3" fill={INK} />
      <path d="M-4 -18 L0 -14 L4 -18Z" fill={PINK} />
      <path d="M30 20 q30 -10 20 -40" fill="none" stroke={ORANGE} strokeWidth="9" strokeLinecap="round" />
    </g>
  )
}

function Stage({ children, bg = true }: { children: ReactNode; bg?: boolean }) {
  return (
    <g>
      {bg && <Ground />}
      {children}
    </g>
  )
}

/* ------------------------------------------------------------------ keluarga */

const FAM: Record<string, Role[]> = {
  grandfather: ['kakek'],
  grandmother: ['nenek'],
  father: ['ayah'],
  mother: ['ibu'],
  parents: ['ayah', 'ibu'],
  brother: ['kakak'],
  sister: ['girl'],
  uncle: ['paman'],
  aunt: ['bibi'],
  baby: ['bayi'],
}

function Family({ c }: { c: string }) {
  const roles = FAM[c] ?? ['adik']
  const big = roles.length === 1
  return (
    <Stage>
      <Glow x={200} y={250} r={150} color="#fff" />
      {roles.map((r, i) => (
        <Pop key={r} delay={0.1 + i * 0.2}>
          <Person x={big ? 200 : 130 + i * 140} y={440} s={big ? (r === 'bayi' ? 3.6 : 2.5) : 1.9} role={r} />
        </Pop>
      ))}
      <Pop delay={0.6}>
        <Heart x={200} y={70} s={1.6} />
      </Pop>
    </Stage>
  )
}

/* ------------------------------------------------------------------ sifat */

function Adjective({ c }: { c: string }) {
  switch (c) {
    case 'kind':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="ibu" />
          </Pop>
          <Pop delay={0.5}>
            <Heart x={310} y={130} s={2} />
            <Heart x={110} y={170} s={1.3} color={PINK} />
          </Pop>
        </Stage>
      )
    case 'funny':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.6} role="kakak" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={290} y={110} w={150} h={64}>
              <text x="290" y="120" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="30" fill={CORAL}>
                haha!
              </text>
            </Bubble>
          </Pop>
        </Stage>
      )
    case 'old':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={190} y={440} s={2.5} role="kakek" />
            <path d="M300 300 V440" stroke="#8A5A34" strokeWidth="12" strokeLinecap="round" />
            <path d="M300 300 q0 -26 -24 -26" fill="none" stroke="#8A5A34" strokeWidth="12" strokeLinecap="round" />
          </Pop>
        </Stage>
      )
    case 'young':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={170} y={440} s={2.4} role="girl" />
          </Pop>
          <Pop delay={0.5}>
            <Toy name="balloon" x={310} y={170} s={1.2} />
          </Pop>
        </Stage>
      )
    case 'tall':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={170} y={440} s={2.4} role="ayah" />
          </Pop>
          <Pop delay={0.5}>
            <g stroke={INK} strokeWidth="5" strokeLinecap="round">
              <line x1="330" y1="440" x2="330" y2="90" />
              {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                <line key={k} x1="330" y1={440 - k * 58} x2={k % 2 ? 350 : 360} y2={440 - k * 58} />
              ))}
              <path d="M330 90 l-14 20 M330 90 l14 20" fill="none" stroke={CORAL} />
            </g>
          </Pop>
        </Stage>
      )
    case 'cute':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={3.6} role="bayi" />
          </Pop>
          {[[80, 190], [320, 170], [110, 320], [300, 300]].map(([sx, sy], k) => (
            <motion.path key={k} d={`M${sx} ${Number(sy) - 18} l5 13 l13 5 l-13 5 l-5 13 l-5 -13 l-13 -5 l13 -5Z`} fill={SUN} animate={{ scale: [0.6, 1.2, 0.6] }} transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.4 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          ))}
        </Stage>
      )
    case 'smart':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="girl" />
          </Pop>
          <Pop delay={0.5}>
            <g transform="translate(200 90)">
              <Glow x={0} y={0} r={60} />
              <circle r="30" fill={SUN} />
              <rect x="-12" y="26" width="24" height="16" rx="5" fill={INK} />
            </g>
          </Pop>
        </Stage>
      )
    case 'diligent':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={170} y={440} s={2.4} role="kakak" />
          </Pop>
          <Pop delay={0.5}>
            {[0, 1, 2].map((k) => (
              <rect key={k} x={290 - k * 6} y={400 - k * 34} width="80" height="30" rx="6" fill={[CORAL, TEAL, SUN][k]} />
            ))}
            <Check x={330} y={250} r={30} />
          </Pop>
        </Stage>
      )
    default:
      return null
  }
}

/* ------------------------------------------------------------------ to be */

function Be({ c }: { c: string }) {
  const tag = (x: number, text: string) => <Label x={x} y={56} text={text} size={34} />
  switch (c) {
    case 'i':
    case 'am':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="adik" />
            {tag(200, 'I')}
          </Pop>
        </Stage>
      )
    case 'he':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="kakak" />
            {tag(200, 'He')}
          </Pop>
        </Stage>
      )
    case 'she':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="girl" />
            {tag(200, 'She')}
          </Pop>
        </Stage>
      )
    case 'it':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Cat x={200} y={400} s={3} />
            {tag(200, 'It')}
          </Pop>
        </Stage>
      )
    case 'is':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={90} y={430} s={1.5} role="kakak" />
            <Person x={200} y={430} s={1.5} role="girl" />
            <Cat x={310} y={405} s={1.6} />
            {tag(90, 'He')}
            {tag(200, 'She')}
            {tag(310, 'It')}
          </Pop>
        </Stage>
      )
    case 'you':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.4} role="ayah" />
            {tag(200, 'You')}
          </Pop>
        </Stage>
      )
    case 'we':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={130} y={440} s={1.9} role="adik" />
            <Person x={260} y={440} s={1.9} role="girl" />
            {tag(200, 'We')}
          </Pop>
        </Stage>
      )
    case 'they':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={90} y={400} s={1.3} role="ayah" />
            <Person x={200} y={400} s={1.3} role="ibu" />
            <Person x={310} y={400} s={1.3} role="kakak" />
            {tag(200, 'They')}
          </Pop>
        </Stage>
      )
    case 'are':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={90} y={430} s={1.4} role="ayah" />
            <Person x={200} y={430} s={1.4} role="adik" />
            <Person x={310} y={430} s={1.4} role="ibu" />
            {tag(90, 'You')}
            {tag(200, 'We')}
            {tag(310, 'They')}
          </Pop>
        </Stage>
      )
    default:
      return null
  }
}

/* --------------------------------------------------------- milik (possessive) */

const POSS: Record<string, { who: Role[]; toy: string }> = {
  my: { who: ['adik'], toy: 'ball' },
  your: { who: ['girl'], toy: 'kite' },
  his: { who: ['kakak'], toy: 'toy car' },
  her: { who: ['girl'], toy: 'doll' },
  our: { who: ['adik', 'girl'], toy: 'blocks' },
  their: { who: ['ayah', 'ibu', 'kakak'], toy: 'bike' },
}

function Poss({ c }: { c: string }) {
  if (c === 'its') {
    return (
      <Stage>
        <Pop delay={0.1}>
          <Cat x={130} y={400} s={2.3} />
        </Pop>
        <Pop delay={0.4}>
          <Toy name="ball" x={310} y={400} s={1.2} />
        </Pop>
      </Stage>
    )
  }
  const p = POSS[c] ?? POSS.my
  const n = p.who.length
  return (
    <Stage>
      {p.who.map((r, i) => (
        <Pop key={r + i} delay={0.1 + i * 0.12}>
          <Person x={n === 1 ? 120 : 60 + i * (n === 2 ? 80 : 62)} y={440} s={n === 1 ? 2.2 : n === 2 ? 1.6 : 1.35} role={r} />
        </Pop>
      ))}
      <Pop delay={0.5}>
        <Toy name={p.toy} x={n === 1 ? 300 : 300} y={n === 1 ? 380 : 360} s={n === 1 ? 1.3 : 1.2} />
      </Pop>
    </Stage>
  )
}

/* ------------------------------------------------------------------ bermain */

function Play({ c }: { c: string }) {
  switch (c) {
    case 'play':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={90} y={440} s={1.8} role="adik" />
            <Person x={310} y={440} s={1.8} role="girl" />
          </Pop>
          <motion.g animate={{ y: [0, -40, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
            <Toy name="ball" x={200} y={300} s={0.9} />
          </motion.g>
        </Stage>
      )
    case 'share':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={90} y={440} s={1.8} role="kakak" />
            <Person x={310} y={440} s={1.8} role="girl" />
          </Pop>
          <Pop delay={0.5}>
            <Toy name="blocks" x={200} y={380} s={1.1} />
            <Heart x={200} y={250} s={1.6} />
          </Pop>
        </Stage>
      )
    case 'tidy':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={110} y={440} s={2.1} role="adik" />
          </Pop>
          <Pop delay={0.4}>
            <rect x="230" y="340" width="130" height="90" rx="12" fill="#C98F58" />
            <Toy name="blocks" x={295} y={330} s={0.7} />
            <Check x={330} y={250} r={30} />
          </Pop>
        </Stage>
      )
    case 'fun':
      return (
        <Stage bg={false}>
          <rect x="-80" y="-80" width="560" height="660" fill="#FFE9C2" />
          <Glow x={200} y={230} r={150} />
          <circle cx="200" cy="230" r="80" fill={SUN} />
          <circle cx="172" cy="214" r="9" fill={INK} />
          <circle cx="228" cy="214" r="9" fill={INK} />
          <path d="M156 252 Q200 310 244 252Z" fill={INK} />
          {[[70, 120, CORAL], [330, 110, TEAL], [90, 380, LILAC], [320, 390, PINK], [200, 440, ORANGE]].map(([cx, cy, col], k) => (
            <motion.circle key={k} cx={Number(cx)} cy={Number(cy)} r="14" fill={String(col)} animate={{ y: [0, -14, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.2 }} />
          ))}
        </Stage>
      )
    case 'together':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={80} y={440} s={1.55} role="kakak" />
            <Person x={200} y={440} s={1.55} role="girl" />
            <Person x={320} y={440} s={1.55} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Heart x={200} y={110} s={2} />
          </Pop>
        </Stage>
      )
    default:
      return null
  }
}

/* ------------------------------------------------------------ kosakata lain */

function Vocab({ c }: { c: string }) {
  switch (c) {
    case 'family':
      return (
        <Stage>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <Person x={60} y={440} s={1.45} role="ayah" />
            <Person x={150} y={440} s={1.45} role="ibu" />
            <Person x={240} y={440} s={1.45} role="kakak" />
            <Person x={320} y={440} s={1.45} role="adik" />
          </Pop>
          <Pop delay={0.6}>
            <Heart x={200} y={90} s={1.8} />
          </Pop>
        </Stage>
      )
    case 'love':
      return (
        <Stage bg={false}>
          <rect x="-80" y="-80" width="560" height="660" fill="#FFE9E4" />
          <Glow x={200} y={250} r={160} color={PINK} />
          <motion.g animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.2, repeat: Infinity }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Heart x={200} y={250} s={6} />
          </motion.g>
        </Stage>
      )
    case 'happy':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={200} y={440} s={2.5} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            {[[80, 140], [320, 120], [330, 280], [70, 300]].map(([sx, sy], k) => (
              <circle key={k} cx={Number(sx)} cy={Number(sy)} r="14" fill={[SUN, CORAL, TEAL, LILAC][k]} />
            ))}
          </Pop>
        </Stage>
      )
    case 'helpful':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={110} y={440} s={2} role="kakak" />
            <Person x={300} y={440} s={2} role="ibu" />
          </Pop>
          <Pop delay={0.5}>
            <rect x="170" y="330" width="80" height="60" rx="10" fill="#C98F58" />
            <Heart x={210} y={260} s={1.6} />
          </Pop>
        </Stage>
      )
    case 'polite':
      return (
        <Stage>
          <Pop delay={0.1}>
            <Person x={130} y={440} s={2.3} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={250} y={130} w={240} h={70}>
              <text x="250" y="141" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="30" fill={INK}>
                Thank you!
              </text>
            </Bubble>
          </Pop>
        </Stage>
      )
    default:
      return null
  }
}

/* ------------------------------------------------------------------ lain-lain */

export function Tooth({ many = false }: { many?: boolean }) {
  const d = 'M0 -50 C-26 -70 -56 -50 -50 -14 C-46 12 -34 26 -30 56 C-27 80 -12 78 -8 52 C-5 36 5 36 8 52 C12 78 27 80 30 56 C34 26 46 12 50 -14 C56 -50 26 -70 0 -50Z'
  const spots: [number, number, number][] = many ? [[-70, -70, 0.6], [70, -70, 0.6], [-70, 70, 0.6], [70, 70, 0.6]] : []
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      <g transform="translate(200 250) scale(2.2)">
        <path d={d} fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </g>
      {spots.map(([dx, dy, sc], k) => (
        <Pop key={k} delay={0.3 + k * 0.15}>
          <g transform={`translate(${200 + dx * 1.6} ${250 + dy * 1.4}) scale(${sc})`}>
            <path d={d} fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </g>
        </Pop>
      ))}
    </g>
  )
}

function HaveHas() {
  return (
    <Stage>
      <Pop delay={0.1}>
        <Person x={110} y={440} s={2.1} role="adik" />
        <Person x={290} y={440} s={2.1} role="girl" />
      </Pop>
      <Pop delay={0.5}>
        <Label x={110} y={150} text="have" size={44} color={TEAL} />
        <Label x={290} y={150} text="has" size={44} color={CORAL} />
      </Pop>
    </Stage>
  )
}

export function EngArt({ b, c }: { b: string; c: string }) {
  switch (b) {
    case 'toy':
      return (
        <Stage>
          <Glow x={200} y={270} r={150} color="#fff" />
          <Pop delay={0.1}>
            <Toy name={c} x={200} y={290} s={2.3} />
          </Pop>
        </Stage>
      )
    case 'fam':
      return <Family c={c} />
    case 'adj':
      return <Adjective c={c} />
    case 'be':
      return <Be c={c} />
    case 'poss':
      return <Poss c={c} />
    case 'play':
      return <Play c={c} />
    case 'vocab':
      return <Vocab c={c} />
    case 'tooth':
      return <Tooth many={c === 'many'} />
    case 'havehas':
      return <HaveHas />
    case 'water':
      return <rect x="0" y="0" width="1" height="1" fill={WATER} />
    default:
      return <rect width="1" height="1" fill={LEAF} />
  }
}
