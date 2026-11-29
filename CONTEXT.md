# CONTEXT.md

Konteks produk dan keputusan desain Ankura (media belajar). Baca ini sebelum mengubah apa pun yang terlihat oleh guru atau anak. Cara kerja teknis ada di `AGENTS.md`, detail ada di `docs/`.

## Apa ini

Media belajar berbasis web untuk **SD/SDIT di Indonesia**. Kelas 1 adalah MVP, jenjang lain menyusul, jadi jangan menaruh "kelas 1" di nama, logo, atau tagline. Guru atau orang tua **menyajikannya di depan anak**. Anak tidak mengoperasikannya sendiri. Dipakai di tablet Android posisi landscape, dan juga nyaman di desktop.

## Prinsip produk

- **Disajikan orang dewasa.** Teks ditulis untuk dibacakan atau ditunjuk guru. Tombol ada untuk guru, bukan untuk anak.
- **Tanpa audio.** Guru yang membacakan. Jangan menambah suara, narasi, atau efek bunyi.
- **Tanpa simpan progres, tanpa avatar, tanpa akun murid.** Tidak ada penyimpanan data anak.
- **Satu ide per layar.** Tulisan besar, sedikit kata, satu ilustrasi. Teks kecil hanya untuk catatan guru.
- **Kata di layar selalu dari kode.** Label dan tulisan di dalam ilustrasi ditulis sebagai teks SVG, tidak pernah ditempel sebagai gambar.
- **Tampil seperti aplikasi.** Tanpa navbar atau footer web. Gerak halus ala Stories memakai Motion.
- **Bahasa Indonesia** untuk semua antarmuka dan catatan guru. Isi mapel Bahasa Inggris dan Bahasa Arab memakai bahasa tersebut dengan arti dalam Bahasa Indonesia.

## Alur pengguna

Pilih kelas, lalu mapel, lalu bab. Setelah itu muncul lembar persiapan (tujuan, kata kunci). Lalu presentasi layar penuh dengan bilah kemajuan bergaya Stories. Terakhir layar Selesai. Catatan guru (skrip, pemantik, kesalahan umum, aktivitas) dibuka lewat lembar sisi dari presentasi.

Hanya Kelas 1 yang aktif. Kelas 2 sampai 6 ditandai "Segera".

## Gaya visual

- Ilustrasi datar (flat), tampak depan, warna hangat, bentuk membulat. Latar panel biru muda dengan lingkaran cahaya putih.
- Karakter orang: kepala lonjong dengan telinga, alis, mata berkilau, senyum, pipi merona. Rambut berbeda per tokoh agar siluetnya terbaca. Hijab dibuat terpisah dari warna baju dan diberi lipatan.
- Warna utama: `CORAL #FF6A57`, `TEAL #1FA38A`, `SUN #FFC83D`, `INK #1B2A4E`. Setiap mapel punya satu warna sendiri (lihat `SUBJECTS` di `src/content.ts`).
- Huruf: Lexend untuk antarmuka, Andika untuk huruf latin yang ramah baca-tulis, Amiri untuk Arab.
- Panggung berukuran tetap tinggi 720, lebar 1280 sampai 1760 menyesuaikan rasio layar, lalu diskalakan ke layar.

## Isi yang sudah ada

Sepuluh mapel kelas 1, 20 bab: PAI, Pendidikan Pancasila, Bahasa Inggris, Bahasa Indonesia, Seni Rupa, Informatika, PJOK, Tahsin, Matematika, Bahasa Arab. Daftar lengkap dengan alamat langsung ada di `docs/curriculum-map.md` dan bisa dicetak dengan `npm run lessons`.

## Sumber isi

Guru memberi dua berkas per mapel: `Kurikulum-N.md` (daftar tujuan) dan `Pembahasan-N.md` (materi rinci). Isi slide **harus setia pada Pembahasan**. Kalau ada salah ketik atau salah isi di sumber, perbaiki secara hati-hati, catat di `docs/decisions.md`, dan beri tahu guru. Jangan menambah fakta keagamaan, bacaan Arab, atau hadis yang tidak ada di sumber.

## Hal sensitif

- **Bacaan Al-Qur'an, doa, dan harakat** disalin persis dari sumber. Jangan mengetik ulang dari ingatan. Setelah mengubahnya, minta guru yang menguasai memeriksa.
- **Kisah Nabi**: tokoh Nabi tidak digambarkan wajahnya secara detail. Ikuti pola yang sudah ada di `src/Art.tsx` (kasus `adam` dan `nuh`).
- **Hewan, makanan, dan benda** tetap sederhana dan netral. Tidak ada merek dan tidak ada tokoh berhak cipta.

## Lisensi

PolyForm Noncommercial 1.0.0: gratis untuk mengajar, rumah, sekolah, dan lembaga nirlaba. Tidak boleh dijual atau dipakai dalam produk atau layanan berbayar. Ini memengaruhi keputusan produk: tidak ada iklan, langganan, atau fitur berbayar. Lihat `LICENSE` dan `NOTICE`.

## Batasan yang disengaja

- Tidak ada backend, database, atau analitik. Aplikasi adalah satu berkas `dist/index.html`.
- Basic Auth hanya ada di `server/server.mjs`. Berkas statis sendiri tidak bisa memasang login. Versi yang dipublikasikan sebagai artifact Claude tidak memakai Basic Auth.
- Tidak ada pengujian unit. Mutu dijaga oleh `npm run check:content` dan `npm run audit` (lihat `docs/qa.md`).
- Layar sangat kecil (di bawah sekitar 900 px lebar) hanya didukung secukupnya. Daftar mapel boleh di-scroll di sana.
