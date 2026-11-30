import type { PartId } from '../../../shared/core'
import { PARTS } from './data'
import { Rings } from './Rings'

const SKIN = '#F1BE97'
const SHADE = '#DFA67E'
const HAIR = '#3A2723'
const SHIRT = '#1FA38A'
const PANTS = '#2E3F73'

interface Props {
  part: PartId | null
  stepKey: string
  count?: number
  viewBox?: string
}

/** Anak, tubuh penuh tampak depan (gaya A). Koordinat bagian tubuh ada di PARTS pada data.ts. */
export function Kid({ part, stepKey, count, viewBox = '0 0 400 500' }: Props) {
  const rings = part ? PARTS[part].rings : []
  const fingers = (cx: number) => [-22, -11, 0, 11, 22].map((dx, k) => ({ x: cx + dx, y1: 316, y2: 342 + (k === 2 ? 6 : k === 0 || k === 4 ? -6 : 0) }))
  const toes = (cx: number) => [-26, -13, 0, 13, 26].map((dx, k) => ({ x: cx + dx, y: 470 - (k === 0 || k === 4 ? 2 : 0), r: k === 0 ? 8 : 6.5 }))
  return (
    <svg viewBox={viewBox} role="img" aria-label="Anak, karakter pemandu" style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}>
      <ellipse cx="200" cy="486" rx="110" ry="9" fill="#1B2A4E" opacity="0.1" />
      {/* kaki dan telapak */}
      <rect x="152" y="290" width="44" height="160" rx="20" fill={PANTS} />
      <rect x="204" y="290" width="44" height="160" rx="20" fill={PANTS} />
      <rect x="152" y="400" width="44" height="50" fill={SKIN} />
      <rect x="204" y="400" width="44" height="50" fill={SKIN} />
      <ellipse cx="172" cy="452" rx="36" ry="20" fill={SKIN} />
      <ellipse cx="228" cy="452" rx="36" ry="20" fill={SKIN} />
      {[172, 228].flatMap((cx) => toes(cx)).map((t, i) => (
        <circle key={i} cx={t.x} cy={t.y} r={t.r} fill={SKIN} stroke={SHADE} strokeWidth="2.5" />
      ))}
      {/* lengan */}
      <line x1="150" y1="180" x2="130" y2="226" stroke={SHIRT} strokeWidth="36" strokeLinecap="round" />
      <line x1="250" y1="180" x2="270" y2="226" stroke={SHIRT} strokeWidth="36" strokeLinecap="round" />
      <line x1="128" y1="226" x2="106" y2="290" stroke={SKIN} strokeWidth="28" strokeLinecap="round" />
      <line x1="272" y1="226" x2="294" y2="290" stroke={SKIN} strokeWidth="28" strokeLinecap="round" />
      {/* tangan dan jari */}
      {[100, 300].map((cx) => (
        <g key={cx}>
          {fingers(cx).map((f, i) => (
            <line key={i} x1={f.x} y1={f.y1} x2={f.x + (i - 2) * 2} y2={f.y2} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          ))}
          <ellipse cx={cx} cy="306" rx="22" ry="18" fill={SKIN} />
        </g>
      ))}
      {/* badan */}
      <rect x="186" y="136" width="28" height="30" rx="10" fill={SHADE} />
      <rect x="140" y="150" width="120" height="156" rx="38" fill={SHIRT} />
      <circle cx="200" cy="262" r="5" fill="#168068" />
      {/* kepala */}
      <circle cx="148" cy="96" r="14" fill={SKIN} />
      <circle cx="252" cy="96" r="14" fill={SKIN} />
      <circle cx="200" cy="92" r="52" fill={SKIN} />
      <path d="M148 88 C150 52 176 38 200 38 C224 38 250 52 252 88 C236 66 218 60 200 62 C182 60 164 66 148 88Z" fill={HAIR} />
      <circle cx="182" cy="96" r="5.5" fill="#2B1B17" />
      <circle cx="218" cy="96" r="5.5" fill="#2B1B17" />
      <path d="M186 116 Q200 130 214 116" fill="none" stroke="#B3433A" strokeWidth="5" strokeLinecap="round" />
      <Rings rings={rings} stepKey={stepKey} count={count} />
    </svg>
  )
}
