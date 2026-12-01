# Keputusan

Catatan ringkas: apa, kenapa, kapan. Tambahkan di paling atas. Format: tanggal, keputusan, alasan.

## Tanpa login (Basic Auth dihapus)
Basic Auth, Edge Function Netlify, skill `deploy-basic-auth`, dan uji auth dihapus atas permintaan pemilik. Server Node tetap menyajikan `dist/` dengan header keamanan dan `/healthz`. Konsekuensi: halaman bisa dibuka siapa pun yang punya alamatnya. Isi pelajaran sudah dibuat untuk umum (tanpa data anak), tetapi pemilik perlu sadar bahwa tidak ada pembatas akses.

## 2026-11-29 · Lisensi non-komersial (PolyForm Noncommercial 1.0.0)
Repo akan publik di GitHub tetapi tidak boleh dikomersialkan. Dipilih PolyForm Noncommercial 1.0.0 karena teksnya baku, eksplisit mengizinkan lembaga pendidikan, nirlaba, dan penggunaan pribadi, serta tidak membuat kita menulis lisensi sendiri. Konsekuensi: bukan sumber terbuka menurut OSI (disebut *source-available* di README). Komponen pihak ketiga tetap di lisensi masing-masing (`NOTICE`). Pemegang hak cipta perlu mengisi nama di `NOTICE`.

## 2026-11-29 · (dibatalkan) Netlify dengan Basic Auth opsional lewat Edge Function
Fitur *Password Protection* Netlify berbayar, jadi login dibuat dengan Edge Function yang aktif hanya bila dua variabel lingkungan terisi. Konfigurasi setengah terisi menghasilkan 503 (gagal tertutup).

## 2026-11-29 · Catatan guru PAI dan PKN dilengkapi
Bab Sholat, Nabi Adam, Nabi Nuh, dan Aturan di Lingkungan Keluarga kini punya empat catatan lengkap (skrip, pemantik, kesalahan umum, aktivitas) di setiap bagian. Catatan baru hanya memakai fakta yang sudah ada di slide. Bagian keagamaan sebaiknya ditinjau guru.

## 2026-11-28 · (dibatalkan) Basic Auth lewat server kecil, bukan di berkas statis
Berkas statis tidak bisa memasang login. `server/server.mjs` tanpa dependensi menyajikan `dist/`. Satu kredensial bersama cukup untuk kebutuhan guru. Akun per orang sengaja tidak dibuat. Artifact Claude yang dipublikasikan tidak memakai server ini.

## 2026-11-29 · Nama Ankura, logo, dan layar pembuka
Merek tidak menyebut jenjang: tagline hanya "Media belajar" karena kelas 1 baru MVP. Nama dipilih dari kata Sanskerta *ankura* (tunas). "Lentera Edukasi" dan "Tunas Kelas" ditolak karena terlalu umum dan sudah dipakai banyak lembaga pendidikan. Catatan: `ankura.com` milik firma konsultan Ankura Consulting Group (bidang berbeda), jadi pakai domain lain seperti `.id`, dan cek merek di PDKI sebelum dipakai luas. Bentuk logo dan nama hanya hidup di `scripts/gen-brand.py`, yang menulis `brand/*.svg`, `src/brand/brandAssets.ts`, dan favicon di `index.html`. Favicon disisipkan sebagai data URI karena build satu berkas. Layar pembuka (`src/app/Splash.tsx`) tampil sekali setiap aplikasi dibuka, tanpa menyimpan apa pun, dan dilewati bila ada `#hash`, `?nosplash`, atau browser otomatis (`navigator.webdriver`), supaya audit dan tangkapan layar tidak tertahan. `?splash=1` memaksanya tampil.

## 2026-11-28 · Satu sumber karakter orang
Karakter lama (lingkaran rambut + lengkung dahi) terlihat aneh. Digambar ulang di `shared/art-kit/primitives.tsx` (`Person`, `Head`, `lookOf`) dengan rambut per tokoh, telinga, leher, alis, tangan, sepatu, dan hijab berwarna berbeda dari baju. `Actor` PJOK memakai `Head` yang sama. Mia dan Kid tidak diubah karena sudah detail.

## 2026-11-28 · Jumlah slide dibaca dari kode
Skrip audit dulu berisi angka tangan per pelajaran dan sering usang. Sekarang `scripts/lessons.mjs` memuat registry `src/modules/index.ts` lewat Vite SSR dan audit memakai hasilnya.

## 2026-11-28 · Daftar mapel 5 kolom
Dengan 9 sampai 11 mapel, grid otomatis menghasilkan 3 baris di 1280×720 dan harus di-scroll. Di lebar lebih dari 1100 px dipaksa 5 kolom (2 baris). Di layar 844×390 daftar tetap boleh di-scroll.

