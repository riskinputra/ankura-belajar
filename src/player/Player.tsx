import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { Mia } from '../face/Mia'
import { Kid } from '../face/Kid'
import { Art } from '../art/Art'
import { PARTS, type Notes, type Step } from '../face/data'
import { lessonLabel, lessonNotes, type Lesson, type Slide } from '../content/content'
import { buzz, camera, leave, pop, soft } from '../lib/motion'

const INK = '#1B2A4E'
const CORAL = '#FF6A57'
const WORD_FONT = "var(--font-word)"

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

function camFor(step: Pick<Step, 'part'> & { zoom?: number }) {
  if (!step.part) return { fx: 200, fy: 250, zoom: 1 }
  const def = PARTS[step.part]
  return { fx: def.fx, fy: def.fy, zoom: step.zoom ?? def.zoom }
}

function Letters({ text, size, color }: { text: string; size: number; color: string }) {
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

function Token({ text, color, delay }: { text: string; color: string; delay: number }) {
  const parts = text.split(/(\[[^\]]+\])/).filter(Boolean)
  return (
    <motion.span
      initial={{ y: 40, opacity: 0, scale: 0.85 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ ...pop, delay }}
      style={{ display: 'inline-block', color }}
    >
      {parts.map((p, k) =>
        p.startsWith('[') ? (
          <motion.span
            key={k}
            initial={{ scale: 0, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ ...pop, delay: delay + 0.55 }}
            style={{ display: 'inline-block', color: CORAL }}
          >
            {p.slice(1, -1)}
          </motion.span>
        ) : (
          <span key={k}>{p}</span>
        ),
      )}
    </motion.span>
  )
}

function Sentence({ step, size, base = 0.35 }: { step: Step; size: number; base?: number }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: '0.32em',
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.15,
        fontFamily: WORD_FONT,
      }}
    >
      {step.sentence.map((t, k) => (
        <Token key={k} text={t} color={k === step.accent ? CORAL : INK} delay={base + k * 0.12} />
      ))}
    </div>
  )
}

function Underline() {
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

function Arti({ text, delay = 0.9, size = 28 }: { text?: string; delay?: number; size?: number }) {
  if (!text) return null
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...pop, delay }} style={{ fontSize: size, fontWeight: 500, color: 'rgba(27,42,78,.62)', fontFamily: WORD_FONT, lineHeight: 1.25 }}>
      {text}
    </motion.div>
  )
}

function StepContent({ step }: { step: Step }) {
  if (step.kind === 'hello') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', fontFamily: WORD_FONT, fontWeight: 700 }}>
        {step.sentence.map((t, k) => (
          <motion.div
            key={k}
            initial={{ y: 60, opacity: 0, scale: 0.85 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ ...pop, delay: 0.2 + k * 0.15 }}
            style={{ fontSize: 104, lineHeight: 1.04, color: k === step.accent ? CORAL : INK }}
          >
            {t}
          </motion.div>
        ))}
        <Arti text={step.arti} delay={0.2 + step.sentence.length * 0.15 + 0.3} size={32} />
      </div>
    )
  }
  if (step.kind === 'word') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontFamily: WORD_FONT }}>
        <Letters text={step.word ?? ''} size={(step.word?.length ?? 0) > 7 ? 100 : (step.word?.length ?? 0) > 5 ? 130 : 168} color={INK} />
        <Underline />
        <Sentence step={step} size={48} />
        <Arti text={step.arti} />
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: WORD_FONT }}>
      <motion.div
        initial={{ scale: 0, rotate: -14 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...pop, delay: 0.15 }}
        style={{ fontSize: 240, lineHeight: 1, fontWeight: 700, color: CORAL, transformOrigin: 'left center' }}
      >
        {step.count}
      </motion.div>
      <Sentence step={step} size={60} base={0.5} />
      <Arti text={step.arti} delay={1.1} />
    </div>
  )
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

