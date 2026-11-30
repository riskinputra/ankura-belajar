import { type ReactNode } from 'react'
import { CORAL } from '../design/tokens'
import { SOFT, tones, mix } from '../design/soft'

/**
 * Tokoh tampak samping (profil, menghadap kanan; `flip` untuk menghadap kiri), gaya soft flat.
 * Dipakai untuk gerakan yang tidak terbaca dari depan: membungkuk, menekuk, berjalan, berlari, melompat, mendorong, menendang.
 * Satuan sama dengan Actor: titik (0,0) = pinggul, telapak di y = 54 saat berdiri, tinggi ±165 pada s = 1.
 * Sudut dalam derajat. Anggota "near" = dekat penonton, "far" = jauh (nada lebih gelap, digambar di belakang).
 */
export interface SidePose {
  /** Badan condong ke depan dari pinggul (0 tegak, 90 sejajar lantai). */
  bend?: number
  /** Kepala menunduk (+) atau menengadah (-), relatif ke badan. */
  nod?: number
  /** Paha: 0 lurus ke bawah, + ke depan, - ke belakang. */
  hipN?: number
  hipF?: number
  /** Lutut menekuk: 0 lurus, + betis terlipat ke belakang. */
  kneeN?: number
  kneeF?: number
  /** Lengan atas relatif badan: 0 tergantung, + ke depan, 180 ke atas. */
  shN?: number
  shF?: number
  /** Siku menekuk: 0 lurus, + lengan bawah terlipat ke depan/atas. */
  elN?: number
  elF?: number
  /** Kaki (telapak) diputar; kosong = mendatar mengikuti lantai. */
  footN?: number
  footF?: number
}

interface ActorSideProps extends SidePose {
  x: number
  y: number
  s?: number
  flip?: boolean
  who?: 'boy' | 'girl'
  shirt?: string
  /** Bayangan lantai di bawah kaki. Matikan saat melayang (adegan melompat menggambar bayangan sendiri). */
  shadow?: boolean
  /** Turunkan tubuh supaya telapak terendah menapak lantai (untuk jongkok/menekuk). Default nyala. */
  grounded?: boolean
  /** Benda di tangan dekat. Koordinat lokal: (0,0) = telapak, +y = arah lengan bawah menjauhi siku. */
  hold?: ReactNode
  children?: ReactNode
}

const THIGH = 33
const SHIN = 27
const ANKLE_H = 6
const FOOT_Y = 54
const TORSO = 42
const SHOULDER = 34
const UPPER = 22
const FORE = 19
const NECK = 48
const HEAD_C = 77
const HEAD_R = 31

const rad = (d: number) => (d * Math.PI) / 180

/** Posisi pergelangan kaki (relatif pinggul) untuk sudut paha dan lutut. */
function ankle(hip: number, knee: number): [number, number] {
  const a1 = rad(hip)
  const a2 = rad(hip - knee)
  return [THIGH * Math.sin(a1) + SHIN * Math.sin(a2), THIGH * Math.cos(a1) + SHIN * Math.cos(a2)]
}

const PANTS = tones('#8883EA')
const SANDAL = '#221830'
const SKIN = SOFT.skin

function Leg({ hip, knee, foot, far, pants, dx }: { hip: number; knee: number; foot?: number; far: boolean; pants: { base: string; shade: string }; dx: number }) {
  const skin = far ? SKIN.shade : SKIN.base
  const p = far ? pants.shade : pants.base
  const pd = far ? mix(pants.shade, '#3D3570', 0.3) : pants.shade
  const footRot = foot ?? -(hip - knee)
  return (
    <g transform={`translate(${dx} 0) rotate(${-hip})`}>
      <rect x="-9.5" y="-8" width="19" height={THIGH + 12} rx="9.5" fill={p} />
      <rect x="-9.5" y="-8" width="7" height={THIGH + 12} rx="3.5" fill={pd} />
      <g transform={`translate(0 ${THIGH}) rotate(${knee})`}>
        <circle r="9" fill={p} />
        <rect x="-8.5" y="-1" width="17" height={SHIN - 1} rx="8" fill={p} />
        <rect x="-8.5" y="-1" width="6" height={SHIN - 1} rx="3" fill={pd} />
        <rect x="-5.5" y={SHIN - 6} width="11" height="8" rx="4" fill={skin} />
        <g transform={`translate(0 ${SHIN}) rotate(${-footRot})`}>
          <path d="M-8 0 Q-8 -8 2 -8.5 Q14 -8 19 -1 L19 0Z" fill={skin} />
          <path d="M-10 0 H18 Q23 0 23 3.5 Q23 6 19 6 H-9 Q-12 6 -12 3 Q-12 0 -10 0Z" fill={SANDAL} />
          <path d="M4 -8 Q9 -3 6 0" stroke={SANDAL} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  )
}

