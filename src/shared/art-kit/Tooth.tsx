import { SOFT } from '../design/soft'
import { Glow, Pop } from './primitives'

export function Tooth({ many = false }: { many?: boolean }) {
  const d = 'M0 -50 C-26 -70 -56 -50 -50 -14 C-46 12 -34 26 -30 56 C-27 80 -12 78 -8 52 C-5 36 5 36 8 52 C12 78 27 80 30 56 C34 26 46 12 50 -14 C56 -50 26 -70 0 -50Z'
  const spots: [number, number, number][] = many ? [[-70, -70, 0.6], [70, -70, 0.6], [-70, 70, 0.6], [70, 70, 0.6]] : []
  return (
    <g>
      <Glow x={200} y={250} r={150} color="#fff" />
      <g transform="translate(200 250) scale(2.2)">
        <path d={d} fill={SOFT.white.shade} />
        <path d={d} fill={SOFT.white.base} transform="translate(-3 -3) scale(0.96)" />
      </g>
      {spots.map(([dx, dy, sc], k) => (
        <Pop key={k} delay={0.3 + k * 0.15}>
          <g transform={`translate(${200 + dx * 1.6} ${250 + dy * 1.4}) scale(${sc})`}>
            <path d={d} fill={SOFT.white.shade} />
            <path d={d} fill={SOFT.white.base} transform="translate(-3 -3) scale(0.96)" />
          </g>
        </Pop>
      ))}
    </g>
  )
}

