import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BRAND } from '../shared/brand/brandAssets'
import { LogoMark, Wordmark } from '../shared/brand/Logo'

/**
 * Layar pembuka. Tampil sekali setiap aplikasi dibuka, lalu masuk ke "Pilih kelas".
 * Ketuk atau tekan tombol apa saja untuk melewati. Tidak menyimpan apa pun.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  const calm = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const finish = useCallback(() => setLeaving(true), [])

  useEffect(() => {
    const t = window.setTimeout(finish, calm ? 1200 : 2900)
    const onKey = () => finish()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [calm, finish])

  return (
    <motion.button
      type="button"
      className="splash"
      aria-label={`${BRAND.name}. Ketuk untuk mulai`}
      onClick={finish}
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="splash-in">
        <LogoMark animate className="splash-mark" />
        <motion.div initial={calm ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: calm ? 0 : 1.35, duration: 0.45 }}>
          <Wordmark className="splash-word" />
        </motion.div>
        <motion.p className="splash-tag" initial={calm ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: calm ? 0 : 1.75, duration: 0.5 }}>
          {BRAND.tagline}
        </motion.p>
      </div>
      <motion.span className="splash-hint" initial={calm ? false : { opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: calm ? 0 : 2.1, duration: 0.5 }}>
        Ketuk untuk mulai
      </motion.span>
    </motion.button>
  )
}
