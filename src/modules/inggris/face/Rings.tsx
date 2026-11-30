import { motion } from 'motion/react'
import type { Ring } from './data'
import { pop } from '../../../shared/lib/motion'

const CORAL = '#FF6A57'

/** Cincin sorot (denyut, garis putih, garis koral) dan lencana angka. Dipakai bersama oleh Mia dan Kid. */
export function Rings({ rings, stepKey, count }: { rings: Ring[]; stepKey: string; count?: number }) {
  const badges = !!count && count === rings.length
  return (
    <g key={stepKey}>
      {rings.map((r, i) => {
        const common = { cx: r.cx, cy: r.cy, rx: r.rx, ry: r.ry, transform: r.rot ? `rotate(${r.rot} ${r.cx} ${r.cy})` : undefined }
        return (
          <g key={i}>
            <motion.ellipse
              {...common}
              fill={CORAL}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 1.5], opacity: [0.35, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 + i * 0.12, ease: 'easeOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <motion.ellipse
              {...common}
              fill="none"
              stroke="#fff"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            />
            <motion.ellipse
              {...common}
              fill="none"
              stroke={CORAL}
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </g>
        )
      })}
      {badges
        ? rings.map((r, i) => (
            <motion.g
              key={`b${i}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...pop, delay: 0.85 + i * 0.4 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <circle cx={r.cx} cy={r.cy - r.ry - 26} r="20" fill="#1B2A4E" />
              <text x={r.cx} y={r.cy - r.ry - 18} textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="24" fill="#fff">
                {i + 1}
              </text>
            </motion.g>
          ))
        : null}
    </g>
  )
}
