import { motion } from 'motion/react'
import { pop } from '../lib/motion'
import { WORD_FONT } from '../design/tokens'

export function Arti({ text, delay = 0.9, size = 28 }: { text?: string; delay?: number; size?: number }) {
  if (!text) return null
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...pop, delay }} style={{ fontSize: size, fontWeight: 500, color: 'rgba(27,42,78,.62)', fontFamily: WORD_FONT, lineHeight: 1.25 }}>
      {text}
    </motion.div>
  )
}
