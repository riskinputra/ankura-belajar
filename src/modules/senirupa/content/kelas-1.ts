import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string, lines?: string[]): S => ({ scene, kind: 'list', heading, items, lines, art })

const ALAT = build('alat', [
  fact(0, 'Tiga hal untuk berkarya', ['Media, alat, dan bahan', 'Untuk menggambar, mewarnai, atau menempel'], 'sr:three'),
  list(0, 'Media', ['Kertas gambar', 'Buku gambar', 'Karton', 'Kardus bekas', 'Papan kayu', 'Kain'], 'sr:media', ['Tempat atau bidang untuk membuat karya']),
  list(0, 'Alat', ['Pensil', 'Penghapus', 'Penggaris', 'Gunting', 'Kuas', 'Palet cat', 'Rautan'], 'sr:tool', ['Membantu membuat karya, biasanya tidak habis']),
  list(0, 'Bahan', ['Krayon', 'Pensil warna', 'Cat air', 'Lem kertas', 'Kertas warna', 'Daun kering', 'Biji-bijian'], 'sr:material', ['Membentuk atau mewarnai karya, biasanya habis']),
  fact(1, 'Pewarna kering', ['Langsung digoreskan di kertas', 'Tanpa dicampur air', 'Mudah dipakai dan tidak terlalu mengotori tangan'], 'sr:dry'),
  list(1, 'Contoh pewarna kering', ['Pensil warna', 'Krayon', 'Pastel minyak', 'Spidol'], 'sr:dry'),
  fact(1, 'Pewarna basah', ['Berbentuk cair atau pasta', 'Perlu air dan kuas untuk mengoleskannya'], 'sr:wet'),
  list(1, 'Contoh pewarna basah', ['Cat air', 'Cat poster atau akrilik', 'Tinta gambar', 'Pewarna makanan alami'], 'sr:wet'),
  {
    scene: 1,
    kind: 'table',
    heading: 'Kering dan basah',
    rows: [
      ['Jenis', 'Cara', 'Contoh'],
      ['Kering', 'Langsung digores', 'Krayon'],
      ['Basah', 'Pakai air dan kuas', 'Cat air'],
    ],
    art: 'sr:dry',
  },
  fact(2, 'Pegang pensil dengan benar', ['Tiga jari: ibu jari, telunjuk, jari tengah', 'Rileks, tidak terlalu dekat ujung, tidak terlalu ke atas'], 'sr:grip'),
  fact(2, 'Atur tekanan tangan', ['Lembut dan tipis untuk garis awal atau sketsa', 'Sedikit lebih kuat dan tebal untuk memperjelas garis'], 'sr:press'),
  fact(2, 'Jaga kebersihan dan keamanan', ['Jangan arahkan ujung runcing ke teman', 'Rapikan ke tempat pensil setelah selesai'], 'sr:grip'),
  fact(3, 'Posisi jari pada gunting', ['Ibu jari di lubang atas', 'Jari tengah dan jari manis di lubang bawah', 'Telunjuk menahan agar stabil'], 'sr:scissors'),
  fact(3, 'Arah menggunting', ['Ujung gunting menjauhi tubuh', 'Geser kertas pelan-pelan mengikuti garis'], 'sr:cut'),
  list(3, 'Aturan keselamatan', ['Pakai gunting khusus anak yang ujungnya tumpul', 'Dilarang berlari atau bercanda', 'Jangan memotong rambut atau pakaian', 'Beri bagian gagang terlebih dahulu'], 'sr:scissors'),
  fact(4, 'Apa itu kolase?', ['Karya seni rupa dua dimensi', 'Menempelkan potongan bahan pada gambar pola', 'Hingga membentuk gambar yang utuh'], 'sr:collage'),
  list(4, 'Bahan alam', ['Daun kering', 'Ranting kecil', 'Kelopak bunga kering', 'Biji-bijian', 'Cangkang telur', 'Pasir'], 'sr:collage'),
  list(4, 'Bahan buatan', ['Kertas warna (origami)', 'Kertas koran atau majalah bekas', 'Kain perca', 'Kapas', 'Kancing baju'], 'sr:collage'),
  list(4, 'Langkah membuat kolase', ['Siapkan gambar pola', 'Oleskan lem secukupnya', 'Tempelkan potongan dengan rapi', 'Tunggu sampai lem kering'], 'inf:steps:4'),
  fact(5, 'Cetak daun', ['Memindahkan bentuk dan tulang daun ke kertas', 'Memakai pewarna basah'], 'sr:leaf'),
  list(5, 'Alat dan bahan', ['Kertas gambar putih', 'Daun dengan tulang menonjol', 'Cat air atau pewarna makanan', 'Kuas dan palet', 'Tisu atau lap'], 'sr:leaf'),
  list(5, 'Langkah 1 sampai 3', ['Siapkan daun, bersihkan dengan tisu', 'Oles cat di bagian belakang daun', 'Letakkan daun menghadap ke bawah di kertas'], 'sr:leaf'),
  list(5, 'Langkah 4 sampai 6', ['Tekan daun dengan jari secara merata', 'Angkat daun dari satu sisi dengan hati-hati', 'Keringkan, lalu cuci tangan dan bersihkan alat'], 'sr:leaf'),
])

