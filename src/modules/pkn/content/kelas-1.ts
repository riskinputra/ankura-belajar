import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))

const slides = build('aturan', [
  // 0 Macam-macam aturan
  { scene: 0, kind: 'fact', heading: 'Aturan di rumah', lines: ['Ada aturan berdasarkan waktu', 'Ada aturan berdasarkan kegiatan'], art: 'pkn:house' },
  { scene: 0, kind: 'list', heading: 'Aturan pagi hari', items: ['Bangun tidur tepat waktu', 'Merapikan tempat tidur', 'Salat Subuh berjamaah', 'Mandi dan sarapan', 'Berpamitan sebelum ke sekolah'], art: 'pkn:time:0' },
  { scene: 0, kind: 'list', heading: 'Aturan siang dan sore', items: ['Mengucapkan salam saat pulang', 'Sepatu dan tas pada tempatnya', 'Makan siang dan tidur siang', 'Bermain secukupnya'], art: 'pkn:time:1' },
  { scene: 0, kind: 'list', heading: 'Aturan malam hari', items: ['Salat Maghrib dan Isya', 'Mengaji atau murajaah', 'Belajar dan siapkan buku esok hari', 'Menggosok gigi', 'Tidur tidak terlalu malam'], art: 'pkn:time:2' },
  { scene: 0, kind: 'list', heading: 'Aturan makan dan minum', items: ['Mencuci tangan', 'Membaca basmalah dan doa', 'Menggunakan tangan kanan', 'Duduk saat makan dan minum', 'Membaca hamdalah setelah selesai'], art: 'pkn:eat' },
  { scene: 0, kind: 'list', heading: 'Aturan bermain', items: ['Merapikan mainan setelah selesai', 'Tidak berebut dengan adik atau kakak', 'Meminta izin sebelum meminjam'], art: 'pkn:play' },
  { scene: 0, kind: 'list', heading: 'Aturan menjaga kebersihan', items: ['Membuang sampah di tempatnya', 'Menjaga kebersihan kamar', 'Mencuci kaki setelah bermain di luar'], art: 'pkn:clean' },
  // 1 Apa itu aturan keluarga
  { scene: 1, kind: 'fact', heading: 'Aturan keluarga', lines: ['Petunjuk atau kesepakatan yang dibuat bersama di rumah', 'Tentang hal yang boleh dan tidak boleh dilakukan'], art: 'pkn:sign' },
  { scene: 1, kind: 'fact', heading: 'Kenapa ada aturan?', lines: ['Supaya rumah tertib, aman, nyaman, dan penuh kasih sayang', 'Menaati aturan yang baik adalah bakti kepada orang tua (birrul walidain)'], art: 'pkn:house' },
  // 2 Pembuat aturan
  { scene: 2, kind: 'fact', heading: 'Siapa pembuat aturan?', lines: ['Orang tua, Ayah dan Ibu', 'Bersama seluruh anggota keluarga, termasuk anak-anak', 'Lewat musyawarah atau diskusi sederhana'], art: 'pkn:family' },
  { scene: 2, kind: 'fact', heading: 'Semua wajib patuh', lines: ['Ayah, Ibu, Kakak, dan Adik', 'Karena dibuat untuk kebaikan bersama'], art: 'pkn:family:all' },
  // 3 Contoh aturan
  { scene: 3, kind: 'fact', heading: 'Saat bangun tidur', lines: ['Membaca doa bangun tidur', 'Merapikan bantal dan selimut'], art: 'pkn:bed' },
  { scene: 3, kind: 'fact', heading: 'Saat keluar dan masuk rumah', lines: ['Meminta izin kepada orang tua', 'Mencium tangan orang tua', "Mengucapkan salam, Assalamu'alaikum"], art: 'pkn:door' },
  { scene: 3, kind: 'fact', heading: 'Saat makan', lines: ['Mencuci tangan', 'Berdoa sebelum dan sesudah makan', 'Menghabiskan makanan yang diambil'], art: 'pkn:eat' },
  { scene: 3, kind: 'fact', heading: 'Saat belajar dan bermain', lines: ['Mengulang pelajaran (murajaah) sebelum bermain', 'Merapikan mainan dan buku setelah dipakai'], art: 'pkn:study' },
  { scene: 3, kind: 'fact', heading: 'Saat berbicara', lines: ['Memakai kata-kata yang sopan dan lembut', 'Tidak berteriak kepada orang tua maupun saudara'], art: 'pkn:talk' },
  // 4 Mengapa patuh
  { scene: 4, kind: 'list', heading: 'Mengapa harus patuh?', items: ['Rumah rapi, bersih, dan nyaman', 'Rukun dan penuh kasih sayang', 'Kegiatan teratur, tidak terlambat', 'Terjaga dari bahaya', 'Mendapat pahala dan ridha Allah Swt.'], art: 'pkn:benefit' },
  // 5 Akibat melanggar
  { scene: 5, kind: 'fact', heading: 'Rumah berantakan dan kotor', lines: ['Contoh: mainan dan sampah tidak dirapikan'], art: 'pkn:messy' },
  { scene: 5, kind: 'fact', heading: 'Bertengkar dengan kakak atau adik', lines: ['Contoh: berebut mainan atau tidak meminta izin'], art: 'pkn:quarrel' },
  { scene: 5, kind: 'fact', heading: 'Merugikan diri sendiri', lines: ['Sakit gigi karena lupa menggosok gigi', 'Terlambat bangun karena tidur terlalu malam'], art: 'pkn:tooth' },
  { scene: 5, kind: 'fact', heading: 'Mendapat teguran', lines: ['Nasihat dari Ayah dan Ibu', 'Supaya tidak mengulangi kesalahan yang sama'], art: 'pkn:advice' },
  // 6 Nilai-nilai
  { scene: 6, kind: 'fact', heading: 'Ketaatan', lines: ['Patuh kepada orang tua', 'Wujud ketaatan kepada Allah Swt.'], art: 'pkn:value:0' },
  { scene: 6, kind: 'fact', heading: 'Kerukunan dan gotong royong', lines: ['Saling menghormati', 'Bekerja sama menjaga ketertiban rumah'], art: 'pkn:value:1' },
  { scene: 6, kind: 'fact', heading: 'Kejujuran', lines: ['Mengakui kesalahan jika lupa menjalankan aturan', 'Berusaha memperbaikinya'], art: 'pkn:value:2' },
  { scene: 6, kind: 'fact', heading: 'Kemandirian', lines: ['Terbiasa melakukan tugas sendiri', 'Tanpa harus selalu disuruh'], art: 'pkn:value:3' },
  // 7 Disiplin
  { scene: 7, kind: 'fact', heading: 'Disiplin', lines: ['Patuh dan taat pada aturan', 'Mampu mengatur waktu tanpa selalu diingatkan atau dimarahi'], art: 'pkn:clock' },
  { scene: 7, kind: 'list', heading: 'Contoh disiplin di rumah', items: ['Bangun pagi dan salat tepat waktu', 'Sepatu di rak, tas di tempat belajar', 'Belajar dan mengaji sesuai jadwal', 'Membatasi waktu televisi dan gawai'], art: 'pkn:shoes' },
  // 8 Tanggung jawab
  { scene: 8, kind: 'fact', heading: 'Tanggung jawab', lines: ['Sadar untuk melaksanakan tugas dengan sungguh-sungguh', 'Berani menanggung akibat dari perbuatan sendiri'], art: 'pkn:plant' },
  { scene: 8, kind: 'list', heading: 'Contoh tanggung jawab', items: ['Merapikan mainan dan alat sekolah', 'Menghabiskan makanan agar tidak mubazir', 'Membantu pekerjaan ringan, seperti menyiram tanaman', 'Meminta maaf dengan tulus jika salah'], art: 'pkn:plant' },
])

