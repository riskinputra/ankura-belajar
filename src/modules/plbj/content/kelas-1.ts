import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>
const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene: number, heading: string, lines: string[], art: string): S => ({ scene, kind: 'fact', heading, lines, art })
const list = (scene: number, heading: string, items: string[], art: string, lines?: string[]): S => ({ scene, kind: 'list', heading, items, lines, art })

/* ------------------------------------------------------------ Cemilan khas Betawi */

const CEMILAN_STEPS = build('cemilan', [
  fact(0, 'Apa itu cemilan?', ['Makanan ringan atau kudapan', 'Dimakan di luar waktu makan utama', 'Bukan sarapan, makan siang, atau makan malam'], 'jkt:snack:what'),
  list(0, 'Kapan makan cemilan?', ['Saat bersantai bersama keluarga', 'Saat menjamu tamu', 'Saat ada acara perayaan'], 'jkt:snack:when'),
  list(0, 'Sebelum makan cemilan', ['Cuci tangan', 'Membaca basmalah', 'Makan dengan tangan kanan', 'Pastikan halal dan thayyib (baik dan bersih)'], 'jkt:snack:adab'),
  fact(1, 'Cemilan khas Betawi', ['Rasanya manis, gurih, atau renyah', 'Ada dua jenis: kue kering dan kue basah'], 'jkt:snack:two'),
  fact(1, 'Kue kering', ['Renyah dan tidak banyak mengandung air', 'Bisa disimpan lama di dalam stoples'], 'jkt:snack:dry'),
  fact(1, 'Kue basah', ['Lembut, empuk, atau kenyal', 'Mengandung santan atau gula merah', 'Langsung dimakan karena tidak tahan lama'], 'jkt:snack:wet'),
  {
    scene: 1,
    kind: 'table',
    heading: 'Kering dan basah',
    rows: [
      ['Jenis', 'Tekstur', 'Disimpan'],
      ['Kue kering', 'Renyah', 'Lama, di stoples'],
      ['Kue basah', 'Lembut, kenyal', 'Langsung dimakan'],
    ],
    art: 'jkt:snack:two',
  },
  fact(2, 'Kue akar kelapa', ['Panjang bergerigi seperti akar kelapa', 'Rasanya manis dan gurih'], 'jkt:kue:akar'),
  fact(2, 'Kue kembang goyang', ['Cantik seperti kelopak bunga yang mekar', 'Tipis dan renyah'], 'jkt:kue:kembang'),
  fact(2, 'Biji ketapang', ['Kecil-kecil seperti biji buah ketapang', 'Manis gurih dari kelapa sangrai'], 'jkt:kue:ketapang'),
  fact(2, 'Rengginang', ['Dari beras ketan yang dikeringkan lalu digoreng', 'Sangat renyah dan gurih'], 'jkt:kue:rengginang'),
  fact(3, 'Kue cucur', ['Bulat pipih, bagian tengahnya tebal', 'Dari tepung beras dan gula merah'], 'jkt:kue:cucur'),
  fact(3, 'Kue pepe', ['Kue lapis khas Betawi', 'Kenyal, berwarna-warni, dan manis'], 'jkt:kue:pepe'),
  fact(3, 'Kue dongkal', ['Dari tepung beras dan gula aren yang dikukus', 'Ditaburi kelapa parut'], 'jkt:kue:dongkal'),
  fact(3, 'Kue rangi', ['Dari tepung sagu dan kelapa parut yang dipanggang', 'Disiram saus gula merah kental'], 'jkt:kue:rangi'),
  fact(3, 'Kue pancong', ['Berbentuk setengah lingkaran', 'Dari tepung beras dan santan', 'Gurih, sering ditaburi gula pasir'], 'jkt:kue:pancong'),
  list(4, 'Kue kering', ['Akar kelapa', 'Kembang goyang', 'Biji ketapang', 'Rengginang'], 'jkt:snack:jar'),
  list(4, 'Kue basah', ['Kue cucur', 'Kue pepe', 'Kue dongkal', 'Kue rangi', 'Kue pancong'], 'jkt:snack:plate'),
])

