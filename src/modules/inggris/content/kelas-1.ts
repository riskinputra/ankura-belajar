import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))

const word = (scene: number, big: string, lines: string[], arti: string, art: string, heading?: string): S => ({ scene, kind: 'word', big, lines, arti, art, heading })

/* ---------------------------------------------------------------- My Mother Is Kind */

const FAMILY: [string, string, string, string][] = [
  ['father', 'This is my father.', 'Ayah', 'father'],
  ['mother', 'This is my mother.', 'Ibu', 'mother'],
  ['grandfather', 'This is my grandfather.', 'Kakek', 'grandfather'],
  ['grandmother', 'This is my grandmother.', 'Nenek', 'grandmother'],
  ['brother', 'This is my brother.', 'Kakak atau adik laki-laki', 'brother'],
  ['sister', 'This is my sister.', 'Kakak atau adik perempuan', 'sister'],
  ['uncle', 'This is my uncle.', 'Paman', 'uncle'],
  ['aunt', 'This is my aunt.', 'Bibi', 'aunt'],
  ['baby', 'This is my baby brother.', 'Bayi', 'baby'],
  ['parents', 'These are my parents.', 'Orang tua, yaitu ayah dan ibu', 'parents'],
]

const ADJ: [string, string, string, string][] = [
  ['kind', 'My mother is kind.', 'Baik hati', 'kind'],
  ['funny', 'My brother is funny.', 'Lucu', 'funny'],
  ['old', 'My grandfather is old.', 'Tua', 'old'],
  ['young', 'My sister is young.', 'Muda', 'young'],
  ['tall', 'My father is tall.', 'Tinggi', 'tall'],
  ['cute', 'The baby is cute.', 'Lucu menggemaskan', 'cute'],
  ['smart', 'My sister is smart.', 'Pintar', 'smart'],
  ['diligent', 'My brother is diligent.', 'Rajin', 'diligent'],
]

const BE: [string, string, string[], string, string][] = [
  ['I', 'am', ['I am happy.'], 'Aku senang.', 'i'],
  ['He', 'is', ['He is tall.'], 'Dia (laki-laki) tinggi.', 'he'],
  ['She', 'is', ['She is kind.'], 'Dia (perempuan) baik hati.', 'she'],
  ['It', 'is', ['It is cute.'], 'Dia (hewan atau benda) lucu.', 'it'],
  ['You', 'are', ['You are smart.'], 'Kamu pintar.', 'you'],
  ['We', 'are', ['We are happy.'], 'Kita senang.', 'we'],
  ['They', 'are', ['They are helpful.'], 'Mereka suka menolong.', 'they'],
]

const MOTHER = build('mother', [
  { scene: 0, kind: 'fact', heading: 'My Family', lines: ['This is my family.'], arti: 'Ini keluargaku.', art: 'eng:vocab:family' },
  ...FAMILY.map(([w, line, arti, c]) => word(0, w, [line], arti, `eng:fam:${c}`)),
  ...ADJ.map(([w, line, arti, c]) => word(1, w, [line], arti, `eng:adj:${c}`)),
  {
    scene: 2,
    kind: 'table',
    heading: 'am, is, are',
    rows: [
      ['Kata ganti', 'To be', 'Contoh'],
      ['I', 'am', 'I am happy.'],
      ['He, she, it', 'is', 'She is kind.'],
      ['You, we, they', 'are', 'We are happy.'],
    ],
    arti: 'Am, is, dan are artinya "adalah". Dipakai untuk menyebut sifat atau keadaan.',
    art: 'eng:be:are',
  },
  ...BE.map(([p, v, lines, arti, c]) => word(2, p, lines, `${arti} (${p} ${v})`, `eng:be:${c}`)),
  word(3, 'family', ['I love my family.'], 'Keluarga. Aku sayang keluargaku.', 'eng:vocab:family'),
  word(3, 'love', ['I love my mother.'], 'Cinta atau sayang.', 'eng:vocab:love'),
  word(3, 'happy', ['We are happy.'], 'Senang atau bahagia.', 'eng:vocab:happy'),
  word(3, 'helpful', ['She is helpful.'], 'Suka menolong.', 'eng:vocab:helpful'),
  word(3, 'polite', ['I am polite.'], 'Sopan.', 'eng:vocab:polite'),
  {
    scene: 4,
    kind: 'list',
    heading: 'Say it!',
    items: ['My mother is kind.', 'My brother is funny.', 'I am happy.', 'She is helpful.', 'We love our family.'],
    art: 'eng:vocab:family',
  },
])