function Arm({ sh, el, far, shirt, hold }: { sh: number; el: number; far: boolean; shirt: { base: string; shade: string; mid: string }; hold?: ReactNode }) {
  const sl = far ? shirt.shade : shirt.base
  const cuff = far ? mix(shirt.shade, '#2B2250', 0.18) : shirt.shade
  const skin = far ? SKIN.shade : SKIN.base
  return (
    <g transform={`rotate(${-sh})`}>
      <rect x="-8.5" y="-7" width="17" height={UPPER + 9} rx="8.5" fill={sl} />
      <g transform={`translate(0 ${UPPER}) rotate(${-el})`}>
        <circle r="8" fill={sl} />
        <rect x="-7.5" y="-2" width="15" height={FORE - 1} rx="7" fill={sl} />
        <rect x="-7.5" y={FORE - 7} width="15" height="6" rx="3" fill={cuff} />
        <g transform={`translate(0 ${FORE + 3})`}>
          <ellipse cx="0.5" cy="1.5" rx="7" ry="7.8" fill={skin} />
          <ellipse cx="5.2" cy="-2.2" rx="2.4" ry="3.6" transform="rotate(-25 5.2 -2.2)" fill={skin} />
          {hold}
        </g>
      </g>
    </g>
  )
}

function HeadBoy() {
  return (
    <g>
      <circle r={HEAD_R} fill={SKIN.base} />
      <path d={`M-12 ${HEAD_R - 3} A${HEAD_R} ${HEAD_R} 0 0 1 -${HEAD_R - 1} 6 Q-18 18 -12 ${HEAD_R - 3}Z`} fill={SKIN.shade} />
      <circle cx={HEAD_R - 2} cy="3" r="5" fill={SKIN.base} />
      <path d="M-33 6 C-37 -22 -16 -38 6 -36 C24 -35 35 -24 33 -9 C29 -15 22 -17 15 -15 C12 -21 3 -22 -2 -16 C-8 -14 -12 -8 -13 0 C-16 7 -24 12 -33 6 Z" fill="#221830" />
      <path d="M-30 -10 C-28 -26 -12 -34 4 -33 C-8 -30 -18 -22 -22 -10 Z" fill="#3F2D52" />
      <path d="M8 -34 Q20 -40 26 -30 Q18 -32 14 -27 Z" fill="#221830" />
      <ellipse cx="-6" cy="3" rx="6" ry="8" fill={SKIN.shade} />
      <ellipse cx="-5.5" cy="3" rx="3" ry="4.5" fill="#EB947A" />
      <path d="M13 -10 Q17 -13 21 -10" stroke="#221830" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="18" cy="-1" rx="2.8" ry="4" fill={SOFT.eye} />
      <ellipse cx="15" cy="9" rx="6" ry="4" fill="#EB6E6C" opacity="0.55" />
      <path d="M20 14 Q25 20 30 14 Q25 16 20 14Z" fill="#822339" />
    </g>
  )
}

function HeadGirl() {
  const white = SOFT.white
  return (
    <g>
      <path d="M-40 36 C-46 10 -40 -30 -6 -38 C24 -42 40 -22 38 2 C37 20 30 34 18 44 L-30 48 Z" fill={white.shade} />
      <path d="M-36 30 C-42 6 -36 -30 -4 -36 C22 -39 36 -22 35 0 C34 16 28 28 18 38 L-26 42 Z" fill={white.base} />
      <ellipse cx="12" cy="3" rx="21.5" ry="24.8" fill="#FD726B" />
      <ellipse cx="13" cy="5" rx="20" ry="23" fill={SKIN.base} />
      <circle cx="32" cy="6" r="4.5" fill={SKIN.base} />
      <path d="M-20 -6 C-14 -24 6 -30 22 -24" stroke={white.shade} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      <path d="M14 -8 Q18 -11 22 -8" stroke="#221830" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="19" cy="1" rx="2.7" ry="3.8" fill={SOFT.eye} />
      <ellipse cx="16" cy="11" rx="5.5" ry="3.6" fill="#EB6E6C" opacity="0.55" />
      <path d="M21 16 Q26 21 30 16 Q26 18 21 16Z" fill="#822339" />
    </g>
  )
}

const rot = ([x, y]: [number, number], d: number): [number, number] => {
  const c = Math.cos(rad(d))
  const n = Math.sin(rad(d))
  return [x * c - y * n, x * n + y * c]
}

/** Posisi telapak tangan dekat di koordinat adegan, untuk menyambung tali atau benda dengan tepat. */
export function sideHand({ x, y, s = 1, flip = false, grounded = true, ...pose }: Pick<ActorSideProps, 'x' | 'y' | 's' | 'flip' | 'grounded'> & SidePose): [number, number] {
  const { bend = 0, hipN = 0, hipF = 0, kneeN = 0, kneeF = 0, shN = 0, elN = 0 } = pose
  const low = Math.max(ankle(hipN, kneeN)[1], ankle(hipF, kneeF)[1])
  const dropY = grounded ? FOOT_Y - ANKLE_H - low : 0
  const dy = Math.max(0, y + FOOT_Y * s - 476)
  const fore = rot([0, FORE + 3], -elN)
  let p = rot([fore[0], fore[1] + UPPER], -shN)
  p = rot([p[0] - 1, p[1] - SHOULDER], bend)
  return [x + p[0] * (flip ? -s : s), y - dy + (p[1] + dropY) * s]
}

