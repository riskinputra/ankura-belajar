import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string, lines?: string[]): S => ({ scene, kind: 'list', heading, items, lines, art })
const syl = (scene: number, big: string, a: string[], art: string): S => ({ scene, kind: 'word', big, heading: 'Suku kata', lines: [`${a[0]}, ${a[1]}`, `${a[2]}, ${a[3]}`], art })

const SEHAT = build('sehat', [
  fact(0, 'Mengamati gambar', ['Lihat siapa saja tokohnya', 'Lihat kegiatan yang sedang dilakukan', 'Lihat wajah dan suasana: bersih atau kotor'], 'ind:sneeze'),
  fact(0, 'Menyimpulkan informasi', ['Gabungkan hasil pengamatan menjadi satu kalimat', 'Anak menutup mulut dengan siku saat bersin', 'Kita harus menutup mulut saat bersin agar kuman tidak menyebar'], 'ind:sneeze'),
  fact(1, 'Apa itu kuman?', ['Makhluk hidup yang sangat kecil', 'Tidak terlihat langsung oleh mata', 'Bisa menyebabkan penyakit jika masuk ke tubuh'], 'ind:germ'),
  list(1, 'Tempat kuman bersembunyi', ['Tangan yang kotor', 'Kuku yang panjang', 'Makanan tidak ditutup, dihinggapi lalat', 'Mainan jarang dibersihkan', 'Debu'], 'ind:germ:hide'),
  fact(1, 'Cara kuman berpindah', ['Dari tangan kotor ke mulut, hidung, atau mata', 'Dari percikan air liur saat batuk dan bersin'], 'ind:germ:move'),
  fact(2, 'Kebersihan sebagian dari iman', ['Dalam ajaran Islam, kebersihan sebagian dari iman', 'Merawat tubuh agar terhindar dari kuman dan penyakit'], 'ind:soap'),
  fact(2, 'Mencuci tangan', ['Dengan sabun dan air mengalir', 'Sebelum makan, setelah dari toilet, dan setelah bermain'], 'ind:soap'),
  fact(2, 'Mandi dua kali sehari', ['Memakai sabun', 'Agar tubuh bersih dan segar'], 'ind:bath'),
  fact(2, 'Menggosok gigi', ['Teratur setelah sarapan dan sebelum tidur malam'], 'inf:brush'),
  fact(2, 'Memotong kuku', ['Rutin, sunnah pada hari Jumat', 'Agar kuman tidak bersarang di sela kuku'], 'ind:nailcut'),
  fact(2, 'Memakai pakaian bersih', ['Ganti pakaian jika berkeringat'], 'ind:clothes'),
  fact(2, 'Menutup mulut dan hidung', ['Dengan tisu atau siku bagian dalam', 'Saat batuk atau bersin'], 'ind:sneeze'),
  fact(3, 'Mata', ['Untuk melihat dan membaca', 'Baca di tempat terang dan jangan terlalu dekat layar'], 'ind:body:eye'),
  fact(3, 'Telinga', ['Untuk mendengar suara dan nasihat', 'Bersihkan daun telinga dengan lembut', 'Jangan mendengar suara terlalu keras'], 'ind:body:ear'),
  fact(3, 'Hidung', ['Untuk bernapas dan mencium bau', 'Jaga kebersihan, pakai masker di tempat berdebu'], 'ind:body:nose'),
  fact(3, 'Mulut dan gigi', ['Untuk berbicara baik, makan, dan mengunyah', 'Rajin gosok gigi, tidak makan terlalu manis atau panas'], 'ind:body:mouth'),
  fact(3, 'Tangan', ['Untuk memegang, menulis, dan membantu', 'Cuci dengan sabun dan potong kuku'], 'ind:body:hand'),
  fact(3, 'Kaki', ['Untuk berjalan, berlari, dan melangkah ke tempat baik', 'Pakai alas kaki, cuci kaki setelah bermain'], 'ind:body:foot'),
  fact(4, 'Suku kata', ['Huruf konsonan bertemu huruf vokal', 'Contoh: k + a menjadi ka'], 'ind:syl:ka'),
  syl(4, 'ka', ['ka-ki', 'ka-sur', 'ka-ca', 'ka-lau'], 'ind:syl:ka'),
  syl(4, 'ki', ['ki-pas', 'ki-ri', 'ki-ta', 'ki-lang'], 'ind:syl:ki'),
  syl(4, 'ku', ['ku-man', 'ku-ku', 'ku-da', 'ku-cing'], 'ind:syl:ku'),
  syl(4, 'ke', ['ke-pa-la', 'ke-las', 'ke-ring', 'ke-ju'], 'ind:syl:ke'),
  syl(4, 'ko', ['ko-tor', 'ko-tak', 'ko-pi', 'ko-lam'], 'ind:syl:ko'),
  fact(5, 'Halal dan thayyib', ['Makanan halal dan thayyib: sehat dan bergizi', 'Agar tubuh tumbuh kuat dan tidak mudah sakit'], 'ind:food:2'),
  list(5, 'Makanan pokok', ['Nasi', 'Roti', 'Jagung', 'Kentang'], 'ind:food:0', ['Sumber tenaga']),
  list(5, 'Lauk-pauk', ['Ikan', 'Telur', 'Ayam', 'Daging', 'Tahu', 'Tempe'], 'ind:food:1', ['Untuk pertumbuhan']),
  list(5, 'Sayur dan buah', ['Bayam', 'Wortel', 'Brokoli', 'Pisang', 'Apel', 'Jeruk'], 'ind:food:2', ['Kaya vitamin agar tidak mudah sakit']),
  list(5, 'Minuman sehat', ['Air putih', 'Susu'], 'ind:food:3'),
  list(5, 'Makanan tidak sehat', ['Jajanan terbuka dihinggapi lalat', 'Pewarna mencolok dan pemanis buatan', 'Permen dan cokelat berlebihan', 'Minuman bersoda, terlalu dingin atau manis'], 'ind:food:bad', ['Perlu dihindari atau dibatasi']),
])

