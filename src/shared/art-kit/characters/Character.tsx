import { useId, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CHARACTERS } from './data'
import type { CharDef, PathDef } from './types'

/** Gerakan yang tersedia. Berkedip selalu ikut kecuali 'still'. Hindari gerak berulang yang mengalihkan perhatian anak: pakai seperlunya. */
export type CharAct = 'still' | 'blink' | 'nod' | 'sway' | 'hop' | 'bounce'

export type CharId = 'father' | 'mother' | 'grandfather' | 'grandmother' | 'uncle' | 'aunt' | 'boy' | 'girl' | 'baby' | 'soccer-ball' | 'basketball' | 'doll' | 'toy-car'

export interface CharacterProps {
  id: CharId
  /** Titik pijak: tengah bawah gambar (kaki atau dasar benda). */
  x: number
  y: number
  /** Tinggi gambar dalam satuan viewBox. */
  height: number
  /** Ganti warna: { '#8883EA': '#2FB59A' }. Kunci huruf besar. */
  recolor?: Record<string, string>
  act?: CharAct
  /** Detik, untuk menggeser fase gerak supaya dua tokoh tidak serempak. */
  delay?: number
  flip?: boolean
}

const hexMap = (m?: Record<string, string>) => (c?: string) => (c && m ? (m[c.toUpperCase()] ?? c) : c)

function PathEl({ p, i, recolor, clipIds, eye, blink, phase }: { p: PathDef; i: number; recolor: (c?: string) => string | undefined; clipIds: string[]; eye: boolean; blink: boolean; phase: number }) {
  const common = {
    d: p.d,
    fill: p.stroke && !p.fill ? 'none' : recolor(p.fill),
    stroke: recolor(p.stroke),
    strokeWidth: p.sw,
    strokeLinecap: p.cap,
    strokeLinejoin: p.join,
    strokeMiterlimit: p.miter,
    opacity: p.opacity,
    fillRule: p.evenodd ? ('evenodd' as const) : undefined,
    clipRule: p.evenodd ? ('evenodd' as const) : undefined,
  }
  const el =
    eye && blink ? (
      <motion.path
        key={i}
        {...common}
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{ duration: 4.6, times: [0, 0.9, 0.94, 0.98, 1], repeat: Infinity, delay: phase }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />
    ) : (
      <path key={i} {...common} />
    )
  return p.clip !== undefined ? (
    <g key={i} clipPath={`url(#${clipIds[p.clip]})`}>
      {el}
    </g>
  ) : (
    el
  )
}

/** Karakter atau benda dari data SVG berlapis (assets/characters, dibuat scripts/gen-characters.py). */
export function Character({ id, x, y, height, recolor, act = 'blink', delay = 0, flip = false }: CharacterProps) {
  const def: CharDef = CHARACTERS[id]
  const uid = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  const still = act === 'still' || !!reduce
  const rc = hexMap(recolor)
  const k = height / (def.bottom - def.top)
  const clipIds = def.clips.map((_, n) => `${uid}c${n}`)
  const [h0, h1] = def.head ?? [-1, -1]
  const eyes = new Set(def.eyes ?? [])
  const render = (from: number, to: number): ReactNode[] =>
    def.paths.slice(from, to + 1).map((p, n) => <PathEl key={from + n} p={p} i={from + n} recolor={rc as (c?: string) => string | undefined} clipIds={clipIds} eye={eyes.has(from + n)} blink={!still} phase={delay} />)

  const bodyEnd = def.head ? h0 - 1 : def.paths.length - 1
  const bodyAnim =
    still ? undefined
    : act === 'hop' ? { y: [0, -14, 0, 0], transition: { duration: 1.6, times: [0, 0.2, 0.4, 1], repeat: Infinity, delay, ease: 'easeOut' as const } }
    : act === 'bounce' ? { y: [0, -34, 0, -12, 0, 0], scaleY: [1, 1.03, 0.94, 1, 0.98, 1], transition: { duration: 1.8, times: [0, 0.25, 0.45, 0.6, 0.72, 1], repeat: Infinity, delay } }
    : act === 'sway' ? { rotate: [-1.6, 1.6, -1.6], transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' as const, delay } }
    : undefined
  const headAnim = !still && act === 'nod' ? { rotate: [0, 3.5, 0, -2, 0, 0], transition: { duration: 3.2, times: [0, 0.15, 0.3, 0.45, 0.6, 1], repeat: Infinity, delay } } : undefined
  const sx = flip ? -k : k

  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${k}) translate(${-def.cx} ${-def.bottom})`}>
      {def.clips.length > 0 && (
        <defs>
          {def.clips.map((d, n) => (
            <clipPath key={n} id={clipIds[n]}>
              <path d={d} />
            </clipPath>
          ))}
        </defs>
      )}
      {render(0, 0)}
      <motion.g animate={bodyAnim} style={{ transformBox: 'view-box', transformOrigin: `${def.cx}px ${def.bottom}px` }}>
        {render(1, bodyEnd)}
        {def.head && (
          <motion.g animate={headAnim} style={{ transformBox: 'view-box', transformOrigin: `${def.pivot?.[0]}px ${def.pivot?.[1]}px` }}>
            {render(h0, h1)}
          </motion.g>
        )}
      </motion.g>
    </g>
  )
}

/** Gambar sebagian path dari satu karakter (koordinat asli SVG). Dipakai Actor untuk merakit potongan badan. */
export function DefPaths({ id, idx, recolor, blink = false, phase = 0 }: { id: CharId; idx: number[]; recolor?: Record<string, string>; blink?: boolean; phase?: number }) {
  const def: CharDef = CHARACTERS[id]
  const uid = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  const clipIds = def.clips.map((_, n) => `${uid}c${n}`)
  const eyes = new Set(def.eyes ?? [])
  const rc = hexMap(recolor) as (c?: string) => string | undefined
  return (
    <>
      {def.clips.length > 0 && (
        <defs>
          {def.clips.map((d, n) => (
            <clipPath key={n} id={clipIds[n]}>
              <path d={d} />
            </clipPath>
          ))}
        </defs>
      )}
      {idx.map((i) => (
        <PathEl key={i} p={def.paths[i]} i={i} recolor={rc} clipIds={clipIds} eye={eyes.has(i)} blink={blink && !reduce} phase={phase} />
      ))}
    </>
  )
}

export const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, n) => a + n)