export const ALAT_LESSON: Lesson = {
  id: 'alat',
  hash: 'alat',
  engine: 'slide',
  title: 'Alat dan Bahan di Sekitar Kita',
  desc: 'Media, alat, bahan, pewarna, gunting, kolase, cetak daun',
  goals: ['Membedakan media, alat, dan bahan untuk berkarya', 'Mengenal pewarna basah dan pewarna kering', 'Memegang pensil dan gunting dengan benar dan aman', 'Mengenal kolase dan membuat cetak daun'],
  chips: ['media', 'alat', 'bahan', 'kolase', 'cetak daun'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Media, alat, bahan', notes: { skrip: 'Tunjukkan satu karya. Tanya: di atas apa dibuat (media), apa yang dipakai (alat), apa yang habis dipakai (bahan).', pemantik: 'Kalau kita menggambar, kertas itu media, alat, atau bahan?', kesalahan: 'Alat dan bahan tertukar. Alat tidak habis dipakai, bahan habis.', aktivitas: 'Anak mengelompokkan kartu gambar ke tiga kotak.' } },
    { title: 'Pewarna', notes: { skrip: 'Coretkan krayon dan cat air di dua kertas. Tunjukkan bedanya: yang satu langsung, yang satu pakai air.', pemantik: 'Mana yang butuh air?', kesalahan: 'Spidol dianggap pewarna basah. Spidol termasuk kering.', aktivitas: 'Mewarnai gambar sederhana dengan dua jenis pewarna.' } },
    { title: 'Pensil', notes: { skrip: 'Peragakan pegangan tiga jari. Garis tipis dulu, lalu ditebalkan.', pemantik: 'Kenapa garis awal dibuat tipis?', kesalahan: 'Memegang pensil dengan kepalan. Rapikan jari satu per satu.', aktivitas: 'Menggaris tipis lalu menebalkan bentuk sederhana.' } },
    { title: 'Gunting', notes: { skrip: 'Pakai gunting anak. Peragakan posisi jari dan arah menjauhi tubuh. Ulangi aturan keselamatan.', pemantik: 'Bagaimana cara memberikan gunting ke teman?', kesalahan: 'Menggunting sambil berjalan. Tegaskan duduk saat menggunting.', aktivitas: 'Menggunting garis lurus dan lengkung pada kertas bekas.' } },
    { title: 'Kolase', notes: { skrip: 'Siapkan gambar pola dan potongan bahan. Tempel satu per satu sambil menyebut bahannya.', pemantik: 'Bahan apa yang ada di sekitar kita?', kesalahan: 'Lem terlalu banyak. Minta anak mengoles tipis.', aktivitas: 'Membuat kolase dari kertas warna atau daun kering.' } },
    { title: 'Cetak daun', notes: { skrip: 'Peragakan enam langkah pada satu daun. Tunjukkan bagian belakang daun yang tulangnya menonjol.', pemantik: 'Kenapa warna dioles di bagian belakang daun?', kesalahan: 'Daun digeser saat ditekan. Tekan rata tanpa menggeser.', aktivitas: 'Anak membuat cetak daun dan menghias namanya.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'sr:collage',
  steps: ALAT,
}
