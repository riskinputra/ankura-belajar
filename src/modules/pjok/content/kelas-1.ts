import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string): S => ({ scene, kind: 'list', heading, items, art })

const ADAB = [
  fact(0, 'Berdoa dan pemanasan', ['Mulai dengan membaca basmalah', 'Lakukan peregangan agar otot tidak cedera'], 'pjok:warm'),
]

const MANIP = build('manipulatif', [
  fact(0, 'Gerak manipulatif', ['Gerak dasar yang memakai atau mengendalikan benda', 'Seperti bola, pemukul, raket, atau simpai', 'Memakai tangan atau kaki'], 'pjok:ball'),
  fact(0, 'Bermain dengan bola', ['Kasti: melempar, menangkap, memukul', 'Sepak bola: menendang dan menggiring'], 'pjok:ball'),
  fact(1, 'Melempar bola', ['Mengayunkan tangan untuk melontarkan bola', 'Ke sasaran atau ke teman'], 'pjok:throw:flat'),
  fact(1, 'Lemparan melambung', ['Bola dilempar ke atas'], 'pjok:throw:lob'),
  fact(1, 'Lemparan mendatar', ['Bola dilempar setinggi dada'], 'pjok:throw:flat'),
  fact(1, 'Lemparan menyusur tanah', ['Bola dilempar menggelinding di tanah'], 'pjok:throw:ground'),
  fact(2, 'Menangkap bola', ['Menerima dan menghentikan bola yang datang', 'Dengan kedua telapak tangan terbuka dan jari rileks'], 'pjok:catch'),
  list(2, 'Jenis tangkapan', ['Bola lambung', 'Bola datar', 'Bola menggelinding'], 'pjok:catch'),
  fact(3, 'Memukul bola', ['Mengayunkan pemukul ke bola yang dilempar', 'Supaya bola melaju jauh ke depan'], 'pjok:hit'),
  fact(4, 'Menendang bola', ['Mengayunkan kaki untuk mendorong atau mengoper bola', 'Ke teman atau ke gawang'], 'pjok:kick'),
  fact(4, 'Cara menendang', ['Kaki bagian dalam: mengoper jarak dekat', 'Punggung kaki: tendangan keras ke gawang'], 'pjok:kick'),
  fact(5, 'Menggiring bola', ['Mendorong bola pelan-pelan dengan kaki', 'Sambil berjalan atau berlari', 'Bola tetap dalam kendali kita'], 'pjok:dribble'),
  ...ADAB.map((s) => ({ ...s, scene: 6 })),
  fact(6, 'Sportif dan jujur', ['Menerima kekalahan dengan lapang dada', 'Tidak curang saat bermain bersama teman'], 'pjok:sport'),
  fact(6, 'Menjaga keselamatan', ['Bermain hati-hati', 'Tidak melukai diri sendiri maupun teman'], 'pjok:safe'),
])