export const MOTHER_LESSON: Lesson = {
  id: 'mother',
  hash: 'mother',
  engine: 'slide',
  title: 'My Mother Is Kind',
  desc: 'Keluarga, sifat sederhana, am, is, are',
  goals: [
    'Menyebut anggota keluarga dalam bahasa Inggris',
    'Menyebut sifat sederhana, misalnya kind, funny, tall',
    'Memakai am, is, dan are dengan kata ganti yang tepat',
    'Membuat kalimat sederhana, misalnya My mother is kind',
  ],
  chips: ['father', 'mother', 'brother', 'sister', 'kind', 'funny', 'tall', 'happy', 'helpful', 'polite'],
  chipsLabel: 'Kosakata',
  scenes: [
    {
      title: 'Family',
      notes: { skrip: 'Tunjuk gambar anggota keluarga: "This is my father." Minta anak menyebut anggota keluarganya sendiri.', pemantik: 'Siapa saja di rumahmu? Bisa bilang "This is my mother"?', kesalahan: 'Brother dan sister dipakai untuk kakak maupun adik. Jelaskan bahwa bahasa Inggris tidak membedakannya.', aktivitas: 'Anak menggambar keluarga dan menyebut tiap anggotanya.' },
    },
    {
      title: 'Adjectives',
      notes: { skrip: 'Peragakan sifat: kind (mengelus), tall (berjinjit), funny (tertawa). Lalu ucapkan kalimatnya.', pemantik: 'Ibumu seperti apa? Ayahmu tinggi atau pendek?', kesalahan: 'Kind sering diartikan "jenis". Tekankan arti "baik hati" pada kalimat ini.', aktivitas: 'Tebak sifat dari peragaan guru.' },
    },
    {
      title: 'Am, is, are',
      notes: { skrip: 'Kelompokkan: I memakai am; he, she, it memakai is; you, we, they memakai are. Tunjuk orangnya sambil berkata.', pemantik: 'Kalau bicara tentang aku, pakai am, is, atau are?', kesalahan: '"I is happy" atau "She are kind". Ulangi pasangannya sambil menunjuk gambar.', aktivitas: 'Anak mengganti kata ganti dan menyebut kalimat: I am, she is, we are.' },
    },
    {
      title: 'Vocabulary',
      notes: { skrip: 'Ucapkan kata dan kalimat contohnya. Beri jeda agar anak mengulang.', pemantik: 'Kapan kamu merasa happy?', kesalahan: 'Helpful sulit diucapkan. Pecah menjadi help-ful.', aktivitas: 'Anak menyebut satu hal yang membuatnya happy.' },
    },
    {
      title: 'Say it',
      notes: { skrip: 'Baca lima kalimat bersama. Minta anak membuat kalimat tentang keluarganya.', pemantik: 'Bisa bilang "My mother is ..."?', kesalahan: 'Lupa kata is. Tunjukkan lagi tabel am, is, are.', aktivitas: 'Setiap anak membuat satu kalimat tentang anggota keluarganya.' },
    },
  ],
  doneTitle: 'Great job!',
  thumb: 'eng:fam:mother',
  steps: MOTHER,
}

/* ---------------------------------------------------------------- Let's Play! */

const TOYS: [string, string, string][] = [
  ['ball', 'This is a ball.', 'Bola'],
  ['doll', 'This is a doll.', 'Boneka'],
  ['toy car', 'This is a toy car.', 'Mobil-mobilan'],
  ['bike', 'This is a bike.', 'Sepeda'],
  ['balloon', 'This is a balloon.', 'Balon'],
  ['marble', 'These are marbles.', 'Kelereng'],
  ['kite', 'This is a kite.', 'Layang-layang'],
  ['yoyo', 'This is a yoyo.', 'Yoyo'],
  ['robot', 'This is a robot.', 'Robot'],
  ['blocks', 'These are blocks.', 'Balok susun'],
  ['teddy bear', 'This is a teddy bear.', 'Boneka beruang'],
  ['jump rope', 'This is a jump rope.', 'Tali lompat'],
]

const POSS: [string, string, string, string][] = [
  ['my', 'This is my ball.', 'Milikku. Ini bolaku.', 'my'],
  ['your', 'This is your kite.', 'Milikmu. Ini layang-layangmu.', 'your'],
  ['his', 'This is his toy car.', 'Miliknya (laki-laki).', 'his'],
  ['her', 'This is her doll.', 'Miliknya (perempuan).', 'her'],
  ['its', 'The cat has its ball.', 'Miliknya (hewan atau benda).', 'its'],
  ['our', 'These are our blocks.', 'Milik kita.', 'our'],
  ['their', 'This is their bike.', 'Milik mereka.', 'their'],
]

