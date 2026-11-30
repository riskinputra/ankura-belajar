import type { Lesson, Slide } from '../../../shared/core'

type S = Omit<Slide, 'id'>

const build = (prefix: string, raw: S[]): Slide[] => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))

/* ---------------------------------------------------------------- Sholat */

const sholatSlides = build('sholat', [
  // 0 Shalat fardhu
  { scene: 0, kind: 'number', big: '5', heading: 'Shalat fardhu', lines: ['Dilaksanakan lima kali dalam sehari semalam'], art: 'times:all' },
  { scene: 0, kind: 'number', big: '2', unit: 'rakaat', heading: 'Subuh', lines: ['Terbit fajar sampai menjelang matahari terbit'], art: 'times:0' },
  { scene: 0, kind: 'number', big: '4', unit: 'rakaat', heading: 'Dzuhur', lines: ['Matahari tergelincir ke barat'], art: 'times:1' },
  { scene: 0, kind: 'number', big: '4', unit: 'rakaat', heading: 'Ashar', lines: ['Bayangan benda lebih panjang dari bendanya'], art: 'times:2' },
  { scene: 0, kind: 'number', big: '3', unit: 'rakaat', heading: 'Maghrib', lines: ['Matahari terbenam sampai mega merah hilang'], art: 'times:3' },
  { scene: 0, kind: 'number', big: '4', unit: 'rakaat', heading: 'Isya', lines: ['Mega merah hilang sampai terbit fajar'], art: 'times:4' },
  { scene: 0, kind: 'number', big: '17', unit: 'rakaat', heading: 'Total sehari semalam', lines: ['2 + 4 + 4 + 3 + 4'], art: 'times:all' },
  // 1 Takbiratul ihram
  { scene: 1, kind: 'fact', heading: 'Takbiratul Ihram', lines: ['Takbir pertama sebagai tanda shalat dimulai', 'Setelah itu makan, minum, dan berbicara tidak boleh'], art: 'pose:berdiri' },
  { scene: 1, kind: 'arabic', heading: 'Berdiri tegak menghadap kiblat, angkat kedua tangan sejajar bahu atau telinga', arabic: 'اللّٰهُ أَكْبَرُ', latin: 'Allāhu Akbar', arti: 'Allah Mahabesar', art: 'pose:takbir' },
  // 2 Bersedekap
  { scene: 2, kind: 'fact', heading: 'Bersedekap', lines: ['Tangan diletakkan di atas dada', 'Tangan kanan memegang pergelangan tangan kiri', 'Mata melihat ke tempat sujud'], art: 'pose:sedekap' },
  // 3 Doa iftitah
  { scene: 3, kind: 'fact', heading: "Do'a Iftitah", lines: ['Dibaca pelan setelah takbiratul ihram', 'Pada rakaat pertama, sebelum Al-Fatihah'], art: 'pose:sedekap' },
  {
    scene: 3,
    kind: 'arabic',
    heading: "Salah satu bacaan do'a iftitah",
    arabic: 'اللّٰهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلّٰهِ كَثِيرًا، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا',
    latin: 'Allāhu akbar kabīrā, wal-ḥamdu lillāhi kaṡīrā, wa subḥānallāhi bukrataw wa aṣīlā',
    arti: 'Allah Mahabesar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, dan Mahasuci Allah pada waktu pagi dan petang',
    variants: [
      { label: 'Versi 1', arabic: '', latin: '', arti: '' },
      {
        label: 'Versi 2',
        arabic: 'اَللّٰهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اَللّٰهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اَللّٰهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ',
        latin: "Allāhumma bā'id bainī wa baina khathāyāya kamā bā'adta bainal-masyriqi wal-maghrib. Allāhumma naqqinī min khathāyāya kamā yunaqqats-tsaubul-abyadhu minad-danas. Allāhummaghsilnī min khathāyāya bits-tsalji wal-mā'i wal-barad.",
        arti: 'Ya Allah, jauhkanlah antara aku dan kesalahan-kesalahanku sebagaimana Engkau menjauhkan antara timur dan barat. Ya Allah, sucikanlah aku dari kesalahan-kesalahanku sebagaimana kain putih disucikan dari kotoran. Ya Allah, cucilah aku dari kesalahan-kesalahanku dengan salju, air, dan embun.',
        source: 'HR. Bukhari dan Muslim',
      },
    ],
    art: 'pose:sedekap',
  },
  // 4 Bacaan Al-Qur'an
  { scene: 4, kind: 'fact', heading: 'Surah Al-Fatihah', lines: ['Rukun shalat', 'Wajib dibaca pada setiap rakaat', 'Shalat tidak sah jika tidak membacanya'], art: 'quran' },
  { scene: 4, kind: 'list', heading: 'Surah pendek, dibaca setelah Al-Fatihah', lines: ['Sunnah pada rakaat pertama dan kedua'], items: ['Al-Ikhlas', 'Al-Falaq', 'An-Nas', 'Al-Kautsar'], art: 'quran' },
  // 5 Ruku'
  { scene: 5, kind: 'fact', heading: "Ruku'", lines: ['Angkat tangan, ucapkan Allāhu Akbar', 'Membungkuk, punggung dan kepala lurus', 'Tangan memegang lutut, jari direnggangkan'], art: 'pose:ruku' },
  { scene: 5, kind: 'arabic', heading: "Bacaan ruku', dibaca 3 kali", arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: "Subḥāna rabbiyal-'aẓīmi wa biḥamdih", arti: 'Mahasuci Tuhanku Yang Mahaagung dan segala puji bagi-Nya', art: 'pose:ruku', variants: [{ label: 'Versi 1', arabic: '', latin: '', arti: '' }, { label: 'Versi 2', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', latin: "Subhāna rabbiyal-'azhīm (dibaca 3 kali atau lebih)", arti: 'Maha Suci Tuhanku Yang Maha Agung.', source: 'HR. Muslim, Abu Dawud, dan Tirmidzi' }] },
  // 6 I'tidal
  { scene: 6, kind: 'fact', heading: "I'tidal", lines: ["Bangkit dari ruku' sampai berdiri tegak", 'Kedua tangan diangkat sejajar bahu atau telinga'], art: 'pose:takbir' },
  { scene: 6, kind: 'arabic', heading: 'Saat bangkit dari ruku\'', arabic: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ', latin: "Sami'allāhu liman ḥamidah", arti: 'Allah mendengar orang yang memuji-Nya', art: 'pose:takbir' },
  {
    scene: 6,
    kind: 'arabic',
    heading: 'Saat sudah berdiri tegak',
    arabic: 'رَبَّنَا لَكَ الْحَمْدُ مِلْءُ السَّمَاوَاتِ وَمِلْءُ الْأَرْضِ وَمِلْءُ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
    latin: "Rabbanā lakal-ḥamdu mil'us-samāwāti wa mil'ul-arḍi wa mil'u mā syi'ta min syai'in ba'du",
    arti: 'Ya Tuhan kami, bagi-Mu segala puji sepenuh langit dan bumi, serta sepenuh apa saja yang Engkau kehendaki setelah itu',
    variants: [
      { label: 'Versi 1', arabic: '', latin: '', arti: '' },
      { label: 'Versi 2', arabic: 'رَبَّنَا وَلَكَ الْحَمْدُ', latin: 'Rabbanā wa lakal-hamd', arti: 'Wahai Tuhan kami, bagi-Mu segala puji.', source: 'HR. Bukhari dan Muslim', extra: 'Boleh dilengkapi: Rabbanā wa lakal-hamdu hamdan katsīran thayyiban mubārakan fīh (HR. Bukhari)' },
    ],
    art: 'pose:berdiri',
  },
  // 7 Sujud
  { scene: 7, kind: 'fact', heading: 'Sujud', lines: ['Turun sambil ucapkan Allāhu Akbar, tanpa mengangkat tangan', 'Siku diangkat, tidak menempel di lantai'], art: 'pose:sujud' },
  { scene: 7, kind: 'number', big: '7', heading: 'Anggota tubuh yang menempel di lantai', items: ['Dahi dan hidung', 'Kedua telapak tangan', 'Kedua lutut', 'Ujung jari kedua kaki'], art: 'pose:sujud' },
  { scene: 7, kind: 'arabic', heading: 'Bacaan sujud, dibaca 3 kali', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ', latin: "Subḥāna rabbiyal-a'lā wa biḥamdih", arti: 'Mahasuci Tuhanku Yang Mahatinggi dan segala puji bagi-Nya', art: 'pose:sujud', variants: [{ label: 'Versi 1', arabic: '', latin: '', arti: '' }, { label: 'Versi 2', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى', latin: "Subhāna rabbiyal-a'lā (dibaca 3 kali atau lebih)", arti: 'Maha Suci Tuhanku Yang Maha Tinggi.', source: 'HR. Muslim, Abu Dawud, dan Tirmidzi' }] },
  // 8 Tuma'ninah
  { scene: 8, kind: 'fact', heading: "Tuma'ninah", lines: ['Tenang sejenak setelah satu gerakan', 'Seluruh anggota tubuh diam sempurna'], art: 'pose:ruku:pause' },
  { scene: 8, kind: 'fact', heading: 'Dilakukan saat', lines: ["Ruku'", "I'tidal", 'Sujud', 'Duduk di antara dua sujud'], art: 'pose:duduk:pause' },
  { scene: 8, kind: 'fact', heading: "Tuma'ninah adalah rukun shalat", lines: ["Shalat yang terburu-buru tanpa tuma'ninah tidak sah"], art: 'pose:sujud:pause' },
])

export const SHOLAT: Lesson = {
  id: 'sholat',
  hash: 'sholat',
  engine: 'slide',
  title: 'Sholat',
  desc: 'Nama dan rakaat, gerakan, dan bacaan shalat',
  goals: [
    'Mengetahui nama-nama shalat fardhu beserta jumlah rakaatnya',
    "Mengetahui tata cara takbiratul ihram, bersedekap, ruku', i'tidal, dan sujud",
    "Mengetahui do'a iftitah dan bacaan Al-Qur'an dalam shalat",
    "Mengetahui tuma'ninah",
  ],
  chips: ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Shalat fardhu', notes: {
        skrip: 'Tunjuk lima waktu di layar satu per satu, sebut nama dan jumlah rakaatnya bersama anak.',
        pemantik: 'Shalat apa yang pernah kamu lihat ayah atau ibu kerjakan?',
        kesalahan: "Menghafal jumlah rakaat sekaligus. Cukup kenalkan nama waktu dulu, rakaat menyusul bertahap.",
        aktivitas: "Anak menyusun kartu lima waktu sesuai urutan dari pagi sampai malam.",
      } },
    { title: 'Takbiratul ihram', notes: {
        skrip: 'Peragakan berdiri tegak, angkat tangan, ucapkan Allāhu Akbar.',
        pemantik: 'Kita menghadap ke arah mana saat shalat?',
        kesalahan: "Takbir sambil bergerak atau belum menghadap kiblat. Ajak diam sejenak, lalu mulai.",
        aktivitas: "Berlatih bersama: berdiri tegak, angkat tangan, ucapkan Allāhu Akbar.",
      } },
    { title: 'Bersedekap', notes: {
        skrip: 'Peragakan posisi tangan di atas dada dan pandangan ke tempat sujud.',
        pemantik: "Tangan kita diletakkan di bagian tubuh yang mana?",
        kesalahan: "Tangan menjuntai atau mata menoleh. Ingatkan tangan di dada dan mata ke tempat sujud.",
        aktivitas: "Anak memeragakan bersedekap, teman memeriksa letak tangan dan arah pandangnya.",
      } },
    { title: "Do'a iftitah", notes: {
        skrip: 'Bacakan pelan-pelan, minta anak mendengarkan dulu. Tidak perlu hafal sekaligus.',
        pemantik: "Setelah takbir, apa yang kita baca pelan-pelan?",
        kesalahan: "Menuntut anak langsung hafal dua versi. Dengarkan satu versi dulu dan jelaskan bahwa ada lebih dari satu bacaan yang diajarkan.",
        aktivitas: "Guru membacakan sepotong-sepotong, anak menirukan satu bagian setiap pertemuan.",
      } },
    { title: "Bacaan Al-Qur'an", notes: {
        skrip: 'Fokus pada Al-Fatihah sebagai rukun. Surah pendek boleh dikenalkan lewat nama dulu.',
        pemantik: "Surah apa yang wajib dibaca di setiap rakaat?",
        kesalahan: "Mengira surah pendek wajib di setiap rakaat. Yang wajib Al-Fatihah, surah pendek sunnah pada rakaat pertama dan kedua.",
        aktivitas: "Anak menyebut nama surah pendek yang pernah ia dengar, guru menuliskannya.",
      } },
    { title: "Ruku'", notes: {
        skrip: "Peragakan ruku' dengan punggung lurus. Bacakan tiga kali bersama anak.",
        pemantik: "Punggung kita seperti apa saat ruku'?",
        kesalahan: "Punggung melengkung atau kepala menunduk. Ingatkan punggung dan kepala lurus, tangan memegang lutut.",
        aktivitas: "Anak ruku' sementara teman memeriksa punggungnya lurus, lalu membaca tiga kali bersama.",
      } },
    { title: "I'tidal", notes: {
        skrip: "Bangkit dari ruku' sambil mengucapkan bacaan pertama, lalu bacaan kedua saat sudah tegak.",
        pemantik: "Apa yang kita ucapkan saat bangkit dari ruku'?",
        kesalahan: "Urutan dua bacaan tertukar. Bacaan pertama saat bangkit, bacaan kedua setelah tegak.",
        aktivitas: "Berlatih bangkit dari ruku' dengan dua bacaan, anak lain memberi tanda saat sudah tegak.",
      } },
    { title: 'Sujud', notes: {
        skrip: 'Hitung tujuh anggota tubuh bersama anak sambil menyentuh bagiannya.',
        pemantik: 'Bagian tubuh mana yang menempel di lantai?',
        kesalahan: "Siku menempel di lantai atau hidung tidak menyentuh. Ingatkan siku diangkat, dahi dan hidung menyentuh lantai.",
        aktivitas: "Anak menyentuh tujuh anggota sujud satu per satu sambil menghitung.",
      } },
    { title: "Tuma'ninah", notes: {
        skrip: 'Ajak anak diam sejenak di tiap gerakan, hitung pelan dalam hati.',
        pemantik: "Kenapa shalat tidak boleh terburu-buru?",
        kesalahan: "Berpindah gerakan terlalu cepat. Ajak berhenti sejenak sebelum lanjut.",
        aktivitas: "Memeragakan satu putaran gerakan dengan hitungan pelan di setiap gerakan.",
      } },
  ],
  doneTitle: 'Alhamdulillah!',
  thumb: 'pose:sedekap',
  steps: sholatSlides,
}

/* ------------------------------------------------------------------ Adam */

const adamSlides = build('adam', [
  // 0 Penciptaan
  { scene: 0, kind: 'fact', heading: 'Nabi Adam a.s.', lines: ['Manusia pertama yang Allah ciptakan', 'Diciptakan sebagai khalifah di bumi'], art: 'adam:clay' },
  { scene: 0, kind: 'fact', heading: 'Dari saripati tanah', lines: ['Allah menciptakan Adam langsung dari tanah', 'Lalu Allah meniupkan ruh ke dalamnya'], art: 'adam:ruh' },
  { scene: 0, kind: 'fact', heading: 'Adam berilmu', lines: ['Allah mengajarkan nama-nama seluruh benda'], art: 'adam:names' },
  // 1 Malaikat sujud
  { scene: 1, kind: 'fact', heading: 'Perintah bersujud', lines: ['Allah memerintahkan malaikat dan Iblis bersujud kepada Adam'], art: 'adam:sujud' },
  { scene: 1, kind: 'fact', heading: 'Sujud penghormatan', lines: ['Bukan sujud penyembahan', 'Penghormatan atas ilmu yang Allah berikan', 'Para malaikat selalu taat dan segera bersujud'], art: 'adam:sujud' },
  // 2 Iblis menolak
  { scene: 2, kind: 'fact', heading: 'Iblis menolak', lines: ['Merasa lebih mulia', 'Iblis dari api, Adam dari tanah'], art: 'adam:compare' },
  { scene: 2, kind: 'fact', heading: 'Akibat kesombongan', lines: ['Allah melaknat Iblis', 'Iblis diusir dari surga'], art: 'adam:laknat' },
  // 3 Perjanjian Iblis
  { scene: 3, kind: 'fact', heading: 'Permintaan Iblis', lines: ['Minta diberi umur panjang sampai hari kiamat', 'Allah mengabulkannya'], art: 'hourglass' },
  { scene: 3, kind: 'fact', heading: 'Sumpah Iblis', lines: ['Akan menyesatkan Adam dan anak cucunya', 'Kecuali hamba Allah yang ikhlas'], art: 'adam:bisik' },
  // 4 Hawa
  { scene: 4, kind: 'fact', heading: 'Adam kesepian', lines: ['Tinggal di surga yang penuh kenikmatan', 'Tetapi belum punya pasangan'], art: 'garden' },
  { scene: 4, kind: 'fact', heading: 'Allah menciptakan Hawa', lines: ['Saat Adam tertidur', 'Dari tulang rusuk Adam', 'Menjadi pendamping dan teman hidup'], art: 'adam:pair' },
  // 5 Permusuhan
  { scene: 5, kind: 'fact', heading: 'Iblis dendam', lines: ['Merasa terusir dari surga karena penciptaan Adam'], art: 'adam:bisik' },
  { scene: 5, kind: 'fact', heading: 'Musuh yang nyata', lines: ['Allah mengingatkan Adam dan Hawa', 'Iblis musuh bagi mereka dan keturunannya'], art: 'adam:pair' },
  // 6 Godaan
  { scene: 6, kind: 'fact', heading: 'Satu pohon terlarang', lines: ['Boleh menikmati semua isi surga', 'Kecuali mendekati dan memakan buah pohon khuldi'], art: 'adam:tree' },
  { scene: 6, kind: 'fact', heading: 'Tipu daya Iblis', lines: ['Membisikkan dan bersumpah palsu', 'Katanya mereka akan kekal dan menjadi seperti malaikat'], art: 'adam:bisik' },
  { scene: 6, kind: 'fact', heading: 'Adam dan Hawa tergoda', lines: ['Mereka memakan buah itu'], art: 'adam:tree:eaten' },
  { scene: 6, kind: 'fact', heading: 'Turun ke bumi', lines: ['Allah menurunkan mereka ke bumi', 'Untuk hidup sebagai khalifah', 'Mereka bertaubat atas kesalahannya'], art: 'adam:turun' },
])

export const ADAM: Lesson = {
  id: 'adam',
  hash: 'adam',
  engine: 'slide',
  title: 'Kisah Nabi Adam',
  desc: 'Penciptaan Adam, Iblis, Hawa, dan pohon khuldi',
  goals: [
    'Mengetahui kisah asal mula penciptaan Adam dan sujudnya malaikat',
    'Mengetahui penolakan sujud oleh Iblis dan akibatnya',
    'Mengetahui perjanjian Iblis kepada Allah dan permusuhannya dengan Adam dan Hawa',
    'Mengetahui kisah penciptaan Hawa dan upaya Iblis menggoda Adam dan Hawa',
  ],
  chips: ['khalifah', 'Iblis', 'Hawa', 'pohon khuldi'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Penciptaan Adam', notes: {
        skrip: 'Ceritakan Adam dari tanah dan ruh dari Allah. Ilustrasi sengaja berupa simbol, tanpa gambar wajah nabi.',
        pemantik: 'Apa itu khalifah?',
        kesalahan: "Anak bertanya seperti apa wajah Nabi Adam. Jawab bahwa wajah nabi tidak digambarkan, yang penting pelajaran dari kisahnya.",
        aktivitas: "Anak menyebut benda di sekitar yang berasal dari tanah, lalu menceritakan kembali asal penciptaan Adam.",
      } },
    { title: 'Malaikat sujud', notes: {
        skrip: 'Tekankan sujud ini penghormatan, bukan penyembahan.',
        pemantik: "Siapa yang memerintahkan malaikat bersujud?",
        kesalahan: "Menyangka sujud itu penyembahan kepada Adam. Luruskan: penghormatan atas perintah Allah, ibadah hanya kepada Allah.",
        aktivitas: "Anak menyebut cara menghormati orang yang berilmu, misalnya kepada guru.",
      } },
    { title: 'Iblis menolak', notes: {
        skrip: 'Kaitkan dengan akibat sifat sombong.',
        pemantik: 'Kenapa kita tidak boleh sombong?',
        kesalahan: "Menganggap Iblis jahat tanpa sebab. Jelaskan sebabnya: sombong dan menolak perintah Allah.",
        aktivitas: "Anak bergantian menyebut satu perbuatan yang menunjukkan sikap rendah hati.",
      } },
    { title: 'Perjanjian Iblis', notes: {
        skrip: 'Iblis minta umur panjang dan bersumpah menyesatkan, kecuali hamba yang ikhlas.',
        pemantik: "Iblis berjanji akan melakukan apa kepada manusia?",
        kesalahan: "Anak menjadi takut kepada Iblis. Tekankan hamba Allah yang ikhlas terjaga, dan kita memohon perlindungan Allah.",
        aktivitas: "Guru mengajak berdoa singkat memohon perlindungan Allah, dengan bahasa yang dikenal anak.",
      } },
    { title: 'Penciptaan Hawa', notes: {
        skrip: 'Adam kesepian, Allah menciptakan Hawa saat Adam tidur.',
        pemantik: "Siapa yang Allah ciptakan untuk menemani Adam?",
        kesalahan: "Menganggap Hawa lebih rendah. Tekankan Hawa menjadi pendamping dan teman hidup Adam.",
        aktivitas: "Anak menyebut siapa saja yang menemaninya di rumah.",
      } },
    { title: 'Permusuhan Iblis', notes: {
        skrip: 'Iblis adalah musuh yang nyata bagi manusia.',
        pemantik: "Siapa musuh yang nyata bagi manusia?",
        kesalahan: "Menyebut orang tertentu sebagai setan. Ingatkan musuh kita adalah Iblis, bukan teman atau saudara.",
        aktivitas: "Anak menyebut satu bisikan buruk yang harus ditolak, lalu menjawabnya dengan tindakan baik.",
      } },
    { title: 'Godaan Iblis', notes: {
        skrip: 'Ceritakan larangan, bisikan Iblis, lalu taubat Adam dan Hawa.',
        pemantik: 'Apa yang bisa kita lakukan kalau sudah salah?',
        kesalahan: "Hanya menyalahkan Adam dan Hawa. Tekankan akhir kisah: mereka bertaubat.",
        aktivitas: "Anak memeragakan mengucapkan maaf dan berjanji memperbaiki setelah berbuat salah.",
      } },
  ],
  doneTitle: 'Alhamdulillah!',
  thumb: 'adam:clay',
  steps: adamSlides,
}

