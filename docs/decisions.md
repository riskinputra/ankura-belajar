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
Karakter lama (lingkaran rambut + lengkung dahi) terlihat aneh. Digambar ulang di `artkit.tsx` (`Person`, `Head`, `lookOf`) dengan rambut per tokoh, telinga, leher, alis, tangan, sepatu, dan hijab berwarna berbeda dari baju. `Actor` PJOK memakai `Head` yang sama. Mia dan Kid tidak diubah karena sudah detail.

## 2026-11-28 · Jumlah slide dibaca dari kode
Skrip audit dulu berisi angka tangan per pelajaran dan sering usang. Sekarang `scripts/lessons.mjs` memuat `src/content/content.ts` lewat Vite SSR dan audit memakai hasilnya.

## 2026-11-28 · Daftar mapel 5 kolom
Dengan 9 sampai 10 mapel, grid otomatis menghasilkan 3 baris di 1280×720 dan harus di-scroll. Di lebar lebih dari 1100 px dipaksa 5 kolom (2 baris). Di layar 844×390 daftar tetap boleh di-scroll.

## Perbaikan sumber (isi pelajaran)
- **Bahasa Indonesia**: suku kata dalam materi "lo-mpat / lo-mba / lo-nceng" salah pisah. Diganti suku kata lo- yang benar dan guru diberi tahu.
- **Bahasa Arab, angka**: judul bagian menyebut "10 sampai 90", tetapi daftar hanya sampai 50. Mengikuti daftar (sampai 50).
- **Tahsin dan Matematika**: urutan dan jumlah slide disusun sendiri dari ringkasan sumber. Isi Arab dan angka perlu diperiksa guru.

## Batas yang disengaja
Tanpa audio, tanpa simpan progres, tanpa avatar, tanpa akun murid, tanpa backend. Lihat `CONTEXT.md`.
