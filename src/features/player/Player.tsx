import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import type { Lesson, Notes } from '../../shared/core'
import { lessonLabel, lessonNotes } from '../../shared/core'
import { buzz, leave, soft } from '../../shared/lib/motion'
import { INK } from '../../shared/design/tokens'
import { ENGINES } from '../../modules'

const TABS: { key: keyof Notes; label: string }[] = [
  { key: 'skrip', label: 'Skrip' },
  { key: 'pemantik', label: 'Pemantik' },
  { key: 'kesalahan', label: 'Kesalahan umum' },
  { key: 'aktivitas', label: 'Aktivitas' },
]

/** Stage setinggi 720; lebarnya mengikuti rasio layar (1280 sampai 1760) supaya layar lebar tidak banyak kosong. */
function useStage() {
  const calc = () => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const w = Math.round(Math.min(1760, Math.max(1280, (720 * vw) / vh)))
    return { w, scale: Math.min(vw / w, vh / 720) }
  }
  const [s, setS] = useState(calc)
  useEffect(() => {
    const f = () => setS(calc())
    window.addEventListener('resize', f)
    window.visualViewport?.addEventListener('resize', f)
    return () => {
      window.removeEventListener('resize', f)
      window.visualViewport?.removeEventListener('resize', f)
    }
  }, [])
  return s
}

