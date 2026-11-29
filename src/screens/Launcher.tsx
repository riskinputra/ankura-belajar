import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { KELAS } from '../face/data'
import { SUBJECTS, type Bab, type Lesson, type Subject } from '../content/content'
import { Art } from '../art/Art'
import { Mia } from '../face/Mia'
import { buzz, pop, soft } from '../lib/motion'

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

export function KelasScreen({ onPick }: { onPick: () => void }) {
  return (
    <main className="screen">
      <motion.h1 className="title" {...rise(0)}>
        Pilih kelas
      </motion.h1>
      <div className="grid-kelas">
        {KELAS.map((n, k) =>
          n === 1 ? (
            <motion.button
              key={n}
              className="tile tile-on"
              {...rise(k + 1)}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                buzz(8)
                onPick()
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

function IconInggris() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <path d="M10 14h44a6 6 0 016 6v20a6 6 0 01-6 6H30l-12 10V46h-8a6 6 0 01-6-6V20a6 6 0 016-6z" fill="#fff" />
      <text x="32" y="38" textAnchor="middle" fontFamily="Andika, sans-serif" fontWeight="700" fontSize="22" fill="#1B2A4E">
        Aa
      </text>
    </svg>
  )
}

function IconInformatika() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="40" width="9" height="14" rx="4" fill="#1B2A4E" />
      <rect x="21" y="30" width="9" height="24" rx="4" fill="#1B2A4E" />
      <rect x="34" y="20" width="9" height="34" rx="4" fill="#1B2A4E" />
      <rect x="47" y="8" width="9" height="46" rx="4" fill="#1B2A4E" opacity="0.35" />
    </svg>
  )
}

function IconPjok() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="24" fill="#fff" />
      <path d="M32 8v48M8 32h48M15 15c10 8 24 8 34 0M15 49c10-8 24-8 34 0" stroke="#1B2A4E" strokeWidth="3" fill="none" />
    </svg>
  )
}

function IconPai() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <path d="M40 8a24 24 0 1 0 14 40A20 20 0 1 1 40 8z" fill="#fff" />
      <path d="M48 14l2.6 6.4 6.4.6-4.9 4.2 1.6 6.3-5.7-3.6-5.7 3.6 1.6-6.3-4.9-4.2 6.4-.6z" fill="#FFC83D" />
    </svg>
  )
}

function IconPkn() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <path d="M32 6l7.4 15.6 17 2.2-12.4 11.8 3.1 16.9L32 44.4 17 52.5l3.1-16.9L7.6 23.8l17-2.2z" fill="#FFC83D" />
      <circle cx="32" cy="32" r="7" fill="#fff" />
    </svg>
  )
}

function IconIndonesia() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <path d="M8 14h20c4 0 4 3 4 3v36s0-3-4-3H8zM56 14H36c-4 0-4 3-4 3v36s0-3 4-3h20z" fill="#fff" />
      <path d="M14 24h12M14 32h12M38 24h12M38 32h12" stroke="#1B2A4E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function IconSeni() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <path d="M32 8C16 8 6 20 8 34c2 12 12 14 16 14 6 0 4-8 10-8 8 0 22 0 22-14C56 18 46 8 32 8z" fill="#fff" />
      <circle cx="22" cy="26" r="5" fill="#FF6A57" />
      <circle cx="34" cy="20" r="5" fill="#FFC83D" />
      <circle cx="45" cy="28" r="5" fill="#1FA38A" />
    </svg>
  )
}

function IconTahsin() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" />
      <text x="32" y="46" textAnchor="middle" fontFamily="Amiri, serif" fontWeight="700" fontSize="40" fill="#1B2A4E">ب</text>
      <circle cx="32" cy="52" r="3.5" fill="#FF6A57" />
    </svg>
  )
}

function IconMat() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" />
      <rect x="18" y="30" width="28" height="6" rx="3" fill="#FF6A57" />
      <circle cx="22" cy="19" r="4" fill="#1B2A4E" />
      <circle cx="32" cy="19" r="4" fill="#1B2A4E" />
      <circle cx="42" cy="19" r="4" fill="#1B2A4E" />
      <path d="M32 40l9 12H23z" fill="#1FA38A" />
    </svg>
  )
}

function IconArab() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="8" width="48" height="48" rx="12" fill="#fff" />
      <text x="32" y="44" textAnchor="middle" fontFamily="Amiri, serif" fontWeight="700" fontSize="34" fill="#1B2A4E">ع</text>
      <circle cx="32" cy="50" r="0" />
    </svg>
  )
}

const ICONS: Record<string, ReactNode> = {
  indonesia: <IconIndonesia />,
  senirupa: <IconSeni />,
  tahsin: <IconTahsin />,
  arab: <IconArab />,
  matematika: <IconMat />,
  pkn: <IconPkn />,
  pai: <IconPai />,
  inggris: <IconInggris />,
  informatika: <IconInformatika />,
  pjok: <IconPjok />,
}

export function MapelScreen({ onBack, onPick }: { onBack: () => void; onPick: (s: Subject) => void }) {
  return (
    <main className="screen">
      <div className="head">
        <Back onClick={onBack} />
        <div>
          <motion.h1 className="title" {...rise(0)}>
            Kelas 1
          </motion.h1>
          <p className="sub">Pilih mata pelajaran</p>
        </div>
      </div>
      <div className="cards">
        {SUBJECTS.map((it, k) => {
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
                {ICONS[it.id]}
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

function Thumb({ k }: { k: string }) {
  if (k === 'face') return <Mia part={null} stepKey="thumb" viewBox="70 70 260 300" />
  return <Art k={k} />
}

export function BabScreen({ subject, onBack, onStart }: { subject: Subject; onBack: () => void; onStart: (l: Lesson) => void }) {
  const [open, setOpen] = useState<Lesson | null>(null)
  return (
    <main className="screen">
      <div className="head">
        <Back onClick={onBack} />
        <div>
          <motion.h1 className="title" {...rise(0)}>
            {subject.name}
          </motion.h1>
          <p className="sub">Kelas 1</p>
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
            thumb={b.lesson ? <Thumb k={b.lesson.thumb} /> : null}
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
