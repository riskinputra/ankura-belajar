import type { PartId } from '../../../shared/core'
import { PARTS } from './data'
import { Rings } from './Rings'

const SKIN = '#F1BE97'
const SKIN_SHADE = '#DFA67E'
const HAIR = '#3A2723'
const SHIRT = '#1FA38A'
const EYE = '#2B1B17'

interface Props {
  part: PartId | null
  stepKey: string
  count?: number
  viewBox?: string
}

/** Karakter Mia, gaya A: flat, tampak depan. Ring sorot dan lencana angka ikut bergerak bersama kamera. */
export function Mia({ part, stepKey, count, viewBox = '0 0 400 500' }: Props) {
  const rings = part ? PARTS[part].rings : []
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label="Mia, karakter pemandu"
      style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}
    >
      <g className="mia-breathe">
        {/* rambut belakang */}
        <path
          d="M200 70 C110 70 70 130 72 215 C74 285 70 335 100 372 L300 372 C330 335 326 285 328 215 C330 130 290 70 200 70Z"
          fill={HAIR}
        />
        {/* leher dan baju */}
        <rect x="172" y="335" width="56" height="70" rx="22" fill={SKIN_SHADE} />
        <path d="M60 500 C60 425 115 388 200 388 C285 388 340 425 340 500Z" fill={SHIRT} />
        <path d="M172 388 Q200 436 228 388Z" fill={SKIN_SHADE} />
        {/* telinga */}
        <circle cx="92" cy="247" r="22" fill={SKIN} />
        <circle cx="92" cy="247" r="11" fill={SKIN_SHADE} />
        <circle cx="308" cy="247" r="22" fill={SKIN} />
        <circle cx="308" cy="247" r="11" fill={SKIN_SHADE} />
        {/* kepala */}
        <ellipse cx="200" cy="232" rx="108" ry="118" fill={SKIN} />
        {/* poni */}
        <path
          d="M92 205 C96 118 150 92 200 92 C250 92 304 118 308 205 C280 160 240 146 200 150 C160 146 120 160 92 205Z"
          fill={HAIR}
        />
        {/* alis */}
        <path d="M126 200 Q150 186 174 198" stroke={HAIR} strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M226 198 Q250 186 274 200" stroke={HAIR} strokeWidth="7" strokeLinecap="round" fill="none" />
        {/* mata */}
        <g className="mia-blink">
          <circle cx="150" cy="235" r="17" fill={EYE} />
          <circle cx="155" cy="229" r="5.5" fill="#fff" />
          <circle cx="145" cy="241" r="2.5" fill="#fff" />
          <circle cx="250" cy="235" r="17" fill={EYE} />
          <circle cx="255" cy="229" r="5.5" fill="#fff" />
          <circle cx="245" cy="241" r="2.5" fill="#fff" />
        </g>
        {/* pipi, hidung, mulut */}
        <circle cx="122" cy="285" r="17" fill="#FF8E7F" opacity="0.5" />
        <circle cx="278" cy="285" r="17" fill="#FF8E7F" opacity="0.5" />
        <path d="M190 290 Q200 266 210 290 Q200 298 190 290Z" fill="#DDA079" />
        <path d="M168 322 Q200 358 232 322" stroke="#B3433A" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>

      <Rings rings={rings} stepKey={stepKey} count={count} />
    </svg>
  )
}
