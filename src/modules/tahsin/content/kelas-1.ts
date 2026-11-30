import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string, lines?: string[]): S => ({ scene, kind: 'list', heading, items, lines, art })
const ar = (scene: number, arabic: string, latin: string, arti: string, art: string): S => ({ scene, kind: 'arabic', arabic, latin, arti, art })

const FA = 'َ'
const KA = 'ِ'
const DA = 'ُ'

const ROWS = [
  ['ا ب ت ث ج', 'Alif, Ba, Ta, Tsa, Jim'],
  ['ح خ د ذ ر', 'Ha, Kha, Dal, Dzal, Ra'],
  ['ز س ش ص ض', 'Zai, Sin, Syin, Shad, Dhad'],
  ['ط ظ ع غ ف', 'Tha, Zha, ’Ain, Ghain, Fa'],
  ['ق ك ل م ن', 'Qaf, Kaf, Lam, Mim, Nun'],
  ['و ه ء ي', 'Wawu, Ha, Hamzah, Ya'],
]

const HIJA = build('hija', [
  fact(0, 'Huruf hijaiyyah', ['Huruf-huruf dalam bahasa Arab', 'Dipakai untuk menulis Al-Qur’an'], 'tah:row:0'),
  fact(0, 'Membaca dari kanan ke kiri', ['Bahasa Indonesia: dari kiri ke kanan', 'Bahasa Arab: dari kanan ke kiri'], 'tah:dir:both'),
  fact(0, 'Mulai dari kanan', ['Tunjuk huruf paling kanan dahulu', 'Lalu geser ke kiri satu per satu'], 'tah:dir:rtl'),
  fact(0, 'Halaman buku Arab', ['Buku Arab dibuka dari sisi yang berlawanan', 'Halaman pertama ada di sebelah kanan'], 'tah:dir:book'),
  fact(1, 'Ada 29 huruf hijaiyyah', ['Ada yang menghitung 30 dengan Lam Alif', 'Kita belajar 29 huruf lebih dahulu'], 'tah:row:0'),
  ...ROWS.map(([a, l], i): S => ar(1, a, l, `Baris ${i + 1} dari 6`, `tah:row:${i}`)),
  fact(2, 'Ada huruf yang mirip', ['Bedanya hanya pada jumlah dan letak titik', 'Perhatikan titik dengan teliti'], 'tah:sim:0'),
  list(2, 'Keluarga Ba', ['Ba: satu titik di bawah', 'Ta: dua titik di atas', 'Tsa: tiga titik di atas'], 'tah:sim:0'),
  list(2, 'Keluarga Jim', ['Jim: satu titik di bawah', 'Ha: tanpa titik', 'Kha: satu titik di atas'], 'tah:sim:1'),
  list(2, 'Dal dan Dzal', ['Dal: tanpa titik', 'Dzal: satu titik di atas'], 'tah:sim:2'),
  list(2, 'Ra dan Zai', ['Ra: tanpa titik', 'Zai: satu titik di atas'], 'tah:sim:3'),
  list(2, 'Sin dan Syin', ['Sin: tanpa titik', 'Syin: tiga titik di atas'], 'tah:sim:4'),
  list(2, 'Shad dan Dhad', ['Shad: tanpa titik', 'Dhad: satu titik di atas'], 'tah:sim:5'),
  list(2, 'Tha dan Zha', ['Tha: tanpa titik', 'Zha: satu titik di atas'], 'tah:sim:6'),
  list(2, '’Ain dan Ghain', ['’Ain: tanpa titik', 'Ghain: satu titik di atas'], 'tah:sim:7'),
])

const HK = build('hk', [
  fact(0, 'Apa itu harakat?', ['Tanda baca di atas atau di bawah huruf', 'Menentukan bunyi huruf: a, i, atau u'], 'tah:hk:all'),
  fact(0, 'Tiga harakat dasar', ['Fathah, kasrah, dan dhammah'], 'tah:hk:all'),
  ar(1, 'ب' + FA + ' ت' + FA + ' ث' + FA, 'ba, ta, tsa', 'Fathah: garis di atas, bunyi “a”', 'tah:hk:a'),
  fact(1, 'Mulut terbuka', ['Fathah dibaca “a”', 'Bukalah mulut sedikit lebar'], 'tah:mouth'),
  ar(2, 'ب' + KA + ' ت' + KA + ' ث' + KA, 'bi, ti, tsi', 'Kasrah: garis di bawah, bunyi “i”', 'tah:hk:i'),
  fact(2, 'Bibir melebar', ['Kasrah dibaca “i”', 'Bibir seperti tersenyum'], 'tah:mouth'),
  ar(3, 'ب' + DA + ' ت' + DA + ' ث' + DA, 'bu, tu, tsu', 'Dhammah: bentuk seperti wawu kecil, bunyi “u”', 'tah:hk:u'),
  fact(3, 'Bibir membulat', ['Dhammah dibaca “u”', 'Bibir seperti bulat kecil'], 'tah:mouth'),
  ar(4, 'ب' + FA + ' ب' + KA + ' ب' + DA, 'ba, bi, bu', 'Satu huruf, tiga bunyi', 'tah:hk:all'),
  ...['أ ب ت ث', 'ج ح خ د', 'ذ ر ز س', 'ش ص ض ط', 'ظ ع غ ف', 'ق ك ل م', 'ن و ه ي'].map((_, i): S => ({
    scene: 5,
    kind: 'fact',
    heading: `Latihan huruf ${i * 4 + 1} sampai ${i * 4 + 4}`,
    lines: ['Baca dari kanan ke kiri', 'Fathah, kasrah, dhammah'],
    art: `tah:grid:${i}`,
  })),
  fact(6, 'Baca dengan pendek dan tegas', ['Satu ketukan saja', 'Tidak ditarik panjang'], 'tah:mouth'),
  fact(6, 'Mulai dengan doa', ['Membaca ta’awudz', 'Lalu basmalah'], 'tah:hk:all'),
])