function SlideContent({ s }: { s: Slide }) {
  const [vi, setVi] = useState(0)
  const [part, setPart] = useState(0)
  const col: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 18, fontFamily: WORD_FONT, width: '100%' }
  const rise = (d: number) => ({ initial: { y: 36, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { ...pop, delay: d } })
  const head = (size: number) =>
    s.heading ? (
      <motion.div {...rise(0.1)} style={{ fontSize: size, fontWeight: 700, lineHeight: 1.12, color: INK }}>
        {s.heading}
      </motion.div>
    ) : null
  const lines = (size: number, base: number) =>
    s.lines?.map((t, k) => (
      <motion.div key={k} {...rise(base + k * 0.14)} style={{ display: 'flex', gap: 16, alignItems: 'baseline', fontSize: size, lineHeight: 1.3, fontWeight: 500 }}>
        <span style={{ flex: 'none', width: 14, height: 14, borderRadius: 7, background: CORAL, transform: 'translateY(-4px)' }} />
        <span>{t}</span>
      </motion.div>
    ))

  if (s.kind === 'number') {
    return (
      <div style={col}>
        <div style={{ display: 'flex', alignItems: s.items ? 'center' : 'flex-start', flexDirection: s.items ? 'row' : 'column', gap: s.items ? 28 : 0 }}>
          <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...pop, delay: 0.1 }} style={{ display: 'flex', alignItems: 'baseline', gap: 20, transformOrigin: 'left center' }}>
            <span style={{ fontSize: s.items ? 150 : s.big && s.big.length > 2 ? 190 : 230, lineHeight: 1, fontWeight: 700, color: CORAL }}>{s.big}</span>
            {s.unit && <span style={{ fontSize: 52, fontWeight: 700 }}>{s.unit}</span>}
          </motion.div>
          {head(s.items ? 40 : 46)}
        </div>
        {s.items?.map((t, k) => (
          <motion.div key={k} {...rise(0.5 + k * 0.14)} style={{ fontSize: 32, fontWeight: 500 }}>
            {k + 1}. {t}
          </motion.div>
        ))}
        {lines(32, 0.4)}
      </div>
    )
  }
  if (s.kind === 'arabic') {
    const v = s.variants?.[vi]
    const arabic = v?.arabic || s.arabic
    const latin = v?.arabic ? v.latin : s.latin
    const arti = v?.arabic ? v.arti : s.arti
    const n = arabic?.length ?? 0
    const size = n > 55 ? 40 : n > 28 ? 52 : 68
    const split = n > 120
    return (
      <div style={{ ...col, gap: 14 }}>
        {head(n > 55 ? 26 : 30)}
        {s.variants && (
          <div role="tablist" aria-label="Versi bacaan" style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
            {s.variants.map((x, k) => (
              <button
                key={x.label}
                role="tab"
                className="tab"
                aria-selected={vi === k}
                onClick={(e) => {
                  e.currentTarget.blur()
                  setVi(k)
                  setPart(0)
                  buzz(6)
                }}
              >
                {x.label}
              </button>
            ))}
          </div>
        )}
        {split && (
          <div role="tablist" aria-label="Tampilan bacaan" style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
            {['Arab', 'Latin', 'Arti'].map((x, k) => (
              <button
                key={x}
                role="tab"
                className="tab"
                aria-selected={part === k}
                onClick={(e) => {
                  e.currentTarget.blur()
                  setPart(k)
                  buzz(6)
                }}
              >
                {x}
              </button>
            ))}
          </div>
        )}
        <div key={`${vi}-${split ? part : 'all'}`} style={{ ...col, gap: 14 }}>
          {(!split || part === 0) && (
          <motion.div
            {...rise(0.15)}
            lang="ar"
            dir="rtl"
            style={{ background: '#fff', borderRadius: 32, padding: n > 55 ? '14px 24px' : '22px 30px', fontFamily: "'Amiri', 'Noto Naskh Arabic', serif", fontSize: size, lineHeight: 1.7, textAlign: 'center', fontWeight: 700 }}
          >
            {arabic}
          </motion.div>
          )}
          {(!split || part === 1) && (
          <motion.div {...rise(0.3)} style={{ fontSize: split ? 27 : n > 55 ? 24 : 30, fontStyle: 'italic', color: CORAL, fontWeight: 600, lineHeight: 1.3 }}>
            {latin}
          </motion.div>
          )}
          {(!split || part === 2) && (
          <motion.div {...rise(0.45)} style={{ fontSize: split ? 28 : n > 55 ? 22 : 28, color: 'var(--ink-2)', lineHeight: 1.35 }}>
            Artinya: {arti}
            {v?.source && <span style={{ display: 'block', fontSize: 20, marginTop: 4 }}>({v.source})</span>}
            {v?.extra && <span style={{ display: 'block', fontSize: 20, marginTop: 4 }}>{v.extra}</span>}
          </motion.div>
          )}
        </div>
      </div>
    )
  }
  if (s.kind === 'word') {
    const n = (s.big ?? '').length
    return (
      <div style={{ ...col, gap: 12 }}>
        {head(30)}
        <Letters text={s.big ?? ''} size={n > 9 ? 84 : n > 6 ? 108 : n > 4 ? 140 : 168} color={INK} />
        <Underline />
        {s.lines?.map((t, k) => (
          <motion.div key={k} {...rise(0.45 + k * 0.16)} style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.2 }}>
            {t}
          </motion.div>
        ))}
        <Arti text={s.arti} delay={0.5 + (s.lines?.length ?? 0) * 0.16 + 0.2} />
      </div>
    )
  }
  if (s.kind === 'table') {
    const [hd, ...body] = s.rows ?? []
    const cols = hd?.length ?? 1
    const grid: CSSProperties = { display: 'grid', gridTemplateColumns: cols === 3 ? '1.2fr 0.8fr 1.4fr' : `repeat(${cols}, 1fr)`, columnGap: 18, alignItems: 'center' }
    return (
      <div style={{ ...col, gap: 10 }}>
        {head(44)}
        <div style={{ ...grid, fontSize: 20, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase', color: 'rgba(27,42,78,.55)', padding: '0 20px' }}>
          {hd?.map((t, k) => <span key={k}>{t}</span>)}
        </div>
        {body.map((r, k) => (
          <motion.div key={k} {...rise(0.25 + k * 0.1)} style={{ ...grid, background: '#fff', borderRadius: 20, padding: '10px 20px', fontSize: 30, fontWeight: 600, lineHeight: 1.2 }}>
            {r.map((t, j) => (
              <span key={j} style={{ color: j === 1 ? CORAL : INK, fontWeight: j === 1 ? 700 : 600 }}>{t}</span>
            ))}
          </motion.div>
        ))}
        <Arti text={s.arti} delay={0.4 + body.length * 0.1} size={24} />
      </div>
    )
  }
  if (s.kind === 'list') {
    const rows = (s.items ?? []).some((t) => t.length > 14)
    return (
      <div style={col}>
        {head(rows ? 42 : 48)}
        {lines(28, 0.3)}
        <div style={rows ? { display: 'flex', flexDirection: 'column', gap: 10 } : { display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {s.items?.map((t, k) => (
            <motion.div
              key={k}
              {...rise(0.4 + k * 0.12)}
              style={{ background: '#fff', borderRadius: rows ? 22 : 28, padding: rows ? '10px 20px' : '14px 26px', fontSize: rows ? 28 : 38, fontWeight: rows ? 600 : 700, display: 'flex', gap: 14, alignItems: 'center', lineHeight: 1.2 }}
            >
              <span style={{ flex: 'none', width: rows ? 34 : 40, height: rows ? 34 : 40, borderRadius: 20, background: CORAL, color: '#fff', display: 'grid', placeItems: 'center', fontSize: rows ? 20 : 24 }}>{k + 1}</span>
              {t}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div style={{ ...col, gap: 22 }}>
      {head((s.heading?.length ?? 0) > 22 ? 48 : 60)}
      {lines(34, 0.35)}
      <Arti text={s.arti} delay={0.35 + (s.lines?.length ?? 0) * 0.14 + 0.2} />
    </div>
  )
}

function ArtStage({ art }: { art: string }) {
  const group = art.startsWith('pose') ? 'pose' : art
  return (
    <AnimatePresence mode="wait" initial>
      <motion.div
        key={group}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: soft }}
        exit={{ opacity: 0, transition: leave }}
        style={{ height: '100%', aspectRatio: '4 / 5', flex: 'none' }}
      >
        <Art k={art} />
      </motion.div>
    </AnimatePresence>
  )
}

function Chips({ items, active }: { items: string[]; active: string | null }) {
  const idx = items.findIndex((v) => v === active)
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontFamily: WORD_FONT }}>
      {items.map((v, k) => {
        const on = k === idx
        const done = k < idx
        const st: CSSProperties = {
          padding: '8px 18px',
          borderRadius: 999,
          fontSize: 24,
          fontWeight: 700,
          border: `2px solid ${on ? INK : 'rgba(27,42,78,.22)'}`,
          background: on ? INK : 'transparent',
          color: on ? '#fff' : done ? INK : 'rgba(27,42,78,.5)',
        }
        return (
          <motion.span key={v} animate={{ scale: on ? 1.08 : 1 }} transition={pop} style={st}>
            {v}
          </motion.span>
        )
      })}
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
  const faceStep = lesson.engine === 'face' ? lesson.steps[i] : null
  const slide = lesson.engine === 'slide' ? lesson.steps[i] : null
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

  const fig = faceStep?.part ? PARTS[faceStep.part].fig : 'mia'
  const cam = faceStep?.art ? { fx: 200, fy: 250, zoom: 1 } : camFor(faceStep ?? { part: null })
  const xPct = 100 * (0.5 - (cam.zoom * cam.fx) / 400)
  const yPct = 100 * (0.5 - (cam.zoom * cam.fy) / 500)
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
          {faceStep?.art ? (
            <ArtStage art={faceStep.art} />
          ) : faceStep ? (
            <motion.div
              key={fig}
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ ...pop, delay: 0.1 }}
              style={{ height: '100%', aspectRatio: '4 / 5', flex: 'none' }}
            >
              <motion.div
                initial={false}
                animate={{ x: `${xPct}%`, y: `${yPct}%`, scale: cam.zoom }}
                transition={camera}
                style={{ width: '100%', height: '100%', transformOrigin: '0 0' }}
              >
                {fig === 'kid' ? <Kid part={faceStep.part} stepKey={faceStep.id} count={faceStep.count} /> : <Mia part={faceStep.part} stepKey={faceStep.id} count={faceStep.count} />}
              </motion.div>
            </motion.div>
          ) : (
            slide && <ArtStage art={slide.art} />
          )}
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
                <Fit boxRef={boxRef}>{faceStep ? <StepContent step={faceStep} /> : slide && <SlideContent s={slide} />}</Fit>
              </motion.div>
            </AnimatePresence>
          </div>
          <div data-pill>
          {faceStep ? (
            lesson.scenes[faceStep.scene].chips ? <Chips items={lesson.scenes[faceStep.scene].chips ?? []} active={faceStep.word ?? null} /> : <div style={{ height: 44 }} />
          ) : (
            <div style={{ display: 'flex' }}>
              <span style={{ padding: '8px 20px', borderRadius: 999, background: INK, color: '#fff', fontSize: 22, fontWeight: 700, fontFamily: WORD_FONT }}>
                {lesson.scenes[step.scene].title}
              </span>
            </div>
          )}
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