const PLAY = build('play', [
  { scene: 0, kind: 'fact', heading: "Let's play!", lines: ['I have a toy.', 'You have a toy.'], arti: 'Ayo bermain! Aku punya mainan.', art: 'eng:play:play' },
  ...TOYS.map(([w, line, arti]) => word(0, w, [line], arti, `eng:toy:${w}`)),
  {
    scene: 1,
    kind: 'table',
    heading: 'My, your, his, her',
    rows: [
      ['Kata ganti', 'Milik', 'Contoh'],
      ['I', 'my', 'my ball'],
      ['You', 'your', 'your kite'],
      ['He', 'his', 'his car'],
      ['She', 'her', 'her doll'],
      ['It', 'its', 'its ball'],
      ['We', 'our', 'our blocks'],
      ['They', 'their', 'their bike'],
    ],
    arti: 'Kata ini menunjukkan siapa pemilik benda.',
    art: 'eng:poss:my',
  },
  ...POSS.map(([w, line, arti, c]) => word(1, w, [line], arti, `eng:poss:${c}`)),
  word(2, 'play', ['We play together.'], 'Bermain.', 'eng:play:play'),
  word(2, 'share', ['I share my toys.'], 'Berbagi.', 'eng:play:share'),
  word(2, 'tidy up', ['I tidy up my toys.'], 'Merapikan. Bisa juga clean up.', 'eng:play:tidy'),
  word(2, 'fun', ['Playing is fun.'], 'Menyenangkan.', 'eng:play:fun'),
  word(2, 'together', ['We play together.'], 'Bersama-sama.', 'eng:play:together'),
  {
    scene: 3,
    kind: 'list',
    heading: 'Say it!',
    items: ['This is my ball.', 'This is your kite.', 'She has her doll.', 'We share our toys.', 'Playing together is fun.'],
    art: 'eng:play:together',
  },
])

export const PLAY_LESSON: Lesson = {
  id: 'play',
  hash: 'play',
  engine: 'slide',
  title: "Let's Play!",
  desc: 'Mainan dan possessive adjectives',
  goals: [
    'Menyebut 12 nama mainan dalam bahasa Inggris',
    'Memakai my, your, his, her, its, our, dan their untuk menunjukkan pemilik',
    'Menyebut kegiatan bermain, misalnya play, share, dan tidy up',
    'Membuat kalimat sederhana, misalnya This is my ball',
  ],
  chips: ['ball', 'doll', 'kite', 'robot', 'blocks', 'play', 'share', 'tidy up', 'fun', 'together'],
  chipsLabel: 'Kosakata',
  scenes: [
    {
      title: 'Toys',
      notes: { skrip: 'Tunjuk gambar mainan: "This is a ball." Minta anak menyebutkan mainan favoritnya.', pemantik: 'Mainan apa yang kamu punya di rumah?', kesalahan: 'Marble dan block dipakai dalam bentuk jamak: "These are marbles". Cukup dikenalkan, tidak perlu dibahas panjang.', aktivitas: 'Tebak mainan: guru memperagakan, anak menyebut namanya.' },
    },
    {
      title: 'My and your',
      notes: { skrip: 'Pegang bendamu: "This is my pen." Tunjuk benda anak: "This is your pen." Lanjutkan ke his, her, our, their.', pemantik: 'Ini bolamu atau bolaku?', kesalahan: 'My dan me tertukar. My dipakai sebelum nama benda.', aktivitas: 'Kumpulkan benda kelas. Anak menyebut: This is my / your / his / her ...' },
    },
    {
      title: 'Play words',
      notes: { skrip: 'Peragakan: play (bermain bola), share (membagi mainan), tidy up (merapikan).', pemantik: 'Setelah bermain, apa yang harus kita lakukan?', kesalahan: 'Tidy up dan clean up dianggap beda. Keduanya berarti merapikan.', aktivitas: 'Permainan bergilir: bermain, berbagi, lalu merapikan bersama.' },
    },
    {
      title: 'Say it',
      notes: { skrip: 'Baca lima kalimat bersama. Minta anak membuat kalimat tentang mainannya.', pemantik: 'Bisa bilang "This is my ..."?', kesalahan: 'Anak memakai I sebagai pengganti my. Tunjukkan lagi tabelnya.', aktivitas: 'Setiap anak menunjuk mainan dan membuat satu kalimat.' },
    },
  ],
  doneTitle: 'Well done!',
  thumb: 'eng:toy:ball',
  steps: PLAY,
}
