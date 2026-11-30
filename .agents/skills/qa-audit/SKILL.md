---
name: qa-audit
description: Memeriksa Media belajar sebelum selesai atau dirilis - build, struktur isi, tata letak 4 ukuran layar, dan ilustrasi. Pakai setelah mengubah kode, isi, atau gambar.
---

# QA

Rincian di `docs/qa.md`.

1. `npm run build` dan `npm run build:offline` harus bersih (audit dan shots memakai `dist-offline/`).
2. `npm run check:content` dan `npm run check:deps` tanpa GALAT. Tambahkan `-- --verbose` untuk melihat catatan guru yang kosong.
3. `ONLY=hash1,hash2 npm run audit` untuk bab yang disentuh, atau `npm run audit` untuk semuanya (beberapa menit). Perlu Chrome. `CHROME=/path` jika lokasinya berbeda. Hasil "bersih" di keempat ukuran.
4. `npm run shots -- '[...]'` untuk slide yang gambarnya berubah, lalu **buka PNG-nya**. Audit tidak menilai gambar.
5. Bila daftar mapel berubah: pastikan muat di 1280×720, 1733×800, dan 1024×768 tanpa scroll.
6. `npm run docs:map` bila bab atau slide berubah.

Laporkan apa yang diperiksa, apa yang ditemukan dan diperbaiki, dan apa yang tidak bisa diperiksa (misalnya isi Arab yang perlu dilihat guru).