function usePortrait() {
  const q = '(orientation: portrait)'
  const [p, setP] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const f = () => setP(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return p
}

/** Mengecilkan isi secara proporsional bila lebih tinggi dari kotaknya, supaya tidak pernah menimpa elemen lain. */
function Fit({ boxRef, children }: { boxRef: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  useLayoutEffect(() => {
    const el = inner.current
    const box = boxRef.current ?? el?.closest<HTMLElement>('[data-fitbox]')
    if (!el || !box) return
    const measure = () => {
      const need = el.offsetHeight
      const have = box.clientHeight - 8
      setK(need > have && need > 0 ? Math.max(0.5, have / need) : 1)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    ro.observe(box)
    void document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [boxRef])
  return (
    <div ref={inner} data-content style={{ transform: `scale(${k})`, transformOrigin: 'left center', width: '100%' }}>
      {children}
    </div>
  )
}


function Sheet({ id, label, sceneTitle, notes, onClose }: { id: string; label: string; sceneTitle: string; notes: Partial<Notes>; onClose: () => void }) {
  const tabs = TABS.filter((t) => notes[t.key])
  const [tab, setTab] = useState<keyof Notes>(tabs[0]?.key ?? 'skrip')
  const active = notes[tab] ? tab : (tabs[0]?.key ?? 'skrip')
  const controls = useDragControls()
  return (
    <>
      <motion.div
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ position: 'absolute', inset: 0, background: 'rgba(27,42,78,.4)', zIndex: 5, pointerEvents: 'auto' }}
      />
      <motion.div
        role="dialog"
        aria-label="Catatan guru"
        drag="y"
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose()
        }}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={soft}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 410,
          zIndex: 6,
          pointerEvents: 'auto',
          background: '#fff',
          borderRadius: '40px 40px 0 0',
          padding: '8px 56px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          onPointerDown={(e) => controls.start(e)}
          style={{ alignSelf: 'center', width: 120, height: 30, display: 'grid', placeItems: 'center', touchAction: 'none' }}
        >
          <div style={{ width: 56, height: 6, borderRadius: 3, background: 'rgba(27,42,78,.18)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ fontSize: 28, fontWeight: 700 }}>
            Catatan guru
            <span style={{ fontSize: 19, fontWeight: 500, color: 'var(--ink-2)', marginLeft: 14 }}>
              {sceneTitle} · {label}
            </span>
          </div>
        </div>
        <div role="tablist" style={{ display: 'flex', gap: 10 }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              className="tab"
              aria-selected={active === t.key}
              onClick={() => setTab(t.key)}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {t.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active + id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            style={{ fontSize: 28, lineHeight: 1.45, flex: 1, overflow: 'auto', margin: 0 }}
          >
            {notes[active] ?? 'Belum ada catatan.'}
          </motion.p>
        </AnimatePresence>
        <div style={{ fontSize: 16, color: 'var(--ink-2)' }}>Saran untuk guru. Sesuaikan dengan kelasmu.</div>
      </motion.div>
    </>
  )
}

interface PlayerProps {
  lesson: Lesson
  start?: number
  onExit: () => void
  onDone: () => void
}

export function Player({ lesson, start = 0, onExit, onDone }: PlayerProps) {
  const { scale, w } = useStage()
  const boxRef = useRef<HTMLDivElement>(null)
  const total = lesson.steps.length
  const portrait = usePortrait()
  const [i, setI] = useState(start)
  const iRef = useRef(start)
  const [sheet, setSheet] = useState(false)
  const [chrome, setChrome] = useState(true)
  const [hint, setHint] = useState(true)
  const idle = useRef<number | undefined>(undefined)
  const down = useRef<{ x: number; y: number } | null>(null)
  const engine = ENGINES[lesson.engine]
  const step = lesson.steps[i]

  const poke = useCallback(() => {
    setChrome(true)
    window.clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setChrome(false), 2800)
  }, [])

  useEffect(() => {
    poke()
    return () => window.clearTimeout(idle.current)
  }, [poke])

  const go = useCallback((n: number) => {
    iRef.current = n
    setI(n)
  }, [])

  const next = useCallback(() => {
    setHint(false)
    buzz()
    if (iRef.current >= total - 1) onDone()
    else go(iRef.current + 1)
  }, [go, onDone, total])

  const prev = useCallback(() => {
    buzz(4)
    if (iRef.current > 0) go(iRef.current - 1)
  }, [go])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'Escape') (sheet ? setSheet(false) : onExit())
      poke()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [next, prev, onExit, poke, sheet])

  useEffect(() => {
    type Lock = { release: () => Promise<void> }
    let lock: Lock | null = null
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<Lock> } }
    nav.wakeLock?.request('screen').then((l) => (lock = l)).catch(() => undefined)
    return () => {
      lock?.release().catch(() => undefined)
    }
  }, [])

  const sceneSteps = lesson.steps.filter((s) => s.scene === step.scene)
  const within = sceneSteps.findIndex((s) => s.id === step.id) + 1

  const chromeStyle = (extra: CSSProperties): CSSProperties => ({
    position: 'absolute',
    zIndex: 3,
    pointerEvents: chrome && !sheet ? 'auto' : 'none',
    ...extra,
  })

  return (
    <div className="player">
      <div
        className="zone"
        onPointerDown={(e) => {
          down.current = { x: e.clientX, y: e.clientY }
          poke()
        }}
        onPointerUp={(e) => {
          const d = down.current
          down.current = null
          if (!d || sheet) return
          const dx = e.clientX - d.x
          const dy = e.clientY - d.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) next()
            else prev()
          } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
            if (e.clientX / window.innerWidth < 0.3) prev()
            else next()
          }
        }}
      />

      <div className="stage" style={{ width: w, marginLeft: -w / 2, transform: `scale(${scale})` }}>
        {/* latar */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            right: -140,
            bottom: -180,
            width: 640,
            height: 640,
            borderRadius: '50%',
            background: 'var(--sun)',
            opacity: 0.3,
          }}
        />

        {/* progres ala Stories */}
        <div style={{ position: 'absolute', left: 48, right: 48, top: 20, display: 'flex', gap: 8, zIndex: 3 }} aria-hidden>
          {lesson.scenes.map((_, k) => {
            const frac = k < step.scene ? 1 : k === step.scene ? within / sceneSteps.length : 0
            return (
              <div key={k} style={{ flex: 1, height: 6, borderRadius: 3, background: 'rgba(27,42,78,.14)', overflow: 'hidden' }}>
                <motion.div
                  animate={{ scaleX: frac }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ height: '100%', background: INK, transformOrigin: 'left center' }}
                />
              </div>
            )
          })}
        </div>

        {/* panel karakter dengan kamera */}
        <div
          style={{
            position: 'absolute',
            left: 48,
            top: 56,
            width: 540,
            height: 608,
            borderRadius: 44,
            background: 'var(--panel)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <engine.Panel lesson={lesson} i={i} />
        </div>

        {/* konten kata */}
        <div
          style={{
            position: 'absolute',
            left: 640,
            top: 56,
            width: w - 640 - 48,
            height: 608,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 8px 20px 24px',
          }}
        >
          <div ref={boxRef} data-fitbox style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
            <AnimatePresence mode="wait" initial>
              <motion.div key={step.id} style={{ width: '100%' }} exit={{ opacity: 0, y: -24, transition: leave }}>
                <Fit boxRef={boxRef}>
                  <engine.Content lesson={lesson} i={i} />
                </Fit>
              </motion.div>
            </AnimatePresence>
          </div>
          <div data-pill>
            <engine.Footer lesson={lesson} i={i} />
          </div>
        </div>

        <div className="sr" aria-live="polite">
          {lessonLabel(lesson, i)}
        </div>

        {/* kontrol minimal */}
        <motion.button
          aria-label="Keluar dari presentasi"
          onClick={onExit}
          animate={{ opacity: chrome && !sheet ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          style={chromeStyle({
            right: 28,
            top: 34,
            width: 48,
            height: 48,
            borderRadius: 24,
            border: 0,
            background: '#fff',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          })}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
            <path d="M4 4l12 12M16 4L4 16" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </svg>
        </motion.button>

        <motion.button
          onClick={() => {
            setSheet(true)
            buzz(8)
          }}
          animate={{ opacity: chrome && !sheet ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          style={chromeStyle({
            left: '50%',
            marginLeft: -110,
            bottom: 4,
            width: 220,
            height: 44,
            borderRadius: 22,
            border: 0,
            background: '#fff',
            font: '600 18px var(--font-ui)',
            cursor: 'pointer',
          })}
        >
          Catatan guru
        </motion.button>

        {hint && (
          <motion.div
            aria-hidden
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              right: 36,
              bottom: 8,
              height: 44,
              padding: '0 20px',
              borderRadius: 22,
              background: INK,
              color: '#fff',
              font: '600 18px var(--font-ui)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              zIndex: 3,
            }}
          >
            Ketuk kanan untuk lanjut
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M6 3l6 6-6 6" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </motion.div>
        )}

        <AnimatePresence>{sheet && <Sheet id={step.id} label={lessonLabel(lesson, i)} sceneTitle={lesson.scenes[step.scene].title} notes={lessonNotes(lesson, i)} onClose={() => setSheet(false)} />}</AnimatePresence>
      </div>

      {portrait && (
        <div className="rotate">
          <motion.svg
            width="72"
            height="72"
            viewBox="0 0 72 72"
            animate={{ rotate: [0, 0, -90, -90, 0] }}
            transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.5, 0.8, 1], ease: 'easeInOut' }}
            aria-hidden
          >
            <rect x="22" y="10" width="28" height="52" rx="6" fill="none" stroke={INK} strokeWidth="4" />
            <circle cx="36" cy="55" r="2.5" fill={INK} />
          </motion.svg>
          Putar tablet ke mode landscape
          <button className="btn btn-ghost" onClick={onExit}>
            Kembali
          </button>
        </div>
      )}
    </div>
  )
}
