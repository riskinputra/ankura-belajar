import { type CSSProperties } from 'react'
import { motion } from 'motion/react'
import type { Engine, EngineProps, FaceStep } from '../../../shared/core'
import { ArtStage } from '../../../shared/art-kit'
import { Arti } from '../../../shared/ui/Arti'
import { Letters, Underline } from '../../../shared/ui/Type'
import { camera, pop } from '../../../shared/lib/motion'
import { CORAL, INK, WORD_FONT } from '../../../shared/design/tokens'
import { Kid } from './Kid'
import { Mia } from './Mia'
import { PARTS } from './data'

function camFor(step: Pick<FaceStep, 'part'> & { zoom?: number }) {
  if (!step.part) return { fx: 200, fy: 250, zoom: 1 }
  const def = PARTS[step.part]
  return { fx: def.fx, fy: def.fy, zoom: step.zoom ?? def.zoom }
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

function Sentence({ step, size, base = 0.35 }: { step: FaceStep; size: number; base?: number }) {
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

function StepContent({ step }: { step: FaceStep }) {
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

const faceOf = ({ lesson, i }: EngineProps): FaceStep | null => (lesson.engine === 'face' ? lesson.steps[i] : null)

function FacePanel({ step }: { step: FaceStep }) {
  if (step.art) return <ArtStage art={step.art} />
  const fig = step.part ? PARTS[step.part].fig : 'mia'
  const cam = camFor(step)
  const xPct = 100 * (0.5 - (cam.zoom * cam.fx) / 400)
  const yPct = 100 * (0.5 - (cam.zoom * cam.fy) / 500)
  return (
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
        {fig === 'kid' ? <Kid part={step.part} stepKey={step.id} count={step.count} /> : <Mia part={step.part} stepKey={step.id} count={step.count} />}
      </motion.div>
    </motion.div>
  )
}

export const faceEngine: Engine = {
  Panel: (p) => {
    const s = faceOf(p)
    return s ? <FacePanel step={s} /> : null
  },
  Content: (p) => {
    const s = faceOf(p)
    return s ? <StepContent step={s} /> : null
  },
  Footer: (p) => {
    const s = faceOf(p)
    if (!s) return null
    const chips = p.lesson.scenes[s.scene].chips
    return chips ? <Chips items={chips} active={s.word ?? null} /> : <div style={{ height: 44 }} />
  },
  Thumb: () => <Mia part={null} stepKey="thumb" viewBox="70 70 260 300" />,
}
