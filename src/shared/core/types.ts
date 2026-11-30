import type { ComponentType } from 'react'

/** Tingkat kelas. Struktur folder tidak berubah saat kelas baru ditambah: cukup tambah content/kelas-N.ts di tiap modul. */
export type GradeId = 1 | 2 | 3 | 4 | 5 | 6

export type SlideKind = 'fact' | 'number' | 'arabic' | 'list' | 'word' | 'table'

export interface Variant {
  label: string
  arabic: string
  latin: string
  arti: string
  source?: string
  extra?: string
}

export interface Slide {
  id: string
  scene: number
  kind: SlideKind
  heading?: string
  big?: string
  unit?: string
  lines?: string[]
  items?: string[]
  /** Baris tabel untuk kind 'table'. Baris pertama adalah judul kolom. */
  rows?: string[][]
  arabic?: string
  latin?: string
  arti?: string
  /** Versi bacaan lain. Versi pertama adalah isi arabic/latin/arti di atas. */
  variants?: Variant[]
  /** Kunci ilustrasi: "<awalan>:<bagian>:...". Awalan didaftarkan oleh modul lewat registry ilustrasi. */
  art: string
}

/** Catatan guru per scene. */
export interface Notes {
  skrip: string
  pemantik: string
  kesalahan: string
  aktivitas: string
}

/** Bagian tubuh pada engine "face". Ada di core supaya union Lesson tidak bergantung pada modul mana pun. */
export type PartId = 'head' | 'hair' | 'eye' | 'ear' | 'nose' | 'mouth' | 'cheek' | 'hand' | 'finger' | 'arm' | 'shoulder' | 'stomach' | 'leg' | 'foot' | 'toe'

export type FaceStepKind = 'hello' | 'word' | 'count'

export interface FaceStep {
  id: string
  scene: number
  kind: FaceStepKind
  part: PartId | null
  word?: string
  /** Kata dalam kalimat. Huruf di dalam [ ] disorot dan muncul terakhir. */
  sentence: string[]
  accent: number
  count?: number
  zoom?: number
  /** Terjemahan singkat, tampil kecil di bawah kalimat. */
  arti?: string
  /** Bila ada, panel kiri menampilkan ilustrasi ini, bukan karakter. */
  art?: string
  /** Kosong berarti memakai catatan scene. */
  notes?: Notes
}

export interface SceneDef {
  title: string
  /** Chip kosakata yang tampil di bawah selama scene ini (engine face). */
  chips?: string[]
  notes?: Partial<Notes>
}

interface LessonBase {
  id: string
  /** Tautan langsung (#hash atau #hash-N). Huruf kecil, tanpa tanda hubung, unik di seluruh aplikasi. */
  hash: string
  title: string
  desc: string
  goals: string[]
  chips: string[]
  chipsLabel: string
  scenes: SceneDef[]
  doneTitle: string
  thumb: string
}

export type Lesson =
  | (LessonBase & { engine: 'face'; steps: FaceStep[] })
  | (LessonBase & { engine: 'slide'; steps: Slide[] })

export type EngineId = Lesson['engine']

export interface Bab {
  id: string
  title: string
  desc: string
  lesson?: Lesson
}

/** Mata pelajaran untuk satu kelas, hasil olahan registry modul. */
export interface Subject {
  id: string
  name: string
  color: string
  Icon: ComponentType
  babs: Bab[]
}

/** Satu registrasi ilustrasi: awalan kunci art dan komponen yang menggambarnya. */
export interface ArtProps {
  a: string
  b?: string
  c?: string
  d?: string
}
export interface ArtEntry {
  prefixes: string[]
  Component: ComponentType<ArtProps>
}

/** Kontrak sebuah modul (mata pelajaran). Modul hanya boleh mengimpor dari shared. */
export interface ModuleDef {
  id: string
  name: string
  color: string
  Icon: ComponentType
  /** Bab per kelas. Kelas yang belum ada diisi nanti, tanpa mengubah struktur. */
  grades: Partial<Record<GradeId, Bab[]>>
  art: ArtEntry[]
  /** Engine penyaji milik modul ini (bila ada). Engine "slide" bawaan ada di features/player. */
  engines?: Partial<Record<EngineId, Engine>>
}

/** Satu engine menyajikan satu jenis pelajaran. Player memakai kontrak ini tanpa tahu isinya. */
export interface EngineProps {
  lesson: Lesson
  i: number
}
export interface Engine {
  /** Panel kiri: ilustrasi atau karakter. */
  Panel: ComponentType<EngineProps>
  /** Konten kata di sisi kanan. */
  Content: ComponentType<EngineProps>
  /** Baris bawah: chip kosakata atau penanda scene. */
  Footer: ComponentType<EngineProps>
  /** Gambar kecil di daftar bab. */
  Thumb: ComponentType<{ lesson: Lesson }>
}