export const HIJA_LESSON: Lesson = {
  id: 'hijaiyyah',
  hash: 'hijaiyyah',
  engine: 'slide',
  title: 'Huruf Hijaiyyah',
  desc: 'Arah membaca, 29 huruf, dan huruf yang mirip',
  goals: ['Mengetahui arah membaca Arab dari kanan ke kiri', 'Menyebut nama 29 huruf hijaiyyah', 'Membedakan huruf yang mirip dari titiknya'],
  chips: ['huruf', 'kanan ke kiri', 'titik'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Arah membaca', notes: { skrip: 'Tulis A B C dan ا ب ت berdampingan. Tunjuk arah membaca dengan jari, anak mengikuti.', pemantik: 'Dari sisi mana kita mulai membaca huruf Arab?', kesalahan: 'Anak mulai dari kiri. Letakkan jari anak di huruf paling kanan.', aktivitas: 'Menunjuk huruf dari kanan ke kiri pada kartu huruf.' } },
    { title: '29 huruf', notes: { skrip: 'Sebut satu baris, anak menirukan nama hurufnya. Ulangi pelan lalu lebih cepat.', pemantik: 'Huruf apa yang ada di awal dan di akhir barisan?', kesalahan: 'Ha dan Ha tertukar. Ha pertama bertitik tidak, Ha kedua bentuk bulat.', aktivitas: 'Permainan kartu: sebut nama huruf yang diangkat guru.' } },
    { title: 'Huruf yang mirip', notes: { skrip: 'Bandingkan dua kartu, tunjuk titiknya. Hitung titik bersama.', pemantik: 'Berapa titik dan di atas atau di bawah?', kesalahan: 'Menyamakan Ba, Ta, Tsa. Hitung titik satu per satu.', aktivitas: 'Mencocokkan kartu huruf dengan jumlah dan letak titik.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'tah:row:0',
  steps: HIJA,
}

export const HARAKAT_LESSON: Lesson = {
  id: 'harakat',
  hash: 'harakat',
  engine: 'slide',
  title: 'Mengenal Harakat',
  desc: 'Fathah, kasrah, dan dhammah',
  goals: ['Mengenal fathah, kasrah, dan dhammah', 'Membaca huruf berharakat dengan bunyi a, i, u', 'Membaca dengan pendek, tegas, dan benar'],
  chips: ['fathah', 'kasrah', 'dhammah'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Apa itu harakat', notes: { skrip: 'Tulis ب tanpa harakat, lalu tambahkan tiga tanda satu per satu. Tunjukkan bunyi berubah.', pemantik: 'Kalau tandanya berbeda, apakah bunyinya berubah?', kesalahan: 'Menganggap harakat adalah huruf. Harakat hanya tanda baca.', aktivitas: 'Menunjuk tanda harakat pada kartu.' } },
    { title: 'Fathah', notes: { skrip: 'Peragakan mulut terbuka. Baca ba, ta, tsa bersama.', pemantik: 'Mulut dibuka atau dibulatkan?', kesalahan: 'Terlalu ditarik panjang. Hanya satu ketukan.', aktivitas: 'Membaca ba, ta, tsa dengan tepukan satu kali.' } },
    { title: 'Kasrah', notes: { skrip: 'Peragakan bibir melebar. Baca bi, ti, tsi bersama.', pemantik: 'Di mana letak tandanya, atas atau bawah?', kesalahan: 'Kasrah dibaca a. Ingatkan tanda di bawah, bibir melebar.', aktivitas: 'Menunjuk tanda di bawah huruf dan membacanya.' } },
    { title: 'Dhammah', notes: { skrip: 'Peragakan bibir membulat. Baca bu, tu, tsu bersama.', pemantik: 'Bibir kita seperti apa?', kesalahan: 'Dhammah dibaca o. Bunyinya u dengan bibir bulat kecil.', aktivitas: 'Membaca bu, tu, tsu sambil membulatkan bibir.' } },
    { title: 'Tiga bunyi', notes: { skrip: 'Baca ba, bi, bu berulang. Anak mengikuti, lalu guru menunjuk acak.', pemantik: 'Huruf sama, apa yang berbeda?', kesalahan: 'Bunyi tertukar. Kembali ke bentuk mulut.', aktivitas: 'Guru menunjuk tanda, anak menyebut bunyinya.' } },
    { title: 'Latihan 28 huruf', notes: { skrip: 'Tunjuk satu baris. Baca dari kanan ke kiri, lalu a, i, u pada tiap huruf.', pemantik: 'Huruf mana yang kamu sudah hafal?', kesalahan: 'Membaca dari kiri. Ingat arah kanan ke kiri.', aktivitas: 'Anak memilih satu huruf dan membaca tiga bunyinya.' } },
    { title: 'Tips membaca', notes: { skrip: 'Ingatkan membaca pendek dan tegas. Mulai dengan ta’awudz dan basmalah.', pemantik: 'Apa yang kita baca sebelum belajar membaca?', kesalahan: 'Terburu-buru. Pelankan, satu ketukan.', aktivitas: 'Membaca ta’awudz dan basmalah bersama sebelum latihan.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'tah:hk:all',
  steps: HK,
}
