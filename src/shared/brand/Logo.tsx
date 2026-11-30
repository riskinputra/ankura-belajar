import { motion, useReducedMotion } from 'motion/react'
import { BRAND } from './brandAssets'

const { mark, colors } = BRAND
const line = { stroke: colors.ink, strokeWidth: 4.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** Tanda Ankura. Dengan `animate`, buku membuka lalu tunas tumbuh. */
export function LogoMark({ animate = false, className }: { animate?: boolean; className?: string }) {
  const calm = useReducedMotion()
  const on = animate && !calm
  const box = { transformBox: 'fill-box' } as const
  const t = (delay: number, spring = true) => (on ? { delay, ...(spring ? { type: 'spring' as const, stiffness: 220, damping: 15 } : { duration: 0.35 }) } : { duration: 0 })

  return (
    <svg className={className} viewBox="0 0 128 128" role="img" aria-label={BRAND.name}>
      <motion.rect
        width="128"
        height="128"
        rx="34"
        fill={colors.sun}
        style={{ ...box, transformOrigin: 'center' }}
        initial={on ? { scale: 0.6, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={t(0)}
      />
      <g {...line}>
        <motion.path
          d={mark.pageL}
          fill="#fff"
          style={{ ...box, transformOrigin: 'right bottom' }}
          initial={on ? { scaleX: 0, opacity: 0 } : false}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={t(0.3)}
        />
        <motion.path
          d={mark.pageR}
          fill="#fff"
          style={{ ...box, transformOrigin: 'left bottom' }}
          initial={on ? { scaleX: 0, opacity: 0 } : false}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={t(0.3)}
        />
        <motion.path
          d={mark.stem}
          fill="none"
          initial={on ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={t(0.75, false)}
        />
        <motion.path
          d={mark.leafL}
          fill={colors.teal}
          style={{ ...box, transformOrigin: 'right bottom' }}
          initial={on ? { scale: 0, rotate: 18 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={t(1.0)}
        />
        <motion.path
          d={mark.leafR}
          fill={colors.leaf2}
          style={{ ...box, transformOrigin: 'left bottom' }}
          initial={on ? { scale: 0, rotate: -18 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={t(1.12)}
        />
      </g>
    </svg>
  )
}

/** Nama merek sebagai path (tanpa bergantung font). */
export function Wordmark({ className }: { className?: string }) {
  const { wordmark } = BRAND
  return (
    <svg className={className} viewBox={`0 0 ${wordmark.w} ${wordmark.h}`} role="img" aria-label={BRAND.name}>
      <path d={wordmark.d} transform={`translate(0 ${wordmark.h * 0.78})`} fill={colors.ink} />
    </svg>
  )
}
