import { type ReactNode } from 'react'
import { CORAL, PINK, TEAL } from '../design/tokens'
import { SOFT, tones, mix } from '../design/soft'
import { CHARACTERS } from './characters/data'
import { DefPaths, range } from './characters/Character'

interface ActorProps {
  x: number
  y: number
  s?: number
  shirt?: string
  /** Kepala: anak laki-laki atau anak perempuan (berhijab). Default dari warna baju. */
  who?: 'boy' | 'girl'
  /** Sudut lengan ke luar dalam derajat: 0 = tergantung lurus, 90 = mendatar, 160 = ke atas. Kosong = pose alami. */
  armL?: number
  armR?: number
  /** Sudut kaki ke luar dalam derajat. Kosong = pose alami. */
  legL?: number
  legR?: number
  /** Condong ke samping: badan, lengan, dan kepala berputar di pinggul; kaki tetap. */
  tilt?: number
  /** Membungkuk ke depan sambil menekuk lutut, 0 sampai 1 (tampak depan: badan memendek, kepala turun, lutut menekuk). */
  bow?: number
  /** Bayangan lantai. Matikan bila tokoh melayang; adegan melompat menggambar bayangan sendiri di tanah. */
  shadow?: boolean
  /** Benda yang dipegang tangan kiri/kanan. Koordinat lokal: (0,0) = telapak, sumbu +y = arah lengan menjauhi bahu. */
  holdL?: ReactNode
  holdR?: ReactNode
  /** Hiasan bebas dalam koordinat tubuh: (0,0) = pinggul, kaki di y = 54. */
  children?: ReactNode
}

const BOY = CHARACTERS.boy
const RIG = BOY.rig!
const GIRL = CHARACTERS.girl
/** Skala potongan SVG ke satuan Actor (tinggi tokoh ±176 pada s = 1). */
const K = 0.55
const FOOT_Y = 54
/** Sumbu tengah badan, untuk mencerminkan lengan kanan. */
const MID = (RIG.torso.box[0] + RIG.torso.box[2]) / 2
const HIP_Y = (RIG.legL.pivot![1] + RIG.legR.pivot![1]) / 2
const HEAD_BOY = range(BOY.head![0], BOY.head![1])
const HEAD_GIRL = range(GIRL.head![0], GIRL.head![1])
const ARM = RIG.arm
const [PX, PY] = ARM.pivot!
const NAT = ARM.nat!
/** Tengah telapak di koordinat SVG boy (pose alami). */
const HAND: [number, number] = [PX - ARM.len! * Math.sin((NAT * Math.PI) / 180), PY + ARM.len! * Math.cos((NAT * Math.PI) / 180)]
const SHIRT = { base: '#FFFFFF', mid: '#F7F5FC', shade: '#D8DDF2' }

/** Tokoh berpose dari potongan SVG karakter referensi: kaki + sepatu, pinggul, badan, lengan + tangan, kepala. */
export function Actor({ x, y, s = 1, who, shirt = CORAL, armL, armR, legL, legR, tilt = 0, bow = 0, shadow = true, holdL, holdR, children }: ActorProps) {
  const t = tones(shirt)
  const shirtMap = { [SHIRT.base]: t.base, [SHIRT.mid]: mix(t.base, t.shade, 0.4), [SHIRT.shade]: t.shade }
  const girl = (who ?? (shirt === PINK || shirt === TEAL ? 'girl' : 'boy')) === 'girl'
  const b = Math.max(0, Math.min(1, bow))
  const lL = (legL ?? RIG.legL.nat!) + b * 12 - RIG.legL.nat!
  const lR = -((legR ?? -RIG.legR.nat!) + b * 12 + RIG.legR.nat!)
  // Membungkuk: kaki memendek (lutut menekuk), badan turun dan memendek, kepala turun paling jauh.
  const legSy = 1 - 0.22 * b
  const drop = (BOY.bottom - HIP_Y) * (1 - legSy)
  const torsoSy = 1 - 0.3 * b
  const shoulderDrop = (HIP_Y - PY) * (1 - torsoSy)
  const headDrop = (HIP_Y - BOY.pivot![1]) * (1 - torsoSy) + 14 * b
  // Kaki tidak menembus lantai panel: geser tokoh naik bila perlu.
  const dy = Math.max(0, y + FOOT_Y * s - 476)

  /** Lengan berputar di bahu; makin terangkat, pangkalnya naik sedikit supaya keluar dari bahu, bukan dari dada. */
  const arm = (angle: number | undefined, hold?: ReactNode) => {
    const a = Math.max(-12, Math.min(165, angle ?? NAT)) - NAT
    const lift = Math.sin((Math.min(Math.max(a + NAT, 0), 100) * Math.PI) / 180)
    return (
      <g transform={`translate(${lift * 5} ${-lift * 13})`}>
        <g transform={`rotate(${a} ${PX} ${PY})`}>
          <DefPaths id="boy" idx={ARM.idx} recolor={shirtMap} />
          {hold && <g transform={`translate(${HAND[0]} ${HAND[1]}) rotate(${NAT}) scale(${1 / K})`}>{hold}</g>}
        </g>
        <ellipse cx={PX + 5} cy={PY + 3} rx="13" ry="15" fill={t.base} />
      </g>
    )
  }
  const gp = GIRL.pivot!
  const bp = BOY.pivot!
  const legs = (
    <g transform={`translate(0 ${BOY.bottom}) scale(1 ${legSy}) translate(0 ${-BOY.bottom})`}>
      <g transform={`rotate(${lL} ${RIG.legL.pivot![0]} ${RIG.legL.pivot![1]})`}>
        <DefPaths id="boy" idx={RIG.legL.idx} />
      </g>
      <g transform={`rotate(${lR} ${RIG.legR.pivot![0]} ${RIG.legR.pivot![1]})`}>
        <DefPaths id="boy" idx={RIG.legR.idx} />
      </g>
    </g>
  )

  return (
    <g transform={`translate(${x} ${y - dy}) scale(${s})`}>
      {shadow && <ellipse cx="0" cy={FOOT_Y - 1} rx={40 + b * 6} ry="6" fill={SOFT.floor} opacity="0.55" />}
      <g transform={`translate(0 ${FOOT_Y}) scale(${K}) translate(${-MID} ${-BOY.bottom})`}>
        {legs}
        <g transform={`translate(0 ${drop})`}>
          <DefPaths id="boy" idx={RIG.hips.idx} />
          <g transform={`rotate(${tilt} ${MID} ${HIP_Y})`}>
            <g transform={`translate(0 ${shoulderDrop})`}>
              {arm(armL, holdL)}
              <g transform={`translate(${2 * MID} 0) scale(-1 1)`}>{arm(armR, holdR)}</g>
            </g>
            <g transform={`translate(0 ${HIP_Y}) scale(1 ${torsoSy}) translate(0 ${-HIP_Y})`}>
              <DefPaths id="boy" idx={RIG.torso.idx} recolor={shirtMap} />
            </g>
            <g transform={`translate(0 ${headDrop})`}>
              {girl ? (
                <g transform={`translate(${bp[0] - gp[0] + 10} ${bp[1] - gp[1] + 4})`}>
                  <DefPaths id="girl" idx={HEAD_GIRL} blink />
                </g>
              ) : (
                <DefPaths id="boy" idx={HEAD_BOY} blink />
              )}
            </g>
          </g>
        </g>
      </g>
      <g transform={`rotate(${tilt})`}>{children}</g>
    </g>
  )
}
