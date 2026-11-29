export type PartId = 'head' | 'hair' | 'eye' | 'ear' | 'nose' | 'mouth' | 'cheek' | 'hand' | 'finger' | 'arm' | 'shoulder' | 'stomach' | 'leg' | 'foot' | 'toe'

export interface Ring {
  cx: number
  cy: number
  rx: number
  ry: number
  rot?: number
}

export interface PartDef {
  fig: 'mia' | 'kid'
  rings: Ring[]
  fx: number
  fy: number
  zoom: number
}

// Koordinat dalam viewBox karakter 400 x 500.
export const PARTS: Record<PartId, PartDef> = {
  head: { fig: 'mia', rings: [{ cx: 200, cy: 215, rx: 122, ry: 150 }], fx: 200, fy: 225, zoom: 1.15 },
  hair: { fig: 'mia', rings: [{ cx: 200, cy: 122, rx: 108, ry: 44 }], fx: 200, fy: 150, zoom: 1.6 },
  eye: { fig: 'mia', rings: [{ cx: 150, cy: 235, rx: 34, ry: 38 }, { cx: 250, cy: 235, rx: 34, ry: 38 }], fx: 200, fy: 235, zoom: 2.1 },
  ear: { fig: 'mia', rings: [{ cx: 92, cy: 247, rx: 30, ry: 34 }, { cx: 308, cy: 247, rx: 30, ry: 34 }], fx: 200, fy: 250, zoom: 1.3 },
  nose: { fig: 'mia', rings: [{ cx: 200, cy: 282, rx: 28, ry: 28 }], fx: 200, fy: 282, zoom: 2.6 },
  mouth: { fig: 'mia', rings: [{ cx: 200, cy: 336, rx: 46, ry: 28 }], fx: 200, fy: 332, zoom: 2.6 },
  cheek: { fig: 'mia', rings: [{ cx: 122, cy: 285, rx: 26, ry: 26 }, { cx: 278, cy: 285, rx: 26, ry: 26 }], fx: 200, fy: 285, zoom: 1.7 },
  // Tubuh penuh (Kid), viewBox 400 x 500.
  hand: { fig: 'kid', rings: [{ cx: 98, cy: 322, rx: 32, ry: 40 }, { cx: 302, cy: 322, rx: 32, ry: 40 }], fx: 200, fy: 322, zoom: 1.5 },
  finger: { fig: 'kid', rings: [{ cx: 302, cy: 334, rx: 30, ry: 24 }], fx: 302, fy: 334, zoom: 3.2 },
  arm: { fig: 'kid', rings: [{ cx: 128, cy: 232, rx: 24, ry: 66, rot: 18 }, { cx: 272, cy: 232, rx: 24, ry: 66, rot: -18 }], fx: 200, fy: 232, zoom: 1.5 },
  shoulder: { fig: 'kid', rings: [{ cx: 150, cy: 178, rx: 34, ry: 28 }, { cx: 250, cy: 178, rx: 34, ry: 28 }], fx: 200, fy: 178, zoom: 2.0 },
  stomach: { fig: 'kid', rings: [{ cx: 200, cy: 262, rx: 52, ry: 44 }], fx: 200, fy: 262, zoom: 2.4 },
  leg: { fig: 'kid', rings: [{ cx: 172, cy: 372, rx: 34, ry: 84 }, { cx: 228, cy: 372, rx: 34, ry: 84 }], fx: 200, fy: 372, zoom: 1.7 },
  foot: { fig: 'kid', rings: [{ cx: 172, cy: 452, rx: 44, ry: 30 }, { cx: 228, cy: 452, rx: 44, ry: 30 }], fx: 200, fy: 450, zoom: 2.3 },
  toe: { fig: 'kid', rings: [{ cx: 172, cy: 462, rx: 36, ry: 14 }], fx: 172, fy: 458, zoom: 4 },
}

export const VOCAB: PartId[] = ['eye', 'ear', 'nose', 'mouth', 'hair']

export interface Notes {
  skrip: string
  pemantik: string
  kesalahan: string
  aktivitas: string
}

