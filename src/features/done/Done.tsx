import { motion } from 'motion/react'
import type { Lesson } from '../../shared/core'
import { pop } from '../../shared/lib/motion'

const COLORS = ['#FF6A57', '#FFC83D', '#1FA38A', '#1B2A4E']

export function Done({ lesson, onAgain, onBack }: { lesson: Lesson; onAgain: () => void; onBack: () => void }) {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: 24,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {Array.from({ length: 26 }, (_, k) => (
        <motion.span
          key={k}
          aria-hidden
          initial={{ y: -40, opacity: 1, rotate: 0 }}
          animate={{ y: '105dvh', rotate: 360 + k * 40 }}
          transition={{ duration: 2.2 + (k % 5) * 0.35, delay: (k % 7) * 0.12, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            top: 0,
            left: `${(k * 37) % 100}%`,
            width: 12 + (k % 3) * 4,
            height: 12 + (k % 3) * 4,
            borderRadius: k % 2 ? '50%' : 4,
            background: COLORS[k % COLORS.length],
          }}
        />
      ))}
      <h1 aria-label={lesson.doneTitle} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', fontFamily: 'var(--font-word)', fontSize: 'clamp(64px, 12vw, 144px)', lineHeight: 1, fontWeight: 700 }}>
        {[...lesson.doneTitle].map((ch, k) => (
          <motion.span
            key={k}
            aria-hidden
            initial={{ y: 80, opacity: 0, scale: 0.4 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ ...pop, delay: 0.1 + k * 0.05 }}
            style={{ display: 'inline-block', whiteSpace: 'pre', color: k < Math.ceil(lesson.doneTitle.length / 2) ? '#FF6A57' : '#1B2A4E' }}
          >
            {ch}
          </motion.span>
        ))}
      </h1>
      <p className="sub">{lesson.chipsLabel}</p>
      <div className="chips" style={{ justifyContent: 'center' }}>
        {lesson.chips.map((v, k) => (
          <motion.span
            key={v}
            className="chip"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ ...pop, delay: 0.7 + k * 0.08 }}
          >
            {v}
          </motion.span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', zIndex: 1 }}>
        <button className="btn btn-primary" onClick={onAgain}>
          Ulangi pelajaran
        </button>
        <button className="btn btn-ghost" onClick={onBack}>
          Kembali ke daftar bab
        </button>
      </div>
    </main>
  )
}
