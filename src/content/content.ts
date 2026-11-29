import { STEPS as FACE_STEPS, type Notes, type Step } from '../face/data'
import { SHOLAT, ADAM, NUH } from './pai'
import { ATURAN } from './pkn'
import { MOTHER_LESSON, PLAY_LESSON } from './english'
import { SINYAL_LESSON, BERPIKIR_LESSON } from './informatika'
import { MANIP_LESSON, KECIL_LESSON } from './pjok'
import { SEHAT_LESSON, BERLATIH_LESSON } from './indonesia'
import { ALAT_LESSON } from './senirupa'
import { KELUARGA_LESSON, BERMAIN_LESSON } from './arab'
import { HIJA_LESSON, HARAKAT_LESSON } from './tahsin'
import { KURANG_LESSON, BANGUN_LESSON } from './matematika'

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
  /** Kunci ilustrasi, lihat Art.tsx. Contoh: "pose:ruku", "adam:clay". */
  art: string
}

export interface SceneDef {
  title: string
  /** Chip kosakata yang tampil di bawah selama scene ini (engine face). */
  chips?: string[]
  notes?: Partial<Notes>
}

interface LessonBase {
  id: string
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
  | (LessonBase & { engine: 'face'; steps: Step[] })
  | (LessonBase & { engine: 'slide'; steps: Slide[] })

export interface Bab {
  id: string
  title: string
  desc: string
  lesson?: Lesson
}

export interface Subject {
  id: string
  name: string
  color: string
  babs: Bab[]
}

const FACE: Lesson = {
  id: 'face',
  hash: 'presentasi',
  engine: 'face',
  title: 'My Face and My Body',
  desc: 'Bagian tubuh, has dan have, jumlah benda',
  goals: [
    'Mengenal dan membedakan bagian tubuh dalam bahasa Inggris',
    'Memahami penggunaan has dan have',
    'Memahami jumlah benda secara sederhana, misalnya I have two eyes',
    'Menguasai kosakata bab ini',
  ],
  chips: ['face', 'body', 'have', 'has', 'eyes', 'teeth', 'see', 'hear', 'smell', 'eat', 'speak', 'walk', 'run', 'hurt'],
  chipsLabel: 'Kosakata',
  scenes: [
    {
      title: 'Hello',
      notes: { skrip: 'Lambaikan tangan, sebut "Hello! I am ..." lalu beri giliran anak memperkenalkan diri.', pemantik: 'Siapa namamu? Bisa bilang "I am ..."?', kesalahan: 'Anak hanya menyebut nama. Contohkan lagi kalimat lengkapnya pelan-pelan.', aktivitas: 'Bergiliran memperkenalkan diri sambil melambai.' },
    },
    {
      title: 'Face',
      chips: ['head', 'eye', 'ear', 'nose', 'mouth', 'hair', 'cheek'],
      notes: { skrip: 'Tunjuk bagian wajahmu sendiri: "This is my ...". Anak menunjuk dan mengulang.', pemantik: 'Bisa tunjuk hidung Mia? Hidungmu di mana?', kesalahan: 'Tertukar mulut dan hidung. Dekatkan jari ke bagian itu sambil mengucapkannya.', aktivitas: 'Simon says: Touch your nose!' },
    },
    {
      title: 'Body',
      chips: ['hand', 'finger', 'arm', 'shoulder', 'stomach', 'leg', 'foot', 'toe'],
      notes: { skrip: 'Sentuh tubuhmu sendiri sambil berkata "This is my ...". Minta anak menirukan.', pemantik: 'Apa bedanya hand dan finger? Foot dan toe?', kesalahan: 'Leg dan foot sering tertukar. Tunjuk paha-betis untuk leg, telapak untuk foot.', aktivitas: 'Simon says: Touch your shoulder! Touch your toe!' },
    },
    {
      title: 'Have / Has',
      notes: { skrip: 'Ucapkan "I have ...", lalu "She has ...". Kelompokkan kata ganti: I, you, we, they memakai have; he, she, it memakai has.', pemantik: 'Kalau kita bicara tentang Mia, pakai have atau has?', kesalahan: '"She have long hair." Ingatkan: she, he, it selalu pasangannya has.', aktivitas: 'Anak berdiri bila kata ganti memakai have, duduk bila memakai has.' },
    },
    {
      title: 'Quantity',
      notes: { skrip: 'Tunjuk benda lalu hitung bersama: "one, two". Tunjuk huruf s yang muncul pada benda lebih dari satu.', pemantik: 'Mana yang jumlahnya satu, mana yang dua?', kesalahan: '"two foot" atau "two tooths". Foot jadi feet dan tooth jadi teeth, tidak memakai s.', aktivitas: 'Hitung mata, telinga, tangan, dan kaki di depan cermin.' },
    },
    {
      title: 'More words',
      chips: ['see', 'hear', 'smell', 'eat', 'speak', 'walk', 'run', 'hurt'],
      notes: { skrip: 'Peragakan tiap kata: see (menunjuk mata), hear (tangan di telinga), run (berlari di tempat).', pemantik: 'Kita melihat dengan apa? Kita mendengar dengan apa?', kesalahan: 'Walk dan run tertukar. Peragakan dengan kecepatan berbeda.', aktivitas: 'Permainan gerak: guru menyebut kata, anak memperagakan.' },
    },
  ],
  doneTitle: 'Great job!',
  thumb: 'face',
  steps: FACE_STEPS,
}

export const SUBJECTS: Subject[] = [
  {
    id: 'arab',
    name: 'Bahasa Arab',
    color: '#C9783A',
    babs: [
      { id: 'keluargaku', title: 'Keluargaku', desc: KELUARGA_LESSON.desc, lesson: KELUARGA_LESSON },
      { id: 'bermain', title: 'Ayo Kita Bermain', desc: BERMAIN_LESSON.desc, lesson: BERMAIN_LESSON },
    ],
  },
  {
    id: 'tahsin',
    name: 'Tahsin',
    color: '#2E9E6B',
    babs: [
      { id: 'hijaiyyah', title: 'Huruf Hijaiyyah', desc: HIJA_LESSON.desc, lesson: HIJA_LESSON },
      { id: 'harakat', title: 'Mengenal Harakat', desc: HARAKAT_LESSON.desc, lesson: HARAKAT_LESSON },
    ],
  },
  {
    id: 'matematika',
    name: 'Matematika',
    color: '#3F7FB8',
    babs: [
      { id: 'kurang', title: 'Pengurangan sampai 10', desc: KURANG_LESSON.desc, lesson: KURANG_LESSON },
      { id: 'bangundatar', title: 'Bangun Datar', desc: BANGUN_LESSON.desc, lesson: BANGUN_LESSON },
    ],
  },
  {
    id: 'pai',
    name: 'Pendidikan Agama Islam',
    color: '#1FA38A',
    babs: [
      { id: 'sholat', title: 'Sholat', desc: 'Nama dan rakaat, gerakan, dan bacaan shalat', lesson: SHOLAT },
      { id: 'adam', title: 'Kisah Nabi Adam', desc: 'Penciptaan Adam, Iblis, Hawa, dan pohon khuldi', lesson: ADAM },
      { id: 'nuh', title: 'Kisah Nabi Nuh', desc: 'Dakwah 950 tahun, kaum yang menolak, dan bahtera', lesson: NUH },
    ],
  },
  {
    id: 'pkn',
    name: 'Pendidikan Pancasila',
    color: '#8E6CE0',
    babs: [{ id: 'aturan', title: 'Aturan di Lingkungan Keluarga', desc: ATURAN.desc, lesson: ATURAN }],
  },
  {
    id: 'inggris',
    name: 'Bahasa Inggris',
    color: '#FF6A57',
    babs: [
      { id: 'face', title: 'My Face and My Body', desc: FACE.desc, lesson: FACE },
      { id: 'mother', title: 'My Mother Is Kind', desc: MOTHER_LESSON.desc, lesson: MOTHER_LESSON },
      { id: 'play', title: "Let's Play", desc: PLAY_LESSON.desc, lesson: PLAY_LESSON },
    ],
  },
  {
    id: 'indonesia',
    name: 'Bahasa Indonesia',
    color: '#E8634F',
    babs: [
      { id: 'sehat', title: 'Aku Menjaga Kesehatan', desc: SEHAT_LESSON.desc, lesson: SEHAT_LESSON },
      { id: 'berlatih', title: 'Berlatih Supaya Bisa', desc: BERLATIH_LESSON.desc, lesson: BERLATIH_LESSON },
    ],
  },
  {
    id: 'senirupa',
    name: 'Seni Rupa',
    color: '#B58AE0',
    babs: [{ id: 'alat', title: 'Alat dan Bahan di Sekitar Kita', desc: ALAT_LESSON.desc, lesson: ALAT_LESSON }],
  },
  {
    id: 'informatika',
    name: 'Informatika',
    color: '#FFC83D',
    babs: [
      { id: 'sinyal', title: 'Aku Mengenal Sinyal Komunikasi', desc: SINYAL_LESSON.desc, lesson: SINYAL_LESSON },
      { id: 'berpikir', title: 'Aku Berpikir', desc: BERPIKIR_LESSON.desc, lesson: BERPIKIR_LESSON },
    ],
  },
  {
    id: 'pjok',
    name: 'PJOK',
    color: '#6C8CE8',
    babs: [
      { id: 'manipulatif', title: 'Gerak Manipulatif', desc: MANIP_LESSON.desc, lesson: MANIP_LESSON },
      { id: 'bola-kecil', title: 'Permainan Bola Kecil', desc: KECIL_LESSON.desc, lesson: KECIL_LESSON },
    ],
  },
]

export const LESSONS: Lesson[] = SUBJECTS.flatMap((s) => s.babs.flatMap((b) => (b.lesson ? [b.lesson] : [])))

export function lessonLabel(lesson: Lesson, i: number): string {
  if (lesson.engine === 'face') return lesson.steps[i].sentence.join(' ').replace(/[[\]]/g, '')
  const s = lesson.steps[i]
  return s.heading ?? s.latin ?? s.big ?? ''
}

export function lessonNotes(lesson: Lesson, i: number): Partial<Notes> {
  if (lesson.engine === 'face') return lesson.steps[i].notes ?? lesson.scenes?.[lesson.steps[i].scene]?.notes ?? {}
  return lesson.scenes[lesson.steps[i].scene].notes ?? {}
}