/* ------------------------------------------------------------------- Nuh */

const nuhSlides = build('nuh', [
  // 0 Orang shalih
  { scene: 0, kind: 'fact', heading: 'Lima orang shalih', lines: ['Hidup sebelum Nabi Nuh diutus', 'Sangat dicintai masyarakatnya'], art: 'nuh:patung' },
  { scene: 0, kind: 'list', heading: 'Nama mereka', items: ['Wadd', "Suwa'", 'Yaghuts', "Ya'uq", 'Nasr'], art: 'nuh:patung' },
  { scene: 0, kind: 'fact', heading: 'Patung menjadi berhala', lines: ['Setelah mereka wafat, setan membisikkan membuat patung', 'Generasi berikutnya justru menyembah patung itu'], art: 'nuh:patung' },
  // 1 Durasi dakwah
  { scene: 1, kind: 'number', big: '950', unit: 'tahun', heading: 'Lama dakwah Nabi Nuh', lines: ["QS. Al-'Ankabut ayat 14"], art: 'hourglass' },
  { scene: 1, kind: 'fact', heading: 'Sabar dan gigih', lines: ['Terus mengajak kaumnya menyembah Allah'], art: 'hourglass' },
  // 2 Sikap kaum
  { scene: 2, kind: 'fact', heading: 'Menutup diri', lines: ['Telinga disumbat dengan jari', 'Wajah ditutup dengan pakaian'], art: 'nuh:ear' },
  { scene: 2, kind: 'fact', heading: 'Menghina dan mendustakan', lines: ['Nabi Nuh dianggap sesat', 'Pengikutnya direndahkan'], art: 'nuh:hina' },
  { scene: 2, kind: 'fact', heading: 'Hanya sedikit yang beriman', lines: ["Istri dan salah satu putranya, Kan'an, ikut menentang"], art: 'nuh:hina' },
  // 3 Jalan keluar
  { scene: 3, kind: 'fact', heading: 'Membuat bahtera', lines: ['Allah memerintahkan membuat kapal yang sangat besar', 'Dibuat di atas daratan, meski diejek kaumnya'], art: 'nuh:ark:0' },
  { scene: 3, kind: 'fact', heading: 'Banjir bandang', lines: ['Hujan lebat dan banjir menenggelamkan seluruh negeri'], art: 'nuh:ark:1' },
  { scene: 3, kind: 'fact', heading: 'Naik ke bahtera', lines: ['Orang-orang yang beriman', 'Sepasang dari setiap jenis hewan'], art: 'nuh:pairs' },
  { scene: 3, kind: 'fact', heading: 'Selamat', lines: ['Nabi Nuh dan pengikutnya selamat', 'Kaum yang ingkar tenggelam'], art: 'nuh:selamat' },
])

