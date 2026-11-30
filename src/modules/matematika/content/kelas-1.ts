import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string, lines?: string[]): S => ({ scene, kind: 'list', heading, items, lines, art })

const KURANG = build('kurang', [
  fact(0, 'Apa itu pengurangan?', ['Mengambil sebagian dari jumlah semula', 'Jumlah menjadi lebih sedikit'], 'mat:sub:5:2'),
  fact(0, 'Tanda kurang', ['Tanda “−” dibaca dikurangi'], 'mat:sign:minus'),
  fact(0, 'Tanda sama dengan', ['Tanda “=” dibaca sama dengan', 'Menunjukkan hasilnya'], 'mat:sign:equal'),
  fact(0, '5 − 2 = 3', ['Ada 5 biskuit', 'Dimakan 2 biskuit', 'Sisa 3 biskuit'], 'mat:sub:5:2'),
  fact(1, 'Pasangan bilangan 7', ['7 − 4 = 3', '7 − 3 = 4'], 'mat:pair:7:4'),
  fact(1, 'Pasangan bilangan 10', ['10 − 6 = 4', '10 − 4 = 6'], 'mat:pair:10:6'),
  fact(1, '6 − 2 = 4', ['Ada 6, diambil 2', 'Sisa 4'], 'mat:sub:6:2'),
  fact(2, 'Dikurangi nol', ['Tidak ada yang diambil', 'Jumlahnya tetap'], 'mat:zero:4'),
  fact(2, '8 − 0 = 8', ['Tidak ada yang diambil', 'Jumlahnya tetap 8'], 'mat:zero:8'),
  fact(2, '10 − 0 = 10', ['Tidak ada yang diambil', 'Jumlahnya tetap 10'], 'mat:zero:10'),
  fact(2, 'Dikurangi bilangan sendiri', ['Semua diambil', 'Hasilnya nol'], 'mat:self:5'),
  fact(2, '3 − 3 = 0', ['Semua diambil', 'Tidak ada yang tersisa'], 'mat:self:3'),
  fact(2, '9 − 9 = 0', ['Semua diambil', 'Tidak ada yang tersisa'], 'mat:self:9'),
  fact(3, 'Soal cerita', ['Baca ceritanya pelan-pelan', 'Cari kata kuncinya'], 'mat:sub:6:2'),
  list(3, 'Kata kunci pengurangan', ['diambil', 'dimakan', 'diberikan', 'pecah', 'hilang', 'terbang'], 'mat:sub:6:2'),
  list(3, 'Empat langkah', ['Baca soal', 'Apa yang diketahui?', 'Apa yang ditanyakan?', 'Tulis kalimatnya, lalu hitung'], 'mat:sub:6:2'),
  fact(3, 'Contoh: Adit punya 6 kelereng', ['Diberikan 2 kelereng ke teman', 'Sisa berapa?', '6 − 2 = 4'], 'mat:sub:6:2'),
])

const BANGUN = build('bangun', [
  fact(0, 'Segitiga', ['3 sisi', '3 sudut'], 'mat:shape:tri'),
  fact(0, 'Segi empat', ['4 sisi', '4 sudut', 'Contoh: persegi dan persegi panjang'], 'mat:shape:sq'),
  fact(0, 'Lingkaran', ['1 sisi melengkung', 'Tidak punya sudut'], 'mat:shape:circle'),
  fact(0, 'Segi lima dan segi enam', ['Segi lima: 5 sisi', 'Segi enam: 6 sisi'], 'mat:shape:poly'),
  fact(1, 'Mengelompokkan', ['Berdasarkan bentuk, warna, atau ukuran', 'Satu kelompok punya ciri yang sama'], 'mat:shape:all'),
  fact(1, 'Berdasarkan bentuk', ['Lingkaran bersama lingkaran', 'Segi empat bersama segi empat'], 'mat:group:shape'),
  fact(1, 'Berdasarkan warna', ['Merah, kuning, biru'], 'mat:group:color'),
  fact(1, 'Berdasarkan ukuran', ['Besar dan kecil'], 'mat:group:size'),
  fact(2, 'Menjiplak', ['Letakkan benda di atas kertas', 'Ikuti pinggirnya dengan pensil'], 'mat:draw:0'),
  fact(2, 'Menghubungkan titik', ['Hubungkan titik satu per satu', 'Terbentuk segitiga'], 'mat:draw:1'),
  fact(2, 'Memakai penggaris', ['Tarik garis lurus dengan penggaris', 'Terbentuk segi empat'], 'mat:draw:2'),
  fact(3, 'Pola AB-AB', ['Segitiga, lingkaran, segitiga, lingkaran', 'Apa yang selanjutnya?'], 'mat:pat:0'),
  fact(3, 'Pola ukuran', ['Besar, kecil, besar, kecil', 'Apa yang selanjutnya?'], 'mat:pat:1'),
  fact(3, 'Pola ABC-ABC', ['Segitiga, persegi, lingkaran', 'Lalu diulang'], 'mat:pat:2'),
  fact(4, 'Menyusun rumah', ['Segitiga untuk atap', 'Persegi untuk badan rumah'], 'mat:comp:house'),
  fact(4, 'Menyusun mobil', ['Persegi panjang untuk badan', 'Lingkaran untuk roda'], 'mat:comp:car'),
  fact(4, 'Menyusun es krim', ['Segitiga untuk kerucut', 'Lingkaran untuk es'], 'mat:comp:ice'),
  fact(4, 'Membagi persegi', ['1 persegi dipotong miring', 'Menjadi 2 segitiga'], 'mat:dec:0'),
  fact(4, 'Membagi persegi panjang', ['1 persegi panjang dibagi dua', 'Menjadi 2 persegi'], 'mat:dec:1'),
])