export const MANIP_LESSON: Lesson = {
  id: 'manipulatif',
  hash: 'manipulatif',
  engine: 'slide',
  title: 'Gerak Manipulatif',
  desc: 'Bola kasti dan sepak bola',
  goals: ['Menjelaskan gerak manipulatif, yaitu gerak yang memakai atau mengendalikan benda', 'Memeragakan melempar, menangkap, dan memukul bola', 'Memeragakan menendang dan menggiring bola', 'Berolahraga dengan doa, sportif, dan menjaga keselamatan'],
  chips: ['melempar', 'menangkap', 'memukul', 'menendang', 'menggiring'],
  chipsLabel: 'Gerakan',
  scenes: [
    { title: 'Pengertian', notes: { skrip: 'Pegang bola: gerak yang memakai benda seperti ini namanya gerak manipulatif.', pemantik: 'Benda apa saja yang bisa kita mainkan dengan tangan atau kaki?', kesalahan: 'Anak mengira berlari termasuk manipulatif. Bedakan: ada benda yang dikendalikan.', aktivitas: 'Anak menyebut dan memeragakan satu gerakan dengan bola.' } },
    { title: 'Melempar', notes: { skrip: 'Peragakan tiga lemparan: ke atas, setinggi dada, dan menggelinding. Beri anak giliran mencoba.', pemantik: 'Lemparan mana yang paling mudah ditangkap teman?', kesalahan: 'Melempar terlalu keras. Latih ayunan pelan ke sasaran dekat.', aktivitas: 'Melempar bola ke keranjang dari jarak dekat.' } },
    { title: 'Menangkap', notes: { skrip: 'Buka kedua telapak tangan dan jari rileks. Lambungkan bola pelan ke anak.', pemantik: 'Mata melihat ke mana saat menangkap?', kesalahan: 'Menangkap dengan jari kaku. Ingatkan jari rileks.', aktivitas: 'Menangkap bola berpasangan.' } },
    { title: 'Memukul', notes: { skrip: 'Pegang pemukul busa dengan dua tangan. Lambungkan bola, lalu ayunkan.', pemantik: 'Ke mana bola akan pergi kalau kita memukul kuat?', kesalahan: 'Memejamkan mata saat memukul. Ajak anak melihat bola sampai kena.', aktivitas: 'Memukul bola yang dilambungkan guru.' } },
    { title: 'Menendang', notes: { skrip: 'Peragakan kaki bagian dalam untuk mengoper dan punggung kaki untuk tendangan keras.', pemantik: 'Kalau temanmu dekat, tendang pelan atau keras?', kesalahan: 'Menendang dengan ujung jari kaki. Tunjukkan bagian kaki yang benar.', aktivitas: 'Mengoper bola berpasangan dengan kaki bagian dalam.' } },
    { title: 'Menggiring', notes: { skrip: 'Dorong bola pelan dengan kaki sambil berjalan. Bola harus tetap dekat.', pemantik: 'Kenapa bola tidak boleh didorong terlalu keras?', kesalahan: 'Bola lepas jauh. Ajak anak melangkah lebih pelan.', aktivitas: 'Menggiring bola mengitari kerucut atau botol.' } },
    { title: 'Adab', notes: { skrip: 'Mulai dengan basmalah dan peregangan. Ingatkan sportif dan hati-hati.', pemantik: 'Kalau kalah, apa yang kamu lakukan?', kesalahan: 'Marah saat kalah. Contohkan bersalaman dan berkata "Selamat ya".', aktivitas: 'Peregangan bersama lalu bersalaman di akhir permainan.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'pjok:kick',
  steps: MANIP,
}

/* ------------------------------------------------------------------ Bola kecil */

const KECIL = build('bolakecil', [
  fact(0, 'Permainan bola kecil', ['Permainan yang memakai bola berukuran kecil', 'Biasanya dengan alat pemukul: tongkat, raket, atau bet'], 'pjok:small'),
  fact(0, 'Melatih apa?', ['Ketangkasan', 'Koordinasi mata dan tangan', 'Kelincahan gerak'], 'pjok:small'),
  list(1, 'Contoh permainan bola kecil', ['Kasti', 'Bulutangkis', 'Tenis meja', 'Tenis lapangan', 'Rounders dan bola bakar'], 'pjok:small'),
  fact(2, 'Kasti untuk kelas 1', ['Bola empuk atau bola plastik ringan', 'Pemukul busa atau plastik ringan, atau telapak tangan', 'Jarak antar-pos dibuat lebih dekat'], 'pjok:kasti'),
  fact(2, 'Yang dilatih dalam kasti', ['Melempar bola ke sasaran, misalnya keranjang', 'Menangkap bola berpasangan', 'Memukul bola yang dilambungkan sendiri atau guru'], 'pjok:basket'),
  fact(3, 'Bulutangkis untuk kelas 1', ['Raket kecil atau ringan, kok dari busa atau plastik', 'Net diturunkan atau diganti tali rafia yang rendah', 'Aturan skor disederhanakan'], 'pjok:bad'),
  fact(3, 'Yang dilatih dalam bulutangkis', ['Memegang raket dengan benar', 'Memukul kok ke atas, servis sederhana', 'Menangkis kok melewati tali rendah'], 'pjok:bad'),
  fact(3, 'Permainan sederhana', ['Jaga agar kok tidak jatuh ke lantai selama mungkin'], 'pjok:bad'),
  {
    scene: 3,
    kind: 'table',
    heading: 'Ringkasan modifikasi',
    rows: [
      ['Permainan', 'Alat', 'Dilatih'],
      ['Kasti', 'Bola empuk', 'Lempar, tangkap, pukul'],
      ['Bulutangkis', 'Raket ringan', 'Pegang, servis, tangkis'],
    ],
    art: 'pjok:small',
  },
  ...ADAB.map((s) => ({ ...s, scene: 4 })),
  fact(4, 'Sportif dan jujur', ['Menerima kekalahan dengan lapang dada', 'Tidak curang saat bermain bersama teman'], 'pjok:sport'),
  fact(4, 'Menjaga keselamatan', ['Bermain hati-hati', 'Tidak melukai diri sendiri maupun teman'], 'pjok:safe'),
])

export const KECIL_LESSON: Lesson = {
  id: 'bolakecil',
  hash: 'bolakecil',
  engine: 'slide',
  title: 'Permainan Bola Kecil',
  desc: 'Modifikasi kasti dan bulutangkis',
  goals: ['Mengetahui apa yang dimaksud permainan bola kecil', 'Menyebutkan contoh permainan bola kecil', 'Memahami modifikasi kasti dan bulutangkis untuk kelas 1', 'Bermain dengan aman, sportif, dan jujur'],
  chips: ['kasti', 'bulutangkis', 'tenis meja', 'tenis lapangan'],
  chipsLabel: 'Permainan',
  scenes: [
    { title: 'Pengertian', notes: { skrip: 'Tunjukkan bola kecil dan alat pemukul: raket, bet, atau tongkat. Itu permainan bola kecil.', pemantik: 'Bola apa yang paling kecil yang pernah kamu mainkan?', kesalahan: 'Sepak bola dianggap bola kecil. Bedakan ukuran bolanya.', aktivitas: 'Anak mengelompokkan gambar bola besar dan bola kecil.' } },
    { title: 'Contoh', notes: { skrip: 'Tunjukkan gambar kasti, bulutangkis, tenis meja, tenis lapangan, dan bola bakar.', pemantik: 'Pernah melihat orang bermain bulutangkis?', kesalahan: 'Semua permainan dianggap sama. Sebutkan alat yang dipakai tiap permainan.', aktivitas: 'Menebak permainan dari peragaan guru.' } },
    { title: 'Kasti', notes: { skrip: 'Kenalkan bola empuk, pemukul busa, dan pos yang dekat. Bermain pelan dan aman.', pemantik: 'Kenapa bolanya dibuat empuk?', kesalahan: 'Melempar terlalu keras. Tekankan keselamatan teman.', aktivitas: 'Melempar bola ke keranjang dan menangkap berpasangan.' } },
    { title: 'Bulutangkis', notes: { skrip: 'Pegang raket seperti berjabat tangan. Pukul kok ke atas, lalu seberangkan tali rendah.', pemantik: 'Bagaimana supaya kok tidak jatuh?', kesalahan: 'Memegang raket seperti palu. Contohkan pegangan yang benar.', aktivitas: 'Menjaga kok tetap di udara selama mungkin.' } },
    { title: 'Adab', notes: { skrip: 'Mulai dengan basmalah dan peregangan. Ingatkan sportif dan hati-hati.', pemantik: 'Kalau kalah, apa yang kamu lakukan?', kesalahan: 'Marah saat kalah. Contohkan bersalaman.', aktivitas: 'Peregangan bersama lalu bersalaman.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'pjok:small',
  steps: KECIL,
}