export const ATURAN: Lesson = {
  id: 'aturan',
  hash: 'aturan',
  engine: 'slide',
  title: 'Aturan di Lingkungan Keluarga',
  desc: 'Aturan di rumah, alasan mematuhinya, disiplin, dan tanggung jawab',
  goals: [
    'Mengenal macam-macam aturan di rumah dan siapa yang membuatnya',
    'Menceritakan contoh sikap mematuhi aturan di rumah',
    'Memahami alasan mematuhi aturan dan akibat jika melanggarnya',
    'Membiasakan disiplin dan bertanggung jawab',
  ],
  chips: ['aturan', 'musyawarah', 'disiplin', 'tanggung jawab'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Macam-macam aturan', notes: {
        skrip: 'Tanyakan dulu kegiatan anak dari bangun sampai tidur, lalu cocokkan dengan aturan di layar.',
        pemantik: 'Apa yang kamu lakukan pertama kali setiap pagi?',
        kesalahan: "Mengira aturan hanya larangan. Tunjukkan bahwa banyak aturan berupa kebiasaan baik.",
        aktivitas: "Anak mengurutkan kartu kegiatan dari pagi sampai malam.",
      } },
    { title: 'Apa itu aturan keluarga', notes: {
        skrip: 'Jelaskan aturan sebagai kesepakatan tentang boleh dan tidak boleh, bukan sekadar larangan.',
        pemantik: 'Sebutkan satu hal yang boleh dan satu yang tidak boleh di rumahmu.',
        kesalahan: "Menyebut aturan sebagai hukuman. Tekankan bahwa aturan adalah kesepakatan untuk kebaikan bersama.",
        aktivitas: "Anak menyebut satu aturan di rumahnya, lalu menggambarnya.",
      } },
    { title: 'Pembuat aturan', notes: {
        skrip: 'Tekankan orang tua membuat aturan bersama keluarga, dan semua wajib patuh, termasuk Ayah dan Ibu.',
        pemantik: "Siapa yang harus menaati aturan di rumah?",
        kesalahan: "Mengira hanya anak yang wajib patuh. Luruskan bahwa semua anggota keluarga menaatinya.",
        aktivitas: "Bermain peran: keluarga bermusyawarah menentukan satu aturan baru.",
      } },
    { title: 'Contoh aturan', notes: {
        skrip: 'Ajak anak memeragakan: salam, cium tangan, bicara lembut.',
        pemantik: 'Aturan mana yang sudah kamu lakukan di rumah?',
        kesalahan: "Menghafal contoh tanpa mengaitkannya dengan keseharian. Tanyakan contoh nyata dari rumah anak.",
        aktivitas: "Berpasangan memeragakan salam, cium tangan, dan bicara lembut.",
      } },
    { title: 'Mengapa patuh', notes: {
        skrip: 'Hubungkan tiap manfaat dengan pengalaman anak, misalnya tidak terlambat ke sekolah.',
        pemantik: "Apa untungnya kalau kita menaati aturan?",
        kesalahan: "Menyebut manfaat hanya untuk orang tua. Tunjukkan manfaatnya bagi anak sendiri.",
        aktivitas: "Anak memilih satu manfaat dan menceritakan kejadian yang pernah dialaminya.",
      } },
    { title: 'Akibat melanggar', notes: {
        skrip: 'Sampaikan akibat dengan tenang, tanpa menakut-nakuti. Arahkan ke perbaikan.',
        pemantik: 'Kalau mainan tidak dirapikan, apa yang terjadi?',
        kesalahan: "Menakut-nakuti dengan akibat. Setelah akibat, selalu lanjutkan ke cara memperbaikinya.",
        aktivitas: "Anak menyebut cara memperbaiki: merapikan, meminta maaf, atau menggosok gigi.",
      } },
    { title: 'Nilai-nilai patuh aturan', notes: {
        skrip: 'Kaitkan ketaatan kepada orang tua dengan ketaatan kepada Allah Swt.',
        pemantik: "Kenapa patuh kepada orang tua termasuk taat kepada Allah?",
        kesalahan: "Mencampur kejujuran dengan takut dimarahi. Tekankan jujur berarti berani mengakui kesalahan.",
        aktivitas: "Anak memilih satu nilai dan menyebut perbuatan yang sesuai.",
      } },
    { title: 'Disiplin di rumah', notes: {
        skrip: 'Disiplin berarti tertib tanpa harus selalu diingatkan. Beri contoh kecil yang bisa dicoba hari ini.',
        pemantik: "Apa yang kamu lakukan tanpa harus disuruh?",
        kesalahan: "Mengira disiplin berarti selalu takut. Disiplin berarti tertib atas kesadaran sendiri.",
        aktivitas: "Membuat jadwal harian bergambar bersama lalu menempelnya di rumah.",
      } },
    { title: 'Tanggung jawab', notes: {
        skrip: 'Tanggung jawab termasuk berani meminta maaf. Beri pujian pada usaha, bukan hanya hasil.',
        pemantik: 'Tugas kecil apa yang bisa kamu kerjakan sendiri di rumah?',
        kesalahan: "Mengira tanggung jawab hanya tugas berat. Mulai dari tugas kecil.",
        aktivitas: "Anak memilih satu tugas kecil untuk dikerjakan sendiri hari ini.",
      } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'pkn:family',
  steps: slides,
}
