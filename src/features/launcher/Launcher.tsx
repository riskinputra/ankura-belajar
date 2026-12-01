import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { GRADES, type Bab, type GradeId, type Lesson, type Subject } from '../../shared/core'
import { buzz, pop, soft } from '../../shared/lib/motion'
import { AVAILABLE_GRADES, ENGINES, subjectsFor } from '../../modules'

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button className="back" aria-label="Kembali" onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <path d="M15 4l-8 8 8 8" stroke="#1B2A4E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </button>
  )
}

function Chevron() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden style={{ marginLeft: 'auto', flex: 'none' }}>
      <path d="M10 5l9 9-9 9" stroke="#1B2A4E" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

const rise = (k: number) => ({
  initial: { opacity: 0, y: 24, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { ...pop, delay: 0.06 + k * 0.06 },
})

export function KelasScreen({ onPick }: { onPick: (grade: GradeId) => void }) {
  return (
    <main className="screen">
      <motion.h1 className="title" {...rise(0)}>
        Pilih kelas
      </motion.h1>
      <div className="grid-kelas">
        {GRADES.map((n, k) =>
          AVAILABLE_GRADES.includes(n) ? (
            <motion.button
              key={n}
              className="tile tile-on"
              {...rise(k + 1)}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                buzz(8)
                onPick(n)
              }}
            >
              <span className="num">{n}</span>
              <span className="lbl">Kelas</span>
            </motion.button>
          ) : (
            <motion.button key={n} className="tile tile-off" disabled {...rise(k + 1)}>
              <span className="num">{n}</span>
              <span className="pill">Segera</span>
            </motion.button>
          ),
        )}
      </div>
    </main>
  )
}

export function MapelScreen({ grade, onBack, onPick }: { grade: GradeId; onBack: () => void; onPick: (s: Subject) => void }) {
  return (
    <main className="screen screen-fit">
      <div className="head">
        <Back onClick={onBack} />
        <div>
          <motion.h1 className="title" {...rise(0)}>
            Kelas {grade}
          </motion.h1>
          <p className="sub">Pilih mata pelajaran</p>
        </div>
      </div>
      <div className="cards">
        {subjectsFor(grade).map((it, k) => {
          const on = it.babs.some((b) => b.lesson)
          return (
            <motion.button
              key={it.id}
              className={`card ${on ? 'on' : 'off'}`}
              disabled={!on}
              {...rise(k + 1)}
              whileTap={on ? { scale: 0.97 } : undefined}
              onClick={() => {
                buzz(8)
                onPick(it)
              }}
            >
              <span className="blob" style={{ background: it.color }}>
                <it.Icon />
              </span>
              <span className="name">{it.name}</span>
              {on ? <span className="meta">{it.babs.length} bab</span> : <span className="pill">Segera</span>}
            </motion.button>
          )
        })}
      </div>
    </main>
  )
}

function Persiapan({ lesson, onClose, onStart }: { lesson: Lesson; onClose: () => void; onStart: () => void }) {
  const controls = useDragControls()
  return (
    <>
      <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <div className="sheet-wrap">
        <motion.div
          className="sheet"
          role="dialog"
          aria-label="Persiapan pelajaran"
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
        >
          <div className="grab" onPointerDown={(e) => controls.start(e)} />
          <h2>{lesson.title}</h2>
          <div>
            <h3>Tujuan pembelajaran</h3>
            <ul>
              {lesson.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{lesson.chipsLabel}</h3>
            <div className="chips">
              {lesson.chips.map((v) => (
                <span className="chip" key={v}>
                  {v}
                </span>
              ))}
            </div>
          </div>
          <p className="sub">
            {lesson.scenes.length} scene, {lesson.steps.length} langkah
          </p>
          <button className="btn btn-coral" onClick={onStart}>
            Mulai presentasi
          </button>
        </motion.div>
      </div>
    </>
  )
}

function Row({ name, desc, on, thumb, order, onClick }: { name: string; desc: string; on: boolean; thumb: ReactNode; order: number; onClick?: () => void }) {
  return (
    <motion.button
      className={`row ${on ? 'on' : 'off'}`}
      disabled={!on}
      whileTap={on ? { scale: 0.98 } : undefined}
      onClick={onClick}
      {...rise(order)}
    >
      <span className={`thumb ${on ? '' : 'thumb-ph'}`}>{thumb}</span>
      <span>
        <span className="name" style={{ display: 'block' }}>
          {name}
        </span>
        <span className="desc" style={{ display: 'block' }}>
          {desc}
        </span>
      </span>
      {on ? <Chevron /> : <span className="pill" style={{ marginLeft: 'auto' }}>Segera</span>}
    </motion.button>
  )
}

function Thumb({ lesson }: { lesson: Lesson }) {
  const T = ENGINES[lesson.engine].Thumb
  return <T lesson={lesson} />
}

export function BabScreen({ grade, subject, onBack, onStart }: { grade: GradeId; subject: Subject; onBack: () => void; onStart: (l: Lesson) => void }) {
  const [open, setOpen] = useState<Lesson | null>(null)
  return (
    <main className="screen">
      <div className="head">
        <Back onClick={onBack} />
        <div>
          <motion.h1 className="title" {...rise(0)}>
            {subject.name}
          </motion.h1>
          <p className="sub">Kelas {grade}</p>
        </div>
      </div>
      <div className="rows">
        {subject.babs.map((b: Bab, k) => (
          <Row
            key={b.id}
            name={b.title}
            desc={b.desc}
            on={!!b.lesson}
            order={k + 1}
            thumb={b.lesson ? <Thumb lesson={b.lesson} /> : null}
            onClick={() => {
              buzz(8)
              if (b.lesson) setOpen(b.lesson)
            }}
          />
        ))}
      </div>
      <AnimatePresence>{open && <Persiapan lesson={open} onClose={() => setOpen(null)} onStart={() => onStart(open)} />}</AnimatePresence>
    </main>
  )
}
