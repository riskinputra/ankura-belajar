import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string): S => ({ scene, kind: 'list', heading, items, art })

const SINYAL = build('sinyal', [
  fact(0, 'Apa itu sinyal?', ['Tanda tak terlihat yang membawa pesan, suara, gambar, atau informasi', 'Dikirim dari satu alat ke alat lain'], 'inf:wave'),
  fact(0, 'Fungsi sinyal', ['Menghubungkan alat komunikasi', 'Untuk menelepon, mengirim pesan, atau membuka internet'], 'inf:devices'),
  list(0, 'Alat yang memakai sinyal', ['Ponsel', 'Tablet', 'Laptop', 'Televisi', 'Radio'], 'inf:devices'),
  fact(1, 'Sinyal seluler', ['Ayah menelepon Ibu memakai ponsel', 'Suara Ayah dikirim lewat sinyal seluler'], 'inf:cell'),
  fact(1, 'Sinyal Wi-Fi', ['Belajar atau menonton video di rumah', 'Alat terhubung lewat sinyal Wi-Fi'], 'inf:wifi'),
  fact(1, 'Sinyal inframerah', ['Menyalakan televisi dengan remote', 'Remote mengirim sinyal inframerah ke televisi'], 'inf:remote'),
  fact(2, 'Ikon kekuatan sinyal', ['Ditunjukkan dengan ikon batang (bar)', 'Atau ikon gelombang Wi-Fi'], 'inf:bars:3'),
  fact(2, 'Sinyal kuat', ['Batang penuh, 4 sampai 5 bar', 'Suara jernih, pesan cepat terkirim, video lancar'], 'inf:bars:4'),
  fact(2, 'Sinyal lemah', ['Batang sedikit, 1 sampai 2 bar', 'Suara putus-putus, pesan lambat, video berhenti berputar'], 'inf:bars:1'),
  fact(2, 'Tidak ada sinyal', ['Tanda silang atau kosong', 'Tidak bisa menelepon, mengirim pesan, atau membuka internet'], 'inf:bars:0'),
  {
    scene: 2,
    kind: 'table',
    heading: 'Ringkasan sinyal',
    rows: [
      ['Ikon', 'Kondisi', 'Akibat'],
      ['Batang penuh', 'Kuat', 'Lancar'],
      ['1 sampai 2 bar', 'Lemah', 'Putus-putus'],
      ['Silang atau kosong', 'Tidak ada', 'Tidak bisa dipakai'],
    ],
    art: 'inf:bars:4',
  },
  fact(3, 'Jarak', ['Makin jauh dari menara pemancar (BTS) atau router', 'Sinyal makin lemah'], 'inf:tower'),
  fact(3, 'Penghalang', ['Tembok tebal, ruang bawah tanah, atau di dalam lift', 'Membuat sinyal sulit masuk'], 'inf:block'),
  fact(3, 'Cuaca buruk', ['Hujan deras dan petir', 'Dapat mengganggu sinyal'], 'inf:storm'),
])