export const CEMILAN: Lesson = {
  id: 'cemilan',
  hash: 'cemilan',
  engine: 'slide',
  title: 'Cemilan Khas Betawi',
  desc: 'Pengertian cemilan, kue kering dan kue basah khas Betawi',
  goals: ['Menjelaskan arti cemilan', 'Membedakan kue kering dan kue basah', 'Menyebutkan contoh kue kering dan kue basah khas Betawi', 'Membiasakan adab sebelum makan'],
  chips: ['cemilan', 'kue kering', 'kue basah', 'Betawi'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Apa itu cemilan', notes: { skrip: 'Tanyakan apa yang anak makan sepulang sekolah. Jelaskan cemilan adalah makanan ringan di luar waktu makan utama. Ulangi adab sebelum makan bersama-sama.', pemantik: 'Kapan biasanya kamu makan cemilan di rumah?', kesalahan: 'Anak menyebut nasi dan lauk sebagai cemilan. Luruskan: itu makan utama, cemilan lebih ringan.', aktivitas: 'Peragakan bersama: cuci tangan, baca basmalah, ambil dengan tangan kanan.' } },
    { title: 'Kue kering dan kue basah', notes: { skrip: 'Tunjukkan dua contoh atau gambar: satu renyah di stoples, satu lembut di piring. Ajak anak meraba atau membayangkan teksturnya.', pemantik: 'Kue mana yang bisa disimpan lama di stoples?', kesalahan: 'Mengira kue basah itu kue yang basah karena air. Basah artinya lembut dan tidak tahan lama.', aktivitas: 'Anak mengelompokkan kartu gambar kue ke dua kotak: kering dan basah.' } },
    { title: 'Contoh kue kering', notes: { skrip: 'Sebut nama kue sambil menunjuk gambarnya. Kaitkan nama dengan bentuknya: akar, kembang, biji.', pemantik: 'Kenapa namanya kembang goyang?', kesalahan: 'Kue akar kelapa dikira dari akar pohon kelapa. Namanya karena bentuknya mirip akar.', aktivitas: 'Tebak kue dari bentuk yang digambar guru di papan.' } },
    { title: 'Contoh kue basah', notes: { skrip: 'Tunjukkan gambar kue satu per satu. Sebut bahannya yang mudah dikenal anak: tepung beras, santan, gula merah, kelapa parut.', pemantik: 'Kue mana yang berwarna-warni dan berlapis?', kesalahan: 'Kue rangi dan kue pancong tertukar karena bentuknya mirip. Rangi disiram saus gula merah, pancong ditaburi gula pasir.', aktivitas: 'Menempel atau mewarnai gambar kue pepe dengan lapisan warna.' } },
    { title: 'Ayo ingat', notes: { skrip: 'Bacakan dua daftar. Minta anak menyebut kue kesukaannya dan jenisnya.', pemantik: 'Kue Betawi apa yang pernah kamu makan?', kesalahan: 'Rengginang dikira kue basah karena dari ketan. Rengginang digoreng kering dan renyah.', aktivitas: 'Permainan berdiri jika kue kering, duduk jika kue basah.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'jkt:kue:kembang',
  steps: CEMILAN_STEPS,
}

/* ------------------------------------------------------------ Alat transportasi */

const TRANSPORT_STEPS = build('transportasi', [
  fact(0, 'Apa itu transportasi?', ['Alat atau kendaraan', 'Untuk memindahkan orang atau barang', 'Dari satu tempat ke tempat lain'], 'jkt:move:what'),
  list(0, 'Transportasi memudahkan kita', ['Pergi ke sekolah', 'Bekerja', 'Beribadah', 'Berkunjung ke rumah saudara'], 'jkt:move:use'),
  fact(1, 'Tiga jenis transportasi', ['Darat, air, dan udara', 'Dibagi menurut tempat kendaraan itu berjalan'], 'jkt:move:three'),
  fact(1, 'Transportasi darat', ['Berjalan di jalan raya atau di atas rel', 'Mobil, sepeda motor, bus, kereta api'], 'jkt:move:land'),
  fact(1, 'Transportasi air', ['Berjalan di atas air', 'Kapal feri dan perahu motor', 'Misalnya menuju Kepulauan Seribu'], 'jkt:move:water'),
  fact(1, 'Transportasi udara', ['Terbang di udara', 'Untuk perjalanan jauh antarpulau atau antarnegara', 'Pesawat terbang, misalnya dari Bandara Halim Perdanakusuma'], 'jkt:move:air'),
  fact(2, 'Delman atau sado', ['Kereta beroda dua atau empat', 'Ditarik oleh kuda', 'Kini masih ada di sekitar Monas dan Kota Tua'], 'jkt:old:delman'),
  fact(2, 'Becak', ['Beroda tiga', 'Digerakkan dengan dikayuh, memakai tenaga manusia'], 'jkt:old:becak'),
  fact(2, 'Bemo', ['Kendaraan bermotor roda tiga', 'Dulu menjadi angkutan umum jarak dekat'], 'jkt:old:bemo'),
  fact(2, 'Oplet', ['Mobil angkutan umum kecil', 'Sangat terkenal di Jakarta zaman dahulu'], 'jkt:old:oplet'),
  fact(3, 'Transjakarta', ['Bus besar', 'Punya jalur khusus agar tidak terjebak macet'], 'jkt:new:tj'),
  fact(3, 'KRL Commuter Line', ['Kereta listrik', 'Menghubungkan Jakarta dengan Bogor, Depok, Tangerang, dan Bekasi'], 'jkt:new:krl'),
  fact(3, 'MRT', ['Moda Raya Terpadu, kereta modern', 'Sebagian di bawah tanah, sebagian di jalan layang'], 'jkt:new:mrt'),
  fact(3, 'LRT', ['Lintas Raya Terpadu, kereta ringan', 'Berjalan di atas jalur layang'], 'jkt:new:lrt'),
  fact(3, 'Angkutan daring', ['Ojek motor atau taksi mobil', 'Dipesan lewat aplikasi di telepon genggam'], 'jkt:new:online'),
  {
    scene: 4,
    kind: 'table',
    heading: 'Dulu dan sekarang',
    rows: [
      ['Masa lalu', 'Masa kini'],
      ['Delman', 'Transjakarta'],
      ['Becak', 'KRL'],
      ['Bemo', 'MRT dan LRT'],
      ['Oplet', 'Angkutan daring'],
    ],
    art: 'jkt:move:then',
  },
  fact(4, 'Semakin modern', ['Dari yang sederhana', 'Menjadi lebih modern dan cepat'], 'jkt:move:then'),
])

export const TRANSPORTASI: Lesson = {
  id: 'transportasi',
  hash: 'transportasi',
  engine: 'slide',
  title: 'Alat Transportasi di Jakarta',
  desc: 'Transportasi darat, air, udara, dulu dan kini di Jakarta',
  goals: ['Menjelaskan arti transportasi', 'Menyebutkan transportasi darat, air, dan udara', 'Mengenal alat transportasi masa lalu dan masa kini di Jakarta'],
  chips: ['darat', 'air', 'udara', 'masa lalu', 'masa kini'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Apa itu transportasi', notes: { skrip: 'Tanyakan cara anak berangkat ke sekolah hari ini. Kumpulkan jawaban, lalu jelaskan semua itu disebut transportasi.', pemantik: 'Naik apa kamu ke sekolah tadi pagi?', kesalahan: 'Berjalan kaki dianggap alat transportasi. Transportasi adalah alat atau kendaraan.', aktivitas: 'Anak menyebut tempat yang dituju dan kendaraannya.' } },
    { title: 'Darat, air, udara', notes: { skrip: 'Gambar tiga kotak di papan: jalan, laut, langit. Tempelkan kendaraan ke kotak yang tepat.', pemantik: 'Kalau mau ke Kepulauan Seribu, naik apa?', kesalahan: 'Kereta api dikira bukan transportasi darat karena berjalan di rel. Rel ada di darat.', aktivitas: 'Menggolongkan gambar kendaraan ke tiga kelompok.' } },
    { title: 'Masa lalu', notes: { skrip: 'Ceritakan Jakarta zaman dahulu. Tunjukkan delman, becak, bemo, dan oplet. Tekankan cara bergeraknya: kuda, dikayuh, mesin.', pemantik: 'Siapa yang menggerakkan becak?', kesalahan: 'Bemo dan oplet tertukar. Bemo roda tiga, oplet mobil kecil roda empat.', aktivitas: 'Tanyakan ke orang tua atau kakek-nenek kendaraan yang dulu mereka naiki.' } },
    { title: 'Masa kini', notes: { skrip: 'Tunjukkan kendaraan modern. Bedakan bus dengan jalur khusus dan tiga jenis kereta.', pemantik: 'Kereta mana yang berjalan di bawah tanah?', kesalahan: 'MRT dan LRT dianggap sama. MRT sebagian di bawah tanah, LRT di jalur layang.', aktivitas: 'Anak memeragakan naik kendaraan umum dengan tertib: antre dan memberi tempat duduk.' } },
    { title: 'Dulu dan sekarang', notes: { skrip: 'Bandingkan pasangan kendaraan dulu dan sekarang. Simpulkan: semakin modern dan cepat.', pemantik: 'Kenapa sekarang orang memilih kendaraan yang cepat?', kesalahan: 'Menganggap kendaraan lama sudah tidak ada sama sekali. Beberapa masih ada untuk wisata.', aktivitas: 'Menjodohkan gambar kendaraan masa lalu dengan masa kini.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'jkt:new:mrt',
  steps: TRANSPORT_STEPS,
}

/* ------------------------------------------------------------ Bahaya banjir */

const BANJIR_STEPS = build('banjir', [
  fact(0, 'Apa itu banjir?', ['Air meluap melebihi batas biasa', 'Menggenangi daratan, jalan, dan rumah', 'Tempat yang biasanya kering'], 'jkt:flood:what'),
  fact(1, 'Hujan sangat deras', ['Curah hujan sangat tinggi', 'Berlangsung terus dalam waktu lama'], 'jkt:flood:rain'),
  fact(1, 'Membuang sampah sembarangan', ['Sampah masuk ke selokan, got, atau sungai', 'Aliran air menjadi tersumbat'], 'jkt:flood:trash'),
  fact(1, 'Tanah resapan berkurang', ['Tanah dan pepohonan berganti beton dan aspal', 'Air hujan tidak bisa meresap'], 'jkt:flood:concrete'),
  fact(1, 'Sungai meluap', ['Air sungai melimpah', 'Ada kiriman air dari dataran tinggi'], 'jkt:flood:river'),
  fact(1, 'Rob', ['Air pasang laut', 'Menggenangi pesisir di utara Jakarta'], 'jkt:flood:rob'),
  fact(2, 'Kegiatan terganggu', ['Anak sulit berangkat ke sekolah', 'Orang tua sulit pergi bekerja'], 'jkt:flood:school'),
  fact(2, 'Barang rusak', ['Rumah, perabot, buku, dan kendaraan', 'Terendam dan rusak'], 'jkt:flood:damage'),
  list(2, 'Timbul penyakit', ['Gatal-gatal pada kulit', 'Diare', 'Demam', 'Flu'], 'jkt:flood:sick', ['Air banjir itu kotor']),
  fact(2, 'Jalanan macet', ['Banyak jalan tidak bisa dilewati', 'Terjadi kemacetan panjang'], 'jkt:flood:jam'),
  fact(3, 'Kebersihan sebagian dari iman', ['Menjaga lingkungan tetap bersih', 'Kita bisa ikut mencegah banjir'], 'jkt:flood:clean'),
  fact(3, 'Buang sampah pada tempatnya', ['Jangan buang sampah ke selokan atau sungai'], 'jkt:flood:bin'),
  fact(3, 'Bersihkan selokan', ['Kerja bakti bersama keluarga dan warga', 'Agar air mengalir lancar'], 'jkt:flood:gutter'),
  fact(3, 'Menanam pohon', ['Di halaman rumah atau di dalam pot', 'Agar tanah menyerap air hujan'], 'jkt:flood:plant'),
  fact(3, 'Biopori dan sumur resapan', ['Lubang di tanah di rumah dan sekolah', 'Membantu air hujan masuk ke dalam tanah'], 'jkt:flood:biopori'),
  fact(3, 'Hemat air', ['Gunakan air secukupnya', 'Jaga kebersihan setiap hari'], 'jkt:flood:save'),
])

export const BANJIR: Lesson = {
  id: 'banjir',
  hash: 'banjir',
  engine: 'slide',
  title: 'Bahaya Banjir di Jakarta',
  desc: 'Pengertian, penyebab, dampak, dan cara mencegah banjir',
  goals: ['Menjelaskan arti banjir', 'Menyebutkan penyebab dan dampak banjir di Jakarta', 'Melakukan kebiasaan baik untuk mencegah banjir'],
  chips: ['banjir', 'sampah', 'selokan', 'pohon', 'biopori'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Apa itu banjir', notes: { skrip: 'Tanyakan apakah anak pernah melihat jalan tergenang. Jelaskan banjir dengan contoh gelas yang diisi air sampai meluap.', pemantik: 'Ke mana air pergi kalau gelasnya sudah penuh?', kesalahan: 'Genangan kecil sehabis hujan dianggap banjir. Banjir menggenangi tempat yang biasanya kering, sampai ke rumah dan jalan.', aktivitas: 'Peragaan gelas meluap di atas nampan.' } },
    { title: 'Penyebab banjir', notes: { skrip: 'Bahas satu per satu. Tekankan penyebab yang bisa kita cegah: membuang sampah sembarangan.', pemantik: 'Apa yang terjadi kalau selokan penuh sampah?', kesalahan: 'Menganggap banjir hanya karena hujan. Kebiasaan manusia juga menjadi penyebab.', aktivitas: 'Peragaan saringan tersumbat kertas: air tidak bisa lewat.' } },
    { title: 'Dampak banjir', notes: { skrip: 'Ceritakan dengan tenang tanpa menakut-nakuti. Hubungkan dengan pengalaman anak, misalnya sekolah diliburkan.', pemantik: 'Kenapa kita tidak boleh bermain di air banjir?', kesalahan: 'Bermain air banjir dianggap seru. Air banjir kotor dan bisa membuat sakit.', aktivitas: 'Anak menyebut satu dampak dan cara menghindarinya.' } },
    { title: 'Mencegah banjir', notes: { skrip: 'Kaitkan dengan kebersihan sebagian dari iman. Ajak anak berjanji melakukan satu kebiasaan baik.', pemantik: 'Apa yang bisa kamu lakukan hari ini agar tidak banjir?', kesalahan: 'Merasa anak kecil tidak bisa membantu. Membuang sampah pada tempatnya sudah membantu.', aktivitas: 'Memungut sampah di halaman kelas lalu membuangnya ke tempat sampah.' } },
  ],
  doneTitle: 'Hebat!',
  thumb: 'jkt:flood:plant',
  steps: BANJIR_STEPS,
}