/** Posisi ujung kaki (jari) dekat di koordinat adegan, untuk menaruh bola di depan kaki. */
export function sideFoot({ x, y, s = 1, flip = false, grounded = true, ...pose }: Pick<ActorSideProps, 'x' | 'y' | 's' | 'flip' | 'grounded'> & SidePose): [number, number] {
  const { hipN = 0, hipF = 0, kneeN = 0, kneeF = 0 } = pose
  const low = Math.max(ankle(hipN, kneeN)[1], ankle(hipF, kneeF)[1])
  const dropY = grounded ? FOOT_Y - ANKLE_H - low : 0
  const dy = Math.max(0, y + FOOT_Y * s - 476)
  const [ax, ay] = ankle(hipN, kneeN)
  return [x + (ax + 3 + 18) * (flip ? -s : s), y - dy + (ay + dropY + 3) * s]
}

export function ActorSide({ x, y, s = 1, flip = false, who = 'boy', shirt = CORAL, shadow = true, grounded = true, hold, children, ...pose }: ActorSideProps) {
  const { bend = 0, nod = 0, hipN = 0, hipF = 0, kneeN = 0, kneeF = 0, shN = 0, shF = 0, elN = 0, elF = 0, footN, footF } = pose
  const t = tones(shirt)
  const sh = { base: t.base, shade: t.shade, mid: mix(t.base, t.shade, 0.4) }
  const low = Math.max(ankle(hipN, kneeN)[1], ankle(hipF, kneeF)[1])
  const dropY = grounded ? FOOT_Y - ANKLE_H - low : 0
  const dy = Math.max(0, y + FOOT_Y * s - 476)
  const girl = who === 'girl'
  /** Paha dekat di depan baju saat diangkat tinggi (jongkok, menendang tinggi). */
  const thighOver = hipN > 45
  return (
    <g transform={`translate(${x} ${y - dy}) scale(${flip ? -s : s} ${s})`}>
      {shadow && <ellipse cx="4" cy={FOOT_Y - 1} rx={34 + Math.abs(ankle(hipN, kneeN)[0] - ankle(hipF, kneeF)[0]) / 2} ry="5.5" fill={SOFT.floor} opacity="0.55" />}
      <g transform={`translate(0 ${dropY})`}>
        {/* badan beserta lengan jauh, kepala, lengan dekat */}
        <g transform={`rotate(${bend})`}>
          <g transform={`translate(-1 ${-SHOULDER})`}>
            <Arm sh={shF} el={elF} far shirt={sh} />
          </g>
        </g>
        <Leg hip={hipF} knee={kneeF} foot={footF} far pants={PANTS} dx={-3} />
        {!thighOver && <Leg hip={hipN} knee={kneeN} foot={footN} far={false} pants={PANTS} dx={3} />}
        <g transform={`rotate(${bend})`}>
          <rect x="-4" y={-NECK - 6} width="12" height="14" rx="5" fill={SKIN.shade} />
          <path d={`M-17 ${-TORSO + 2} Q-4 ${-TORSO - 8} 14 ${-TORSO + 1} Q23 ${-TORSO + 24} 21 9 Q2 14 -19 9 Q-24 ${-TORSO + 22} -17 ${-TORSO + 2}Z`} fill={sh.base} />
          <path d={`M-17 ${-TORSO + 2} Q-10 ${-TORSO - 4} -4 ${-TORSO - 5} Q-11 -10 -7 11 Q-14 11 -19 9 Q-24 ${-TORSO + 22} -17 ${-TORSO + 2}Z`} fill={sh.shade} />
          <path d={`M-19 0 Q2 5 21 0 L21 9 Q2 14 -19 9Z`} fill={sh.mid} />
          <path d={`M5 ${-TORSO - 4} Q13 ${-TORSO - 1} 14 ${-TORSO + 7} Q9 ${-TORSO + 3} 4 ${-TORSO + 1}Z`} fill={sh.shade} />
          <g transform={`translate(3 ${-HEAD_C + 6}) rotate(${nod} 0 ${HEAD_C - NECK - 6}) translate(0 -6)`}>{girl ? <HeadGirl /> : <HeadBoy />}</g>
        </g>
        {thighOver && <Leg hip={hipN} knee={kneeN} foot={footN} far={false} pants={PANTS} dx={3} />}
        <g transform={`rotate(${bend})`}>
          <g transform={`translate(-1 ${-SHOULDER})`}>
            <Arm sh={shN} el={elN} far={false} shirt={sh} hold={hold} />
          </g>
        </g>
        {children}
      </g>
    </g>
  )
}