export const SEHAT_LESSON: Lesson = {
  id: 'sehat',
  hash: 'sehat',
  engine: 'slide',
  title: 'Aku Menjaga Kesehatan',
  desc: 'Kuman, merawat tubuh, suku kata k, makanan sehat',
  goals: ['Membaca dan menyimpulkan informasi dari gambar', 'Mengenal kuman dan cara mencegah penyakit', 'Menyebut anggota tubuh, fungsi, dan cara merawatnya', 'Membaca suku kata ka, ki, ku, ke, ko', 'Membedakan makanan sehat dan tidak sehat'],
  chips: ['kuman', 'sabun', 'kuku', 'ka', 'ki', 'ku', 'ke', 'ko', 'bergizi'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Gambar', notes: { skrip: 'Tunjukkan satu gambar. Tanya: siapa tokohnya, sedang apa, bagaimana suasananya? Lalu rangkum jadi satu kalimat.', pemantik: 'Kenapa anak itu menutup mulut dengan siku?', kesalahan: 'Anak hanya menyebut benda. Arahkan ke kegiatan dan suasana.', aktivitas: 'Anak menceritakan satu gambar dengan satu kalimat.' } },
    { title: 'Kuman', notes: { skrip: 'Jelaskan kuman sangat kecil, tidak terlihat, tetapi bisa membuat sakit. Tunjukkan tempat kuman bersembunyi dan cara ia berpindah.', pemantik: 'Kalau tangan kotor lalu makan, apa yang terjadi?', kesalahan: 'Anak mengira kuman bisa dilihat. Tekankan bahwa kuman tidak tampak.', aktivitas: 'Anak menunjuk gambar mana saja yang dapat menjadi tempat kuman.' } },
    { title: 'Merawat tubuh', notes: { skrip: 'Peragakan enam kebiasaan bersih. Praktikkan cuci tangan enam langkah bila ada sabun dan air.', pemantik: 'Kapan saja kita harus cuci tangan?', kesalahan: 'Cuci tangan hanya dibilas. Contohkan memakai sabun dan menggosok sela jari.', aktivitas: 'Praktik cuci tangan bersama sambil bernyanyi pendek.' } },
    { title: 'Anggota tubuh', notes: { skrip: 'Sentuh anggota tubuhmu sambil menyebut fungsi dan cara merawatnya. Ingatkan semua adalah karunia Allah Swt.', pemantik: 'Mata untuk apa? Bagaimana menjaga mata?', kesalahan: 'Fungsi dan cara merawat tertukar. Tanyakan satu per satu.', aktivitas: 'Tebak anggota tubuh dari fungsi yang disebut guru.' } },
    { title: 'Suku kata K', notes: { skrip: 'Ucapkan k lalu a, gabungkan jadi ka. Ajak anak menepuk satu tepukan tiap suku kata.', pemantik: 'Bisa menyebut benda yang diawali ka?', kesalahan: 'Membaca k dan a terpisah. Dekatkan keduanya, ucapkan lancar.', aktivitas: 'Kartu suku kata: anak memilih kartu dan membaca contoh katanya.' } },
    { title: 'Makanan', notes: { skrip: 'Kelompokkan makanan: pokok, lauk, sayur dan buah, minuman. Lalu tunjukkan yang perlu dibatasi.', pemantik: 'Sarapan tadi pagi termasuk kelompok apa?', kesalahan: 'Semua manis dianggap sehat. Jelaskan permen berlebihan merusak gigi.', aktivitas: 'Menyusun piring makan sehat dari kartu gambar.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'ind:soap',
  steps: SEHAT,
}

/* ------------------------------------------------------------------ Berlatih Supaya Bisa */

const BERLATIH = build('berlatih', [
  list(0, 'Berlatih membuat tubuh', ['Lentur', 'Sehat', 'Terampil'], 'ind:move:run'),
  fact(0, 'Berjalan dan berlari', ['Melangkahkan kaki bergantian', 'Berjalan pelan, berlari cepat'], 'ind:move:run'),
  fact(0, 'Melompat dan meloncat', ['Melompat: bertumpu satu kaki', 'Meloncat: bertumpu dua kaki'], 'ind:move:jump'),
  fact(0, 'Membungkuk dan menekuk', ['Membungkuk: melenturkan punggung ke depan', 'Menekuk lutut atau siku'], 'ind:move:bend'),
  fact(0, 'Mengayun dan memutar', ['Menggerakkan lengan atau pinggang', 'Ke kanan, kiri, depan, dan belakang'], 'ind:move:swing'),
  fact(0, 'Mendorong dan menarik', ['Memindahkan benda memakai tenaga otot', 'Tangan dan kaki'], 'ind:move:push'),
  syl(1, 'la', ['la-ri', 'la-lat', 'la-pu', 'la-ut'], 'ind:syl:la'),
  syl(1, 'li', ['li-dah', 'li-ma', 'li-hat', 'li-lin'], 'ind:syl:li'),
  syl(1, 'lu', ['lu-tut', 'lu-ka', 'lu-pa', 'lu-rus'], 'ind:syl:lu'),
  syl(1, 'le', ['le-her', 'le-bah', 'le-ma-ri', 'le-zat'], 'ind:syl:le'),
  syl(1, 'lo', ['lo-ri', 'lo-ker', 'lo-go', 'lo-tus'], 'ind:syl:lo'),
  fact(2, 'Mendorong', ['Benda bergerak menjauh dari tubuh kita, ke depan'], 'ind:push'),
  list(2, 'Contoh mendorong', ['Mendorong meja atau kursi', 'Mendorong pintu ke arah luar', 'Mendorong troli belanja atau gerobak', 'Menekan tombol bel'], 'ind:push'),
  fact(2, 'Menarik', ['Benda bergerak mendekat ke tubuh kita'], 'ind:pull'),
  list(2, 'Contoh menarik', ['Menarik laci meja', 'Menarik tali timba atau mobil-mobilan', 'Menarik pintu ke arah dalam', 'Bermain tarik tambang'], 'ind:pull'),
  {
    scene: 2,
    kind: 'table',
    heading: 'Dorong dan tarik',
    rows: [
      ['Gerak', 'Arah benda', 'Contoh'],
      ['Mendorong', 'Menjauh', 'Troli'],
      ['Menarik', 'Mendekat', 'Laci'],
    ],
    art: 'ind:push',
  },
  fact(3, 'Huruf kapital', ['Huruf besar', 'Dipakai pada tempat tertentu'], 'ind:cap:3'),
  fact(3, 'Awal kalimat', ['Huruf pertama pada awal kalimat', 'Aku rajin berolahraga setiap pagi.'], 'ind:cap:0'),
  fact(3, 'Nama orang', ['Huruf pertama nama orang', 'Budi, Siti, Ahmad, Fatimah'], 'ind:cap:1'),
  fact(3, 'Nama Allah', ['Huruf pertama nama Allah', 'Kita harus bersyukur kepada Allah Swt.'], 'ind:cap:2'),
  fact(4, 'Tanda titik ( . )', ['Di akhir kalimat berita', 'Pernyataan atau informasi biasa', 'Lani sedang berlatih melompat tali.'], 'ind:punc:0'),
  fact(4, 'Tanda tanya ( ? )', ['Di akhir kalimat tanya', 'Memakai kata apa, siapa, di mana, kapan, mengapa, bagaimana', 'Siapa yang ikut bermain bola di lapangan?'], 'ind:punc:1'),
  fact(4, 'Tanda seru ( ! )', ['Di akhir kalimat perintah, ajakan, atau seruan yang kuat', 'Ayo, kita rapikan mainan setelah selesai!', 'Tutup pintu itu dengan pelan!'], 'ind:punc:2'),
  {
    scene: 4,
    kind: 'table',
    heading: 'Tanda baca',
    rows: [
      ['Kalimat', 'Tanda', 'Contoh'],
      ['Berita', '.', 'Aku makan nasi.'],
      ['Tanya', '?', 'Siapa namamu?'],
      ['Perintah, ajakan', '!', 'Ayo bermain!'],
    ],
    art: 'ind:punc:0',
  },
])

export const BERLATIH_LESSON: Lesson = {
  id: 'berlatih',
  hash: 'berlatih',
  engine: 'slide',
  title: 'Berlatih Supaya Bisa',
  desc: 'Macam gerak, dorong dan tarik, huruf kapital, tanda baca',
  goals: ['Menyebut macam-macam gerak dasar', 'Membaca suku kata la, li, lu, le, lo', 'Membedakan benda yang didorong dan ditarik', 'Memakai huruf kapital dengan tepat', 'Memakai tanda titik, tanya, dan seru di akhir kalimat'],
  chips: ['berlari', 'melompat', 'mendorong', 'menarik', 'la', 'li', 'lu', 'le', 'lo'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Macam gerak', notes: { skrip: 'Peragakan tiap gerakan dan minta anak menirukan: berjalan, berlari, melompat, membungkuk, mengayun.', pemantik: 'Gerakan mana yang paling kamu suka?', kesalahan: 'Melompat dan meloncat tertukar. Tunjukkan satu kaki dan dua kaki.', aktivitas: 'Permainan gerak: guru menyebut gerakan, anak memeragakan.' } },
    { title: 'Suku kata L', notes: { skrip: 'Ucapkan l lalu a, gabungkan jadi la. Bacakan contoh kata dan minta anak mengulang.', pemantik: 'Kata apa yang kamu tahu diawali la?', kesalahan: 'Membaca l dan a terpisah. Ulangi pelan lalu rapatkan.', aktivitas: 'Kartu suku kata: pilih kartu dan baca contoh katanya.' } },
    { title: 'Dorong dan tarik', notes: { skrip: 'Peragakan dengan kursi dan tali. Dorong: benda menjauh. Tarik: benda mendekat.', pemantik: 'Pintu ini didorong atau ditarik?', kesalahan: 'Arah tertukar. Lihat ke mana bendanya bergerak, menjauhi atau mendekati tubuh.', aktivitas: 'Anak mencoba mendorong kursi dan menarik laci atau tali.' } },
    { title: 'Huruf kapital', notes: { skrip: 'Tunjukkan tiga tempat huruf kapital: awal kalimat, nama orang, nama Allah. Warna merah menandai huruf besar.', pemantik: 'Huruf pertama namamu ditulis besar atau kecil?', kesalahan: 'Semua huruf ditulis besar. Hanya huruf pertama yang kapital.', aktivitas: 'Anak menulis namanya dan satu kalimat dengan kapital yang tepat.' } },
    { title: 'Tanda baca', notes: { skrip: 'Baca tiga kalimat dengan intonasi berbeda: biasa, bertanya, dan menyeru. Lalu tunjukkan tandanya.', pemantik: 'Kalau bertanya, tanda apa di akhir?', kesalahan: 'Lupa menulis tanda di akhir kalimat. Ingatkan sebelum mengumpulkan tulisan.', aktivitas: 'Guru membaca kalimat, anak memilih kartu tanda yang tepat.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'ind:move:run',
  steps: BERLATIH,
}