export type StepKind = 'hello' | 'word' | 'count'

export interface Step {
  id: string
  scene: number
  kind: StepKind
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

export const SCENES = [
  { id: 'hello', title: 'Hello' },
  { id: 'face', title: 'Face' },
  { id: 'quantity', title: 'Quantity' },
]

const BASE: Step[] = [
  {
    id: 'hello',
    scene: 0,
    kind: 'hello',
    part: null,
    sentence: ['Hello!', 'I am', 'Mia.'],
    accent: 2,
    notes: {
      skrip: 'Lambaikan tangan: "Hello! I am Mia." Lalu perkenalkan dirimu: "I am ..." dan beri anak giliran.',
      pemantik: 'Siapa namamu? Bisa bilang "I am ..."?',
      kesalahan: 'Anak hanya menyebut nama tanpa "I am". Tidak apa-apa, contohkan lagi pelan-pelan.',
      aktivitas: 'Bergiliran memperkenalkan diri sambil melambai.',
    },
  },
  {
    id: 'eye',
    scene: 1,
    kind: 'word',
    part: 'eye',
    word: 'eye',
    sentence: ['This is my', 'eye.'],
    accent: 1,
    notes: {
      skrip: 'Tunjuk matamu: "This is my eye." Minta anak menunjuk matanya dan mengulang.',
      pemantik: 'Ada berapa mata di wajah Mia?',
      kesalahan: 'Anak menyebut "eye" untuk kedua mata sekaligus. Wajar, bentuk jamak dibahas di scene Quantity.',
      aktivitas: 'Tutup satu mata, buka lagi, sambil menyebut "eye".',
    },
  },
  {
    id: 'ear',
    scene: 1,
    kind: 'word',
    part: 'ear',
    word: 'ear',
    sentence: ['This is my', 'ear.'],
    accent: 1,
    notes: {
      skrip: 'Pegang telingamu: "This is my ear." Ulangi bersama dengan suara pelan lalu keras.',
      pemantik: 'Apa yang kita lakukan dengan telinga?',
      kesalahan: 'Bunyi "ear" terdengar panjang. Ucapkan pelan dan minta anak memperhatikan bibirmu.',
      aktivitas: 'Tutup telinga, lalu buka sambil menyebut "ear".',
    },
  },
  {
    id: 'nose',
    scene: 1,
    kind: 'word',
    part: 'nose',
    word: 'nose',
    sentence: ['This is my', 'nose.'],
    accent: 1,
    notes: {
      skrip: 'Tunjuk hidungmu: "This is my nose." Beri jeda, lalu minta anak mengulang.',
      pemantik: 'Bisa tunjuk hidung Mia? Hidungmu sendiri di mana?',
      kesalahan: 'Anak menunjuk mulut saat mendengar "nose". Dekatkan jari ke hidung sambil mengucapkannya.',
      aktivitas: 'Permainan "Simon says": Touch your nose!',
    },
  },
  {
    id: 'mouth',
    scene: 1,
    kind: 'word',
    part: 'mouth',
    word: 'mouth',
    sentence: ['This is my', 'mouth.'],
    accent: 1,
    notes: {
      skrip: 'Tunjuk mulutmu: "This is my mouth." Peragakan bunyi "th" di akhir kata.',
      pemantik: 'Apa saja yang bisa dilakukan mulut?',
      kesalahan: 'Bunyi "th" sulit. Contohkan lidah di antara gigi dan beri waktu mencoba.',
      aktivitas: 'Buka dan tutup mulut sambil menyebut kata.',
    },
  },
  {
    id: 'hair',
    scene: 1,
    kind: 'word',
    part: 'hair',
    word: 'hair',
    sentence: ['This is my', 'hair.'],
    accent: 1,
    notes: {
      skrip: 'Sentuh rambutmu: "This is my hair." Minta anak menyentuh rambutnya.',
      pemantik: 'Rambut Mia panjang atau pendek?',
      kesalahan: 'Anak menyebut "hair" untuk seluruh kepala. Tunjuk bagian rambutnya saja.',
      aktivitas: 'Sentuh rambut, lalu sebut "hair".',
    },
  },
  {
    id: 'q-eyes',
    scene: 4,
    kind: 'count',
    part: 'eye',
    sentence: ['I have', 'two', 'eye[s].'],
    accent: 1,
    count: 2,
    zoom: 1.9,
    notes: {
      skrip: 'Tunjuk kedua matamu: "I have two eyes." Hitung bersama: one, two.',
      pemantik: 'Berapa mata yang kamu punya?',
      kesalahan: 'Lupa menambah "s": "two eye". Tunjuk huruf s yang muncul di layar.',
      aktivitas: 'Hitung mata, telinga, dan hidung di depan cermin.',
    },
  },
  {
    id: 'q-nose',
    scene: 4,
    kind: 'count',
    part: 'nose',
    sentence: ['I have', 'one', 'nose.'],
    accent: 1,
    count: 1,
    zoom: 2.2,
    notes: {
      skrip: 'Tunjuk hidungmu: "I have one nose." Perhatikan tidak ada "s" untuk satu benda.',
      pemantik: 'Berapa hidung yang kamu punya?',
      kesalahan: 'Menambah "s" pada satu benda: "one noses".',
      aktivitas: 'Tebak jumlah: tunjuk bagian tubuh, anak menjawab "one" atau "two".',
    },
  },
  {
    id: 'q-ears',
    scene: 4,
    kind: 'count',
    part: 'ear',
    sentence: ['I have', 'two', 'ear[s].'],
    accent: 1,
    count: 2,
    zoom: 1.3,
    notes: {
      skrip: 'Pegang kedua telingamu: "I have two ears." Hitung bersama: one, two.',
      pemantik: 'Mana yang jumlahnya satu, mana yang dua?',
      kesalahan: 'Anak menyebut "two ear". Ulangi dengan menekankan bunyi "s".',
      aktivitas: 'Kelompokkan: bagian tubuh yang satu di kiri, yang dua di kanan.',
    },
  },
]

const ARTI: Record<string, string> = {
  hello: 'Halo! Aku Mia.',
  eye: 'Ini mataku.',
  ear: 'Ini telingaku.',
  nose: 'Ini hidungku.',
  mouth: 'Ini mulutku.',
  hair: 'Ini rambutku.',
  'q-eyes': 'Aku punya dua mata.',
  'q-nose': 'Aku punya satu hidung.',
  'q-ears': 'Aku punya dua telinga.',
}

const w = (id: string, scene: number, part: PartId | null, word: string, sentence: string[], arti: string, extra: Partial<Step> = {}): Step => ({
  id,
  scene,
  kind: 'word',
  part,
  word,
  sentence,
  accent: sentence.length - 1,
  arti,
  ...extra,
})

const hh = (id: string, part: PartId, sentence: string[], arti: string, zoom?: number): Step => ({
  id,
  scene: 3,
  kind: 'hello',
  part,
  sentence,
  accent: 1,
  arti,
  zoom,
})

const EXTRA: Step[] = [
  // Face
  w('head', 1, 'head', 'head', ['This is my', 'head.'], 'Ini kepalaku.'),
  w('cheek', 1, 'cheek', 'cheek', ['This is my', 'cheek.'], 'Ini pipiku.'),
  // Body
  w('hand', 2, 'hand', 'hand', ['This is my', 'hand.'], 'Ini tanganku.'),
  w('finger', 2, 'finger', 'finger', ['This is my', 'finger.'], 'Ini jariku.'),
  w('arm', 2, 'arm', 'arm', ['This is my', 'arm.'], 'Ini lenganku.'),
  w('shoulder', 2, 'shoulder', 'shoulder', ['This is my', 'shoulder.'], 'Ini bahuku.'),
  w('stomach', 2, 'stomach', 'stomach', ['This is my', 'stomach.'], 'Ini perutku.'),
  w('leg', 2, 'leg', 'leg', ['This is my', 'leg.'], 'Ini kakiku (tungkai).'),
  w('foot', 2, 'foot', 'foot', ['This is my', 'foot.'], 'Ini telapak kakiku.'),
  w('toe', 2, 'toe', 'toe', ['This is my', 'toe.'], 'Ini jari kakiku.'),
  // Have dan has
  w('rule-have', 3, null, 'have', ['I, you, we, they', 'have.'], 'I, you, we, they memakai have.', { art: 'eng:havehas' }),
  w('rule-has', 3, null, 'has', ['He, she, it', 'has.'], 'He, she, it memakai has.', { art: 'eng:havehas' }),
  hh('hh-i', 'nose', ['I', 'have', 'a nose.'], 'Aku punya sebuah hidung.', 2.2),
  hh('hh-you', 'ear', ['You', 'have', 'two ears.'], 'Kamu punya dua telinga.'),
  hh('hh-we', 'hand', ['We', 'have', 'two hands.'], 'Kita punya dua tangan.'),
  hh('hh-they', 'foot', ['They', 'have', 'two feet.'], 'Mereka punya dua kaki.'),
  hh('hh-he', 'mouth', ['He', 'has', 'a mouth.'], 'Dia (laki-laki) punya sebuah mulut.'),
  hh('hh-she', 'hair', ['She', 'has', 'long hair.'], 'Dia (perempuan) punya rambut panjang.'),
  // Quantity tambahan
  { id: 'q-hands', scene: 4, kind: 'count', part: 'hand', sentence: ['I have', 'two', 'hand[s].'], accent: 1, count: 2, arti: 'Aku punya dua tangan.' },
  { id: 'q-feet', scene: 4, kind: 'count', part: 'foot', sentence: ['I have', 'two', 'feet.'], accent: 1, count: 2, arti: 'Satu foot, dua feet. Tidak memakai s.' },
  { id: 'q-tooth', scene: 4, kind: 'count', part: null, art: 'eng:tooth:one', sentence: ['I have', 'one', 'tooth.'], accent: 1, count: 1, arti: 'Satu gigi.' },
  { id: 'q-teeth', scene: 4, kind: 'count', part: null, art: 'eng:tooth:many', sentence: ['I have', 'two', 'teeth.'], accent: 1, count: 2, arti: 'Dua gigi. Tooth jadi teeth.' },
  // Kosakata tambahan
  w('v-see', 5, 'eye', 'see', ['I see with my', 'eyes.'], 'Aku melihat dengan mataku.'),
  w('v-hear', 5, 'ear', 'hear', ['I hear with my', 'ears.'], 'Aku mendengar dengan telingaku.'),
  w('v-smell', 5, 'nose', 'smell', ['I smell with my', 'nose.'], 'Aku mencium dengan hidungku.'),
  w('v-eat', 5, 'mouth', 'eat', ['I eat with my', 'mouth.'], 'Aku makan dengan mulutku.'),
  w('v-speak', 5, 'mouth', 'speak', ['I speak with my', 'mouth.'], 'Aku berbicara dengan mulutku.'),
  w('v-walk', 5, 'leg', 'walk', ['I walk with my', 'legs.'], 'Aku berjalan dengan kakiku.'),
  w('v-run', 5, 'leg', 'run', ['I run with my', 'legs.'], 'Aku berlari dengan kakiku.'),
  w('v-hurt', 5, 'stomach', 'hurt', ['My stomach', 'hurts.'], 'Perutku sakit.'),
]

const SCENE_ORDER = [0, 1, 2, 3, 4, 5]
const FACE_ORDER = ['hello', 'head', 'eye', 'ear', 'nose', 'mouth', 'hair', 'cheek']
export const STEPS: Step[] = [...BASE.map((st) => ({ ...st, arti: st.arti ?? ARTI[st.id] })), ...EXTRA]
  .map((st, k) => ({ st, k }))
  .sort((a, b) => {
    if (a.st.scene !== b.st.scene) return SCENE_ORDER.indexOf(a.st.scene) - SCENE_ORDER.indexOf(b.st.scene)
    if (a.st.scene <= 1) return FACE_ORDER.indexOf(a.st.id) - FACE_ORDER.indexOf(b.st.id)
    return a.k - b.k
  })
  .map((x) => x.st)

export const KELAS = [1, 2, 3, 4, 5, 6]
