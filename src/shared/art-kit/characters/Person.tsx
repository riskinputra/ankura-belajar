import { Character, type CharAct, type CharId } from './Character'

export type Role = 'ayah' | 'ibu' | 'kakak' | 'adik' | 'girl' | 'kakek' | 'nenek' | 'paman' | 'bibi' | 'bayi'

interface RoleDef {
  id: CharId
  /** Tinggi relatif terhadap ayah = 1.08 (angka sama dengan Person lama supaya tata letak scene tetap). */
  h: number
  recolor?: Record<string, string>
}

/** Adik = kakak dengan baju kuning dan celana hijau-biru, supaya dua saudara tidak kembar. */
const ADIK: Record<string, string> = {
  '#FFFFFF': '#FFD25E', '#F7F5FC': '#FFE49A', '#D8DDF2': '#F2B93A',
  '#8883EA': '#2FB59A', '#6E61B8': '#1F8F7A',
  '#221830': '#5A3B2E', '#3F2D52': '#7A5444',
}

const ROLES: Record<Role, RoleDef> = {
  ayah: { id: 'father', h: 1.08 },
  ibu: { id: 'mother', h: 1.0 },
  kakak: { id: 'boy', h: 0.86 },
  adik: { id: 'boy', h: 0.68, recolor: ADIK },
  girl: { id: 'girl', h: 0.84 },
  kakek: { id: 'grandfather', h: 1.02 },
  nenek: { id: 'grandmother', h: 0.98 },
  paman: { id: 'uncle', h: 1.06 },
  bibi: { id: 'aunt', h: 1.0 },
  bayi: { id: 'baby', h: 0.5 },
}

const BASE_H = 164
const FOOT = 44
/** Batas bawah kaki di viewBox 400x500: tokoh selalu utuh, bayangan lantai tidak terpotong. */
const GROUND = 468

/** Skala besar (tokoh tunggal) diredam supaya tidak memenuhi panel; skala kecil (kelompok) tetap. */
const eff = (s: number) => (s <= 1.3 ? s : 1.3 + (s - 1.3) * 0.55)

/** (x, y) = titik tengah lama; kaki berada di y + 44 * tinggi, dibatasi GROUND. */
export function Person({ x, y, s = 1, role, act, delay }: { x: number; y: number; s?: number; role: Role; act?: CharAct; delay?: number }) {
  const r = ROLES[role]
  const foot = Math.min(y + FOOT * r.h * s, GROUND)
  return <Character id={r.id} x={x} y={foot} height={BASE_H * r.h * eff(s)} recolor={r.recolor} act={act} delay={delay} />
}

/* ---- benda: tinggi dasar sesuai ukuran di scene lama ---- */

interface PropP {
  x: number
  y: number
  s?: number
  act?: CharAct
  delay?: number
}

/** Titik (x, y) = tengah bawah benda. */
export const SoccerBall = ({ x, y, s = 1, act = 'still', delay }: PropP) => <Character id="soccer-ball" x={x} y={y} height={100 * s} act={act} delay={delay} />
export const Basketball = ({ x, y, s = 1, act = 'still', delay }: PropP) => <Character id="basketball" x={x} y={y} height={100 * s} act={act} delay={delay} />
export const Doll = ({ x, y, s = 1, act = 'still', delay }: PropP) => <Character id="doll" x={x} y={y} height={130 * s} act={act} delay={delay} />
export const ToyCar = ({ x, y, s = 1, act = 'still', delay }: PropP) => <Character id="toy-car" x={x} y={y} height={80 * s} act={act} delay={delay} />