## Perbaikan sumber (isi pelajaran)
- **Bahasa Indonesia**: suku kata dalam materi "lo-mpat / lo-mba / lo-nceng" salah pisah. Diganti suku kata lo- yang benar dan guru diberi tahu.
- **Bahasa Arab, angka**: judul bagian menyebut "10 sampai 90", tetapi daftar hanya sampai 50. Mengikuti daftar (sampai 50).
- **Tahsin dan Matematika**: urutan dan jumlah slide disusun sendiri dari ringkasan sumber. Isi Arab dan angka perlu diperiksa guru.

## Batas yang disengaja
Tanpa audio, tanpa simpan progres, tanpa avatar, tanpa akun murid, tanpa backend. Lihat `CONTEXT.md`.

## Arsitektur modular: modules / features / shared (v0.0.2)

Struktur lama dikelompokkan per jenis berkas (`art/`, `content/`, `screens/`), sehingga satu mapel tersebar di empat folder dan `content.ts` serta `Art.tsx` harus diubah setiap mapel baru. Sekarang satu mapel = satu folder (`modules/<mapel>/`) berisi ikon, ilustrasi, dan konten per kelas. `shared/` memuat dasar yang tidak tahu mapel mana pun, `features/` memuat layar dan pemutar, `app/` merangkai.

Pilihan penting:
- **Kelas adalah subfolder konten, mapel adalah modul.** Menambah kelas 2 tidak mengubah struktur.
- **Registry, bukan impor langsung.** `features/` hanya mengenal `modules/index.ts`. Ilustrasi didaftarkan per modul (`registerArt`), engine lewat `ModuleDef.engines`.
- **Kontrak engine** (`Panel`, `Content`, `Footer`, `Thumb`) menggantikan percabangan `if (face)` di Player. Engine `face` pindah ke `modules/inggris/face`; bentuk langkahnya (`FaceStep`) tetap di `shared/core` supaya union `Lesson` tidak bergantung pada modul.
- **Aturan impor ditegakkan mesin**, bukan konvensi: `npm run check:deps` (skrip tanpa dependensi) gagal bila `shared` mengimpor ke atas, modul saling impor, atau ada siklus. dependency-cruiser dicoba lebih dulu tetapi belum mendukung TypeScript 7.
- **Hash tautan langsung** tetap huruf kecil tanpa tanda hubung dan unik secara global (bukan per kelas), supaya `#sholat` tidak berubah artinya saat kelas bertambah.
- **Dua build**: web biasa (beberapa chunk) untuk hosting; `build:offline` satu berkas untuk dibuka dari `file://`, dipakai audit dan tangkapan layar.
- Benda gambar yang dipakai dua modul (`Ball`, `Cup`, `Tooth`, `Actor`) dipindah ke `shared/art-kit`, bukan dibiarkan modul saling impor.
- Warna dan font satu sumber di `shared/design/tokens.ts` (sebelumnya `PINK` didefinisikan lima kali).
- Belum dikerjakan: memecah `styles.css` per fitur, dan memuat modul secara lazy per mapel. Keduanya aman ditunda sampai ukuran bundel atau berkas CSS menjadi masalah.

## Karakter dari SVG referensi dan gaya soft flat

- Keputusan: karakter manusia dan mainan utama memakai SVG referensi yang dilapis ulang oleh generator, bukan digambar prosedural di kode.
- Alasan: kualitas visual jauh lebih baik, konsisten, dan tetap bisa dianimasikan per lapisan (kedip, angguk). Bayi dibuat sendiri mengikuti resep yang sama.
- Konsekuensi: ukuran bundel naik (data karakter ±60 KB sebelum gzip); karakter lebih lebar sehingga adegan padat perlu jarak lebih longgar; hijab ibu/nenek putih dan bibi ungu sesuai referensi.
- Provenans: boy dan girl dari sumber resmi gratis; sisanya dibuat ulang lewat Figma AI dari keduanya. Isi nama sumber dan lisensi di `assets/characters/README.md`.

## PLBJ kelas 1 (Cemilan, Transportasi, Banjir)

- Mapel baru `plbj` dengan awalan ilustrasi `jkt`. Semua gambar digambar di kode bergaya soft flat, tanpa foto: foto web berbeda gaya dengan aplikasi, perlu atribusi lisensi per gambar, dan menambah ukuran build satu berkas.
- Isi mengikuti Pembahasan guru. Disusun sendiri (perlu diperiksa guru): pembagian slide dan bagian, tabel ringkasan, label gambar, dan catatan guru (skrip, pemantik, kesalahan, aktivitas).
- Dicek ke sumber web: delman sejak 2023 hanya boleh beroperasi di sekitar Monas pada Sabtu dan Minggu; teks sumber "masih bisa ditemui di sekitar Monas atau Kota Tua" dipertahankan.