export const SINYAL_LESSON: Lesson = {
  id: 'sinyal',
  hash: 'sinyal',
  engine: 'slide',
  title: 'Aku Mengenal Sinyal Komunikasi',
  desc: 'Mengenal sinyal, mengetahui kekuatan sinyal',
  goals: ['Menjelaskan apa itu sinyal dan fungsinya', 'Menyebut contoh sinyal di sekitar, yaitu seluler, Wi-Fi, dan inframerah', 'Membaca ikon kekuatan sinyal: kuat, lemah, atau tidak ada', 'Menyebutkan hal yang memengaruhi kekuatan sinyal'],
  chips: ['sinyal', 'seluler', 'Wi-Fi', 'inframerah', 'kuat', 'lemah', 'router'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Sinyal', notes: { skrip: 'Ambil ponsel atau remote. Katakan: ada tanda tak terlihat yang membawa pesan dari satu alat ke alat lain, namanya sinyal.', pemantik: 'Kalau Ayah menelepon, suaranya lewat apa?', kesalahan: 'Anak mengira sinyal adalah kabel. Jelaskan sinyal tidak terlihat dan tanpa kabel.', aktivitas: 'Anak menyebut alat di rumah yang memakai sinyal.' } },
    { title: 'Contoh sinyal', notes: { skrip: 'Tunjukkan remote TV: tekan tombol dan TV menyala. Itu sinyal inframerah. Ponsel memakai sinyal seluler, tablet memakai Wi-Fi.', pemantik: 'Di rumah, alat apa yang memakai Wi-Fi?', kesalahan: 'Semua sinyal dianggap Wi-Fi. Bedakan tiga contoh lewat gambar.', aktivitas: 'Tebak jenis sinyal dari gambar alat.' } },
    { title: 'Kekuatan', notes: { skrip: 'Tunjukkan ikon batang di layar ponsel. Banyak batang berarti kuat, sedikit berarti lemah, silang berarti tidak ada.', pemantik: 'Kalau batangnya sedikit, videonya jadi bagaimana?', kesalahan: 'Anak menyangka batang penuh berarti baterai penuh. Tunjuk ikon baterai sebagai pembeda.', aktivitas: 'Anak menunjukkan dengan jari: 4 jari kuat, 1 jari lemah, tangan menyilang tidak ada.' } },
    { title: 'Penyebab', notes: { skrip: 'Ceritakan tiga hal: jauh dari menara, terhalang tembok, dan cuaca buruk. Peragakan dengan menjauh dari router.', pemantik: 'Kenapa sinyal hilang saat di dalam lift?', kesalahan: 'Cuaca dianggap pasti memutus sinyal. Katakan hanya hujan deras dan petir yang dapat mengganggu.', aktivitas: 'Berjalan menjauh dari router sambil memperhatikan ikon sinyal.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'inf:bars:4',
  steps: SINYAL,
}

/* ------------------------------------------------------------------ Aku Berpikir */

const BERPIKIR = build('berpikir', [
  fact(0, 'Apa itu berpikir?', ['Memakai akal dari Allah Swt.', 'Untuk memahami, mengingat, membandingkan pilihan, dan mencari jalan keluar'], 'inf:think'),
  fact(0, 'Berpikir runtut', ['Berpikir langkah demi langkah', 'Supaya pekerjaan mudah, rapi, dan tepat'], 'inf:steps:4'),
  fact(1, 'Berpikir setiap hari', ['Dari bangun tidur sampai tidur lagi', 'Kita selalu berpikir tanpa disadari'], 'inf:think'),
  list(1, 'Contoh berpikir', ['Mengurutkan langkah', 'Mengelompokkan benda', 'Mengenali pola', 'Menyelesaikan masalah'], 'inf:steps:4'),
  fact(1, 'Mengelompokkan benda', ['Alat tulis masuk ke tempat pensil', 'Buku pelajaran masuk ke tas'], 'inf:sort:0'),
  fact(1, 'Memilah sampah', ['Organik: sisa makanan dan daun', 'Anorganik: plastik dan kertas'], 'inf:sort:1'),
  fact(1, 'Menyelesaikan masalah', ['Pensil patah? Raut atau ambil pensil cadangan', 'Bangun kesiangan? Segera mandi dan siapkan barang'], 'inf:pencil'),
  fact(2, 'Dekomposisi', ['Memecah masalah besar menjadi bagian kecil', 'Supaya dikerjakan satu per satu'], 'inf:decomp:0'),
  list(2, 'Merapikan kamar', ['Rapikan bantal dan selimut', 'Masukkan mainan ke kotak', 'Susun buku di rak', 'Sapu lantai'], 'inf:decomp:0'),
  list(2, 'Bersiap berangkat sekolah', ['Mandi', 'Memakai seragam', 'Sarapan', 'Memakai sepatu', 'Berpamitan kepada orang tua'], 'inf:decomp:1'),
  fact(3, 'Pengenalan pola', ['Mengamati persamaan atau urutan yang berulang', 'Dengan pola, kita bisa menebak yang berikutnya'], 'inf:pattern:0'),
  fact(3, 'Pola warna', ['Merah, kuning, merah, kuning, ...', 'Berikutnya pasti merah'], 'inf:pattern:0'),
  list(3, 'Pola waktu salat', ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'], 'inf:pattern:1'),
  fact(3, 'Pola bentuk', ['Lingkaran, segitiga, lingkaran, segitiga, ...', 'Berikutnya pasti lingkaran'], 'inf:pattern:2'),
  fact(3, 'Pola tepukan', ['Tepuk pramuka atau tepuk semangat', 'Iramanya berulang'], 'inf:clap'),
  fact(4, 'Abstraksi', ['Memilih hal yang penting saja', 'Mengabaikan yang tidak perlu agar tidak bingung'], 'inf:bag'),
  fact(4, 'Menyiapkan tas sekolah', ['Jadwal Senin: Matematika dan Bahasa Indonesia', 'Bawa dua buku itu dan tempat pensil', 'Mainan ditinggal di rumah'], 'inf:bag'),
  fact(4, 'Menggambar rumah', ['Cukup atap segitiga, dinding persegi, pintu, dan jendela', 'Tidak perlu menggambar setiap helai rumput'], 'inf:house'),
  fact(5, 'Algoritma', ['Langkah-langkah yang runtut dan berurutan', 'Dari awal sampai akhir, tidak boleh terbalik'], 'inf:steps:4'),
  list(5, 'Urutan berwudu', ['Niat dan basmalah', 'Mencuci telapak tangan', 'Berkumur', 'Membasuh hidung', 'Membasuh wajah', 'Membasuh tangan hingga siku', 'Mengusap kepala', 'Membasuh kaki hingga mata kaki'], 'inf:steps:8'),
  list(5, 'Urutan memakai sepatu', ['Ambil kaus kaki', 'Pakai kaus kaki', 'Masukkan kaki ke sepatu', 'Ikat tali sepatu'], 'inf:shoe'),
  list(5, 'Urutan menggosok gigi', ['Ambil sikat', 'Beri pasta gigi', 'Sikat gigi', 'Berkumur'], 'inf:brush'),
  {
    scene: 6,
    kind: 'table',
    heading: 'Ringkasan',
    rows: [
      ['Cara berpikir', 'Kata kunci', 'Contoh'],
      ['Dekomposisi', 'Memecah tugas', 'Membersihkan meja'],
      ['Pola', 'Urutan berulang', 'Lingkaran, segitiga'],
      ['Abstraksi', 'Pilih yang penting', 'Bawa payung saja'],
      ['Algoritma', 'Langkah berurutan', 'Menggosok gigi'],
    ],
    art: 'inf:think',
  },
])

export const BERPIKIR_LESSON: Lesson = {
  id: 'berpikir',
  hash: 'berpikir',
  engine: 'slide',
  title: 'Aku Berpikir',
  desc: 'Pengertian berpikir, berpikir dalam kegiatan sehari-hari',
  goals: ['Menjelaskan bahwa berpikir memakai akal pemberian Allah Swt.', 'Memberi contoh berpikir dalam kegiatan sehari-hari', 'Mengenal dekomposisi, pola, abstraksi, dan algoritma dengan contoh sederhana', 'Berpikir runtut, yaitu langkah demi langkah'],
  chips: ['dekomposisi', 'pola', 'abstraksi', 'algoritma'],
  chipsLabel: 'Cara berpikir',
  scenes: [
    { title: 'Berpikir', notes: { skrip: 'Tanyakan: apa yang kamu pakai saat memilih baju? Itu berpikir. Akal adalah nikmat dari Allah Swt.', pemantik: 'Kapan terakhir kali kamu berpikir keras?', kesalahan: 'Berpikir dianggap hanya saat belajar. Tunjukkan contoh di rumah.', aktivitas: 'Tebak-tebakan sederhana, anak menjawab setelah berpikir.' } },
    { title: 'Sehari-hari', notes: { skrip: 'Ajak anak mengingat kegiatannya dari bangun sampai tidur. Di setiap kegiatan ada berpikir.', pemantik: 'Kalau pensilmu patah, kamu mau apa?', kesalahan: 'Anak langsung meminta bantuan. Beri waktu berpikir dulu.', aktivitas: 'Memilah alat tulis dan buku ke tempatnya.' } },
    { title: 'Dekomposisi', notes: { skrip: 'Pegang tumpukan mainan: "Kita rapikan satu per satu." Pecah tugas besar menjadi langkah kecil.', pemantik: 'Merapikan kamar itu dimulai dari mana?', kesalahan: 'Anak mau mengerjakan semuanya sekaligus. Tunjukkan satu langkah dulu.', aktivitas: 'Merapikan meja kelas dalam tiga langkah.' } },
    { title: 'Pola', notes: { skrip: 'Susun balok merah, kuning, merah, kuning. Minta anak menebak yang berikutnya.', pemantik: 'Setelah Dzuhur, salat apa?', kesalahan: 'Menebak acak. Ajak anak membaca ulang dari awal.', aktivitas: 'Menyusun pola warna dengan balok atau kancing.' } },
    { title: 'Abstraksi', notes: { skrip: 'Tunjukkan dua tumpukan: yang perlu di sekolah dan yang tidak. Pilih hanya yang penting.', pemantik: 'Perlu bawa mainan ke sekolah?', kesalahan: 'Semua barang ingin dibawa. Ajak anak melihat jadwal dulu.', aktivitas: 'Memilih barang yang perlu untuk hari Senin.' } },
    { title: 'Algoritma', notes: { skrip: 'Peragakan memakai sepatu dengan urutan salah, lalu benar. Tanyakan mana yang tepat.', pemantik: 'Kalau sepatu dulu baru kaus kaki, bagaimana?', kesalahan: 'Urutan wudu tertukar. Ulangi pelan sambil memeragakan.', aktivitas: 'Anak mengurutkan kartu gambar langkah menggosok gigi.' } },
    { title: 'Ringkasan', notes: { skrip: 'Baca tabel bersama. Minta anak memberi satu contoh untuk setiap cara berpikir.', pemantik: 'Mana yang paling mudah buatmu?', kesalahan: 'Istilah baru terasa berat. Pakai contoh, bukan definisi.', aktivitas: 'Anak memilih satu cara berpikir dan menceritakan contohnya.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'inf:think',
  steps: BERPIKIR,
}
