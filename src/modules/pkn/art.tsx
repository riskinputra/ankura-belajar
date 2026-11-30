import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Bubble, CORAL, Check, Clock, Cloud, Cross, Glow, Ground, Heart, House, INK, LEAF, Label, Person, Pop, SUN, Shoe, TEAL, WATER, type Pt, Sun } from '../../shared/art-kit'

import type { ArtEntry, ArtProps } from '../../shared/core'

function PknArt({ b, c }: { b: string; c?: string }) {
  const sky = (col: string) => <rect x="-80" y="-80" width="560" height="660" fill={col} />
  switch (b) {
    case 'house':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <House x={200} y={400} s={1.5} />
          </Pop>
          <Pop delay={0.5}>
            <Heart x={200} y={90} s={2.2} />
          </Pop>
        </g>
      )
    case 'time': {
      const i = Number(c ?? 0)
      const bg = ['#FFE9C2', '#CDEAF4', '#2B3A6B'][i]
      return (
        <g>
          {sky(bg)}
          {i === 0 && (
            <>
              <Sun x={110} y={330} r={42} />
              <Cloud x={290} y={120} s={0.9} />
            </>
          )}
          {i === 1 && (
            <>
              <Sun x={300} y={110} r={36} />
              <Cloud x={110} y={170} s={1} />
            </>
          )}
          {i === 2 && (
            <>
              <path d="M300 60 A46 46 0 1 0 340 128 A38 38 0 1 1 300 60Z" fill="#F4F0E6" />
              {[[90, 90], [150, 170], [230, 80], [340, 220], [70, 250]].map(([sx, sy], k) => (
                <motion.circle key={k} cx={sx} cy={sy} r="5" fill="#fff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: k * 0.3 }} />
              ))}
            </>
          )}
          <path d="M-80 420 Q100 390 200 410 T480 400 V600 H-80Z" fill={i === 2 ? '#2F5D4A' : LEAF} />
          <House x={200} y={440} s={1.25} />
        </g>
      )
    }
    case 'eat':
      return (
        <g>
          <rect x="-80" y="330" width="560" height="270" fill="#C98F58" />
          <Pop delay={0.1}>
            <circle cx="200" cy="300" r="120" fill="#fff" />
            <circle cx="200" cy="300" r="82" fill="#F3EEE2" />
            <circle cx="170" cy="290" r="26" fill={LEAF} />
            <circle cx="224" cy="300" r="30" fill="#FF9F3D" />
            <circle cx="198" cy="332" r="20" fill="#F8E7A4" />
          </Pop>
          <Pop delay={0.35}>
            <rect x="46" y="230" width="12" height="130" rx="6" fill="#B7B1A5" />
            <rect x="342" y="230" width="12" height="130" rx="6" fill="#B7B1A5" />
          </Pop>
          <Pop delay={0.6}>
            {[[110, 110], [170, 70], [240, 100], [300, 60]].map(([bx, by], k) => (
              <circle key={k} cx={bx} cy={by} r={18 + (k % 2) * 8} fill="#fff" stroke={WATER} strokeWidth="5" />
            ))}
          </Pop>
        </g>
      )
    case 'play':
      return (
        <g>
          <rect x="-80" y="400" width="560" height="200" fill="#F2D49B" />
          {[[130, 360, CORAL], [200, 360, SUN], [270, 360, TEAL], [165, 290, TEAL], [235, 290, CORAL], [200, 220, SUN]].map(([bx, by, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.1}>
              <rect x={Number(bx) - 33} y={Number(by) - 33} width="66" height="66" rx="10" fill={String(col)} />
            </Pop>
          ))}
          <Pop delay={0.9}>
            <circle cx="340" cy="372" r="30" fill="#8FA9E6" />
            <path d="M312 366 q28 -22 56 0" fill="none" stroke="#fff" strokeWidth="6" />
          </Pop>
        </g>
      )
    case 'clean':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <path d="M130 250 H270 L254 420 Q252 436 236 436 H164 Q148 436 146 420Z" fill={TEAL} />
            <rect x="118" y="226" width="164" height="26" rx="12" fill="#168068" />
            <rect x="180" y="206" width="40" height="20" rx="8" fill="#168068" />
          </Pop>
          <motion.g animate={{ y: [0, 60], opacity: [1, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeIn' }}>
            <path d="M150 100 l50 -14 l12 40 l-50 14Z" fill="#fff" />
          </motion.g>
          {[[90, 140], [320, 160], [300, 300]].map(([sx, sy], k) => (
            <motion.path key={k} d={`M${sx} ${Number(sy) - 14} l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z`} fill={SUN} animate={{ scale: [0.6, 1.2, 0.6] }} transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.4 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          ))}
        </g>
      )
    case 'sign':
      return (
        <g>
          <Pop delay={0.1}>
            <rect x="40" y="130" width="150" height="200" rx="28" fill={TEAL} />
            <Check x={115} y={210} r={44} color="#fff" />
            <path d="M92 210 L110 230 L142 190" fill="none" stroke={TEAL} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <Label x={115} y={300} text="boleh" size={26} color="#fff" />
          </Pop>
          <Pop delay={0.35}>
            <rect x="210" y="130" width="150" height="200" rx="28" fill={CORAL} />
            <circle cx="285" cy="210" r="44" fill="#fff" />
            <path d="M262 187 L308 233 M308 187 L262 233" stroke={CORAL} strokeWidth="12" strokeLinecap="round" />
            <Label x={285} y={300} text="tidak boleh" size={22} color="#fff" />
          </Pop>
          <rect x="-80" y="400" width="560" height="200" fill={LEAF} opacity="0.7" />
        </g>
      )
    case 'family':
      return (
        <g>
          <Ground />
          {(['ayah', 'ibu', 'kakak', 'adik'] as const).map((r, k) => (
            <Pop key={r} delay={0.1 + k * 0.15}>
              <Person x={70 + k * 86} y={410} s={1.05} role={r} />
              <Label x={70 + k * 86} y={488} text={r === 'ayah' ? 'Ayah' : r === 'ibu' ? 'Ibu' : r === 'kakak' ? 'Kakak' : 'Adik'} size={18} />
              {c === 'all' && <Check x={70 + k * 86} y={240 - (k === 0 ? 20 : 0)} r={18} />}
            </Pop>
          ))}
          <Pop delay={0.8}>
            <Heart x={200} y={110} s={2} />
          </Pop>
        </g>
      )
    case 'bed':
      return (
        <g>
          {sky('#FFE9C2')}
          <Sun x={310} y={110} r={34} />
          <rect x="-80" y="380" width="560" height="220" fill="#C98F58" />
          <Pop delay={0.1}>
            <rect x="40" y="290" width="320" height="110" rx="20" fill="#fff" />
            <rect x="40" y="340" width="320" height="70" rx="20" fill="#8FA9E6" />
            <rect x="52" y="264" width="100" height="54" rx="26" fill="#F4F0E6" />
          </Pop>
          <Pop delay={0.5}>
            <Check x={310} y={250} r={30} />
          </Pop>
        </g>
      )
    case 'door':
      return (
        <g>
          <Ground />
          <rect x="110" y="130" width="180" height="300" rx="16" fill="#8A5A34" />
          <rect x="128" y="148" width="144" height="282" rx="10" fill="#FFE9C2" />
          <rect x="60" y="430" width="280" height="22" rx="11" fill={CORAL} />
          <Pop delay={0.3}>
            <Person x={200} y={420} s={1.0} role="adik" />
          </Pop>
          <Pop delay={0.6}>
            <Bubble x={200} y={80} w={260} h={60}>
              <text x="200" y="88" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="24" fill={INK}>
                Assalamu'alaikum
              </text>
            </Bubble>
          </Pop>
        </g>
      )
    case 'study':
      return (
        <g>
          <rect x="-80" y="340" width="560" height="260" fill="#C98F58" />
          <Pop delay={0.1}>
            <path d="M60 300 Q130 270 200 300 V380 Q130 350 60 380Z" fill="#fff" />
            <path d="M340 300 Q270 270 200 300 V380 Q270 350 340 380Z" fill="#F4F0E6" />
            {[318, 336, 354].map((yy) => (
              <g key={yy} stroke={INK} strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round">
                <line x1="84" y1={yy - 6} x2="176" y2={yy + 2} />
                <line x1="224" y1={yy + 2} x2="316" y2={yy - 6} />
              </g>
            ))}
          </Pop>
          <Pop delay={0.5}>
            <rect x="130" y="180" width="60" height="60" rx="10" fill={CORAL} />
            <rect x="200" y="180" width="60" height="60" rx="10" fill={SUN} />
            <Check x={310} y={200} r={32} />
          </Pop>
        </g>
      )
    case 'talk':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={110} y={420} s={1.1} role="ibu" />
            <Person x={290} y={420} s={1.1} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={140} y={140} w={150} h={64} color="#fff">
              <Heart x={140} y={142} s={1.1} />
            </Bubble>
          </Pop>
          <Pop delay={0.7}>
            <Bubble x={270} y={220} w={150} h={64} color="#fff">
              <Heart x={270} y={222} s={1.1} color={TEAL} />
            </Bubble>
          </Pop>
        </g>
      )
    case 'benefit': {
      const items: ReactNode[] = [
        <House key="h" x={0} y={30} s={0.4} />,
        <Heart key="l" x={0} y={0} s={1.6} />,
        <g key="c" transform="scale(.42)">
          <Clock x={0} y={0} />
        </g>,
        <path key="s" d="M0 -34 L30 -22 V6 Q30 28 0 40 Q-30 28 -30 6 V-22Z" fill={TEAL} />,
        <path key="t" d="M0 -34 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3Z" fill={SUN} />,
      ]
      const pos: Pt[] = [[110, 150], [290, 150], [110, 290], [290, 290], [200, 400]]
      return (
        <g>
          <Glow x={200} y={270} r={170} />
          {items.map((it, k) => (
            <Pop key={k} delay={0.1 + k * 0.15}>
              <g transform={`translate(${pos[k][0]} ${pos[k][1]})`}>
                <circle r="62" fill="#fff" />
                {it}
              </g>
            </Pop>
          ))}
        </g>
      )
    }
    case 'messy':
      return (
        <g>
          <rect x="-80" y="360" width="560" height="240" fill="#C98F58" />
          {[[90, 400, 20, CORAL], [200, 430, -30, SUN], [300, 390, 40, TEAL], [150, 340, 15, '#8FA9E6'], [320, 450, -15, CORAL]].map(([bx, by, r, col], k) => (
            <Pop key={k} delay={0.1 + k * 0.1}>
              <rect x={Number(bx) - 28} y={Number(by) - 28} width="56" height="56" rx="8" fill={String(col)} transform={`rotate(${r} ${bx} ${by})`} />
            </Pop>
          ))}
          <Pop delay={0.7}>
            <path d="M230 330 l40 -10 l8 32 l-40 10Z" fill="#fff" />
            <path d="M80 330 l34 -6 l8 28 l-34 8Z" fill="#fff" />
          </Pop>
          <Pop delay={0.9}>
            <Cross x={200} y={130} r={46} />
          </Pop>
        </g>
      )
    case 'quarrel':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={100} y={420} s={1.1} role="kakak" />
            <Person x={300} y={420} s={1.1} role="adik" />
          </Pop>
          {[[140, 150], [260, 190]].map(([bx, by], k) => (
            <Pop key={k} delay={0.5 + k * 0.2}>
              <Bubble x={bx} y={by} w={130} h={60} color="#F59FB0" />
              <path d={`M${bx - 30} ${by + 4} l12 -16 l10 20 l12 -20 l10 16`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </Pop>
          ))}
        </g>
      )
    case 'tooth':
      return (
        <g>
          <Glow x={200} y={250} r={150} color="#fff" />
          <Pop delay={0.1}>
            <path d="M200 120 C150 90 90 120 100 200 C106 250 130 270 140 340 C146 380 170 380 176 330 C180 300 220 300 224 330 C230 380 254 380 260 340 C270 270 294 250 300 200 C310 120 250 90 200 120Z" fill="#fff" stroke="#D8DDF2" strokeWidth="8" strokeLinejoin="round" />
            <circle cx="170" cy="190" r="22" fill="#5A4A3A" />
          </Pop>
          {[0, 1, 2].map((k) => (
            <motion.path key={k} d={`M${300 + k * 14} ${90 + k * 10} l16 -10`} stroke={CORAL} strokeWidth="7" strokeLinecap="round" animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.2 }} />
          ))}
        </g>
      )
    case 'advice':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <Person x={110} y={420} s={1.2} role="ayah" />
            <Person x={290} y={420} s={1.0} role="adik" />
          </Pop>
          <Pop delay={0.5}>
            <Bubble x={150} y={130} w={170} h={70}>
              <text x="150" y="152" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="48" fill={CORAL}>
                !
              </text>
            </Bubble>
          </Pop>
        </g>
      )
    case 'value': {
      const i = Number(c ?? 0)
      return (
        <g>
          <Glow x={200} y={260} r={170} />
          <Pop delay={0.1}>
            {i === 0 && (
              <g transform="translate(200 260)">
                <path d="M30 -110 A110 110 0 1 0 70 70 A90 90 0 1 1 30 -110Z" fill={SUN} />
                <path d="M70 -50 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3Z" fill={SUN} />
              </g>
            )}
            {i === 1 && (
              <g>
                <Person x={120} y={400} s={1.5} role="kakak" />
                <Person x={280} y={400} s={1.2} role="adik" />
                <Heart x={200} y={170} s={2.6} />
              </g>
            )}
            {i === 2 && (
              <g>
                <path d="M200 100 L310 140 V260 Q310 350 200 400 Q90 350 90 260 V140Z" fill={TEAL} />
                <path d="M145 255 L190 300 L265 205" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {i === 3 && (
              <g>
                <Person x={200} y={420} s={1.7} role="kakak" />
                <path d="M300 150 l40 -60 l40 60 h-24 v60 h-32 v-60Z" fill={SUN} />
              </g>
            )}
          </Pop>
        </g>
      )
    }
    case 'clock':
      return (
        <g>
          <Glow x={200} y={260} r={170} color="#fff" />
          <Pop delay={0.1}>
            <Clock x={200} y={250} s={1.6} />
          </Pop>
          <Pop delay={0.6}>
            <Check x={320} y={110} r={40} />
          </Pop>
        </g>
      )
    case 'shoes':
      return (
        <g>
          <rect x="-80" y="400" width="560" height="200" fill="#C98F58" />
          <Pop delay={0.1}>
            <rect x="60" y="250" width="280" height="14" rx="7" fill="#8A5A34" />
            <rect x="60" y="340" width="280" height="14" rx="7" fill="#8A5A34" />
            <rect x="70" y="250" width="12" height="150" fill="#8A5A34" />
            <rect x="318" y="250" width="12" height="150" fill="#8A5A34" />
          </Pop>
          <Pop delay={0.4}>
            <Shoe x={130} y={250} c={CORAL} />
            <Shoe x={240} y={250} c={CORAL} />
            <Shoe x={130} y={340} c={TEAL} />
            <Shoe x={240} y={340} c={TEAL} />
          </Pop>
          <Pop delay={0.7}>
            <rect x="90" y="120" width="70" height="90" rx="18" fill="#3F7FB8" />
            <Check x={310} y={160} r={34} />
          </Pop>
        </g>
      )
    case 'plant':
      return (
        <g>
          <Ground />
          <Pop delay={0.1}>
            <path d="M150 360 H250 L238 430 H162Z" fill="#C0643B" />
            <path d="M200 360 V260" stroke="#3FA25E" strokeWidth="10" strokeLinecap="round" />
            <path d="M200 300 q-50 -10 -60 -60 q50 0 60 60Z M200 280 q50 -10 60 -60 q-50 0 -60 60Z" fill={LEAF} />
          </Pop>
          <motion.g animate={{ rotate: [-8, 4, -8] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '290px 150px' }}>
            <rect x="270" y="120" width="90" height="60" rx="14" fill={WATER} />
            <path d="M270 140 L220 110 L214 124 L268 160Z" fill={WATER} />
          </motion.g>
          {[0, 1, 2].map((k) => (
            <motion.circle key={k} cx={222 - k * 8} cy="140" r="6" fill="#8FC3F0" animate={{ y: [0, 110], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: k * 0.25, ease: 'easeIn' }} />
          ))}
        </g>
      )
    default:
      return null
  }
}



export const pknArt: ArtEntry[] = [{ prefixes: ['pkn'], Component: ({ b, c }: ArtProps) => <PknArt b={b as string} c={c} /> }]