export const NUH: Lesson = {
  id: 'nuh',
  hash: 'nuh',
  engine: 'slide',
  title: 'Kisah Nabi Nuh',
  desc: 'Dakwah 950 tahun, kaum yang menolak, dan bahtera',
  goals: [
    'Mengetahui nama-nama orang shalih pada zaman Nabi Nuh yang dibuatkan patung',
    "Mengetahui lama dakwah Nabi Nuh",
    'Mengetahui sikap kaum Nabi Nuh terhadap dakwah',
    'Mengetahui jalan keluar yang diberikan Allah kepada Nabi Nuh',
  ],
  chips: ['Wadd', "Suwa'", 'Yaghuts', "Ya'uq", 'Nasr'],
  chipsLabel: 'Kata kunci',
  scenes: [
    { title: 'Orang shalih dan patung', notes: {
        skrip: 'Ceritakan bagaimana pengingat kebaikan lama-lama berubah jadi berhala.',
        pemantik: "Kenapa patung bisa berubah menjadi sesuatu yang disembah?",
        kesalahan: "Mengira patung itu sendiri yang buruk. Jelaskan masalahnya adalah menyembah selain Allah.",
        aktivitas: "Mengulang lima nama bersama guru sebagai pengenalan, tanpa tuntutan hafal.",
      } },
    { title: 'Lama dakwah', notes: {
        skrip: 'Bandingkan 950 tahun dengan umur kakek atau nenek anak, agar terbayang panjangnya.',
        pemantik: 'Kalau kamu harus sabar selama itu, bagaimana rasanya?',
        kesalahan: "Angka 950 tahun sulit dibayangkan. Pakai perbandingan umur keluarga dan jangan menuntut anak menghitung.",
        aktivitas: "Anak menyebut sesuatu yang ia sabar menunggu, misalnya biji tumbuh, lalu mengaitkannya dengan kesabaran Nabi Nuh.",
      } },
    { title: 'Sikap kaum Nuh', notes: {
        skrip: 'Tunjukkan tiga sikap kaumnya. Ilustrasi berupa simbol, tanpa wajah nabi.',
        pemantik: "Bagaimana sikap kaum Nuh kepada Nabi Nuh?",
        kesalahan: "Membenci istri atau putra Nuh. Fokus pada pelajaran: menolak kebenaran membawa akibat berat.",
        aktivitas: "Anak memeragakan sikap mendengarkan dengan baik, kebalikan dari menutup telinga.",
      } },
    { title: 'Jalan keluar', notes: {
        skrip: 'Ceritakan bahtera, banjir, hewan berpasangan, dan keselamatan orang beriman.',
        pemantik: "Siapa saja yang naik ke bahtera?",
        kesalahan: "Menjadikan banjir sebagai cerita menakutkan. Tekankan keselamatan bagi orang beriman dan pelajaran kesabaran.",
        aktivitas: "Anak menyusun kartu hewan berpasangan lalu menyebut pasangannya.",
      } },
  ],
  doneTitle: 'Alhamdulillah!',
  thumb: 'nuh:ark:1',
  steps: nuhSlides,
}