export const KURANG_LESSON: Lesson = {
  id: 'kurang',
  hash: 'kurang',
  engine: 'slide',
  title: 'Pengurangan sampai 10',
  desc: 'Makna kurang, pasangan bilangan, nol, dan soal cerita',
  goals: ['Memahami pengurangan sebagai mengambil sebagian', 'Menghitung pengurangan sampai 10', 'Menyelesaikan soal cerita sederhana'],
  chips: ['kurang', 'sama dengan', 'sisa', 'nol'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Makna kurang', notes: { skrip: 'Sediakan 5 biskuit asli atau gambar. Ambil 2, hitung sisanya bersama.', pemantik: 'Kalau diambil, jumlahnya bertambah atau berkurang?', kesalahan: 'Menghitung yang diambil, bukan sisanya.', aktivitas: 'Anak mengambil benda dari tumpukan dan menyebut sisanya.' } },
    { title: 'Pasangan bilangan', notes: { skrip: 'Tunjukkan 7 terbagi menjadi 4 dan 3. Putar urutannya.', pemantik: 'Kalau 4 diambil, tinggal berapa?', kesalahan: 'Lupa bahwa total tetap 7.', aktivitas: 'Membagi 10 benda menjadi dua kelompok.' } },
    { title: 'Nol dan bilangan sendiri', notes: { skrip: 'Dikurangi nol: tidak ada yang diambil. Dikurangi diri sendiri: semua diambil.', pemantik: 'Kalau semua diambil, sisanya berapa?', kesalahan: 'Menyangka n dikurangi 0 menjadi 0.', aktivitas: 'Permainan ambil nol atau ambil semua.' } },
    { title: 'Soal cerita', notes: { skrip: 'Baca soal dua kali. Lingkari kata kunci. Tulis kalimat pengurangan.', pemantik: 'Kata apa yang menunjukkan ada yang berkurang?', kesalahan: 'Langsung menjumlahkan. Cari kata kunci dahulu.', aktivitas: 'Anak membuat cerita pendek dari kalimat 6 − 2 = 4.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'mat:sub:5:2',
  steps: KURANG,
}

export const BANGUN_LESSON: Lesson = {
  id: 'bangundatar',
  hash: 'bangundatar',
  engine: 'slide',
  title: 'Bangun Datar',
  desc: 'Segitiga, segi empat, lingkaran, pola, menyusun dan membagi',
  goals: ['Mengenal segitiga, segi empat, dan lingkaran', 'Mengelompokkan dan menggambar bangun datar', 'Membuat pola, menyusun, dan membagi bangun'],
  chips: ['segitiga', 'segi empat', 'lingkaran', 'pola'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Mengenal bentuk', notes: { skrip: 'Tunjukkan benda nyata: roti, jendela, piring. Hitung sisi dan sudutnya bersama.', pemantik: 'Berapa sisi dan sudutnya?', kesalahan: 'Lingkaran dikira punya sudut.', aktivitas: 'Mencari bentuk di sekitar kelas.' } },
    { title: 'Mengelompokkan', notes: { skrip: 'Sebar kartu bentuk. Minta anak memilih satu ciri lalu mengelompokkan.', pemantik: 'Kita kelompokkan berdasarkan apa?', kesalahan: 'Mencampur dua ciri sekaligus.', aktivitas: 'Menyortir kartu ke tiga keranjang.' } },
    { title: 'Menggambar', notes: { skrip: 'Peragakan menjiplak, menghubungkan titik, dan memakai penggaris.', pemantik: 'Alat apa yang membantu membuat garis lurus?', kesalahan: 'Penggaris bergeser. Tahan dengan tangan lain.', aktivitas: 'Menggambar segitiga dari titik-titik.' } },
    { title: 'Pola', notes: { skrip: 'Susun pola, lalu tutup bagian berikutnya. Minta anak menebak.', pemantik: 'Apa yang selalu berulang?', kesalahan: 'Hanya melihat dua bentuk terakhir.', aktivitas: 'Membuat pola sendiri dari kartu bentuk.' } },
    { title: 'Menyusun dan membagi', notes: { skrip: 'Susun rumah dari segitiga dan persegi. Gunting persegi menjadi dua segitiga.', pemantik: 'Bangun apa yang bisa dipakai untuk atap?', kesalahan: 'Memotong tidak tepat. Lipat dahulu sebelum menggunting.', aktivitas: 'Membuat gambar dari potongan kertas bentuk.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'mat:shape:all',
  steps: BANGUN,
}
