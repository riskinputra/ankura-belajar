export interface PathDef {
  d: string
  fill?: string
  stroke?: string
  sw?: number
  cap?: 'butt' | 'round' | 'square'
  join?: 'miter' | 'round' | 'bevel'
  miter?: number
  opacity?: number
  evenodd?: boolean
  /** Indeks ke CharDef.clips: path dipotong oleh bentuk itu. */
  clip?: number
}

export interface CharDef {
  w: number
  h: number
  /** Titik tengah bayangan lantai: jangkar kaki. */
  cx: number
  bottom: number
  /** Batas atas, kiri, kanan dari isi gambar (tanpa bayangan). */
  top: number
  left: number
  right: number
  clips: string[]
  paths: PathDef[]
  /** Rentang indeks path kepala [awal, akhir], indeks path mata, titik putar leher. Tidak ada pada benda. */
  head?: [number, number]
  eyes?: number[]
  pivot?: [number, number]
  /** Potongan berpose untuk Actor: indeks path, sendi, sudut alami (derajat), panjang sendi ke ujung. */
  rig?: Record<string, { idx: number[]; box: [number, number, number, number]; pivot?: [number, number]; nat?: number; len?: number }>
}
