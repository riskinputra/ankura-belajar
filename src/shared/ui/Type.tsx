import { motion } from 'motion/react'
import { pop } from '../lib/motion'
import { CORAL } from '../design/tokens'

/* Teks animasi yang dipakai beberapa engine. */

export function Letters({ text, size, color }: { text: string; size: number; color: string }) {
  return (
    <span aria-label={text} style={{ display: 'inline-flex', fontSize: size, lineHeight: 1, color, fontWeight: 700 }}>
      {[...text].map((ch, k) => (
        <motion.span
          key={k}
          aria-hidden
          initial={{ y: 90, opacity: 0, scale: 0.4, rotate: -8 }}
          animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
          transition={{ ...pop, delay: 0.08 + k * 0.05 }}
          style={{ display: 'inline-block' }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export function Underline() {
  return (
    <svg width="380" height="24" viewBox="0 0 380 24" aria-hidden style={{ display: 'block', marginTop: 4 }}>
      <motion.path
        d="M6 14 Q60 2 120 12 T240 12 T374 10"
        fill="none"
        stroke={CORAL}
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      />
    </svg>
  )
}

