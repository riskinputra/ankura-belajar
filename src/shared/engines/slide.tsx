import { useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import type { Engine, EngineProps, Slide } from '../core'
import { Art, ArtStage } from '../art-kit'
import { Arti } from '../ui/Arti'
import { Letters, Underline } from '../ui/Type'
import { buzz, pop } from '../lib/motion'
import { CORAL, INK, WORD_FONT } from '../design/tokens'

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

const slideOf = ({ lesson, i }: EngineProps): Slide | null => (lesson.engine === 'slide' ? lesson.steps[i] : null)

export const slideEngine: Engine = {
  Panel: (p) => {
    const s = slideOf(p)
    return s ? <ArtStage art={s.art} /> : null
  },
  Content: (p) => {
    const s = slideOf(p)
    return s ? <SlideContent s={s} /> : null
  },
  Footer: ({ lesson, i }) => (
    <div style={{ display: 'flex' }}>
      <span style={{ padding: '8px 20px', borderRadius: 999, background: INK, color: '#fff', fontSize: 22, fontWeight: 700, fontFamily: WORD_FONT }}>
        {lesson.scenes[lesson.steps[i].scene].title}
      </span>
    </div>
  ),
  Thumb: ({ lesson }) => <Art k={lesson.thumb} />,
}
