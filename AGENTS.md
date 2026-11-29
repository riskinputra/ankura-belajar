# AGENTS.md

Petunjuk untuk agen AI (dan manusia) yang bekerja di repo ini. Konteks produk ada di `CONTEXT.md`. Jawaban dan teks antarmuka dalam **Bahasa Indonesia**.

## Perintah

```bash
npm install
npm run dev            # pengembangan, Vite
npm run build          # tsc --noEmit lalu vite build, hasil satu berkas dist/index.html
npm run lessons        # daftar mapel, bab, alamat langsung, jumlah slide
npm run check:content  # struktur isi pelajaran (id ganda, scene hilang, awalan ilustrasi salah)
npm run audit          # tata letak di 4 ukuran layar (butuh Chrome, lihat docs/qa.md)
npm run shots -- '[["keluargaku",3]]'   # tangkapan layar panel ilustrasi ke shots/
npm run test:auth      # uji Basic Auth (server Node)
npm run test:edge      # uji Basic Auth (Edge Function Netlify)
npm run verify         # build, check:content, test:auth, test:edge, audit
BASIC_AUTH_USER=guru BASIC_AUTH_PASS='...' npm start   # sajikan dist dengan login
```

Selesai mengubah kode atau isi = `npm run build` bersih, `npm run check:content` tanpa GALAT, dan `npm run audit` bersih untuk pelajaran yang disentuh (`ONLY=hash1,hash2 npm run audit`). Untuk ilustrasi, **lihat gambarnya** lewat `npm run shots`, jangan hanya percaya build lolos.

## Peta repo

```
src/content.ts      model data (Subject > Bab > Lesson), daftar SUBJECTS, LESSONS, lessonLabel/lessonNotes
src/<mapel>.ts      isi pelajaran per mapel (pai, pkn, english, indonesia, senirupa, informatika, pjok, tahsin, matematika, arab)
src/data.ts         lesson "face" (English My Face and My Body) dengan engine tersendiri
src/Player.tsx      mesin presentasi: face dan slide, Fit, Arti, Chips, lembar catatan
src/Launcher.tsx    layar Kelas, Mapel (ikon inline), lembar persiapan, Bab
src/Splash.tsx      layar pembuka; src/Logo.tsx tanda dan nama; src/brandAssets.ts DIBUAT scripts/gen-brand.py, jangan diedit tangan
brand/              logo, favicon, PNG, panduan merek
src/Art.tsx         router ilustrasi: kunci "prefix:b:c:d"
src/Art*.tsx        ilustrasi per kelompok (ArtEng, ArtMisc, ArtId, ArtTM, ArtAr) + artkit.tsx (primitif bersama)
src/styles.css      semua gaya, termasuk media query kartu mapel
server/server.mjs   server statis + Basic Auth tanpa dependensi
scripts/            lessons, check-content, audit, audit-all, shots, test-auth
docs/               arsitektur, sistem ilustrasi, panduan menulis pelajaran, QA, keputusan, peta kurikulum, deploy
.agents/skills/     skill untuk tugas yang berulang (tambah bab, ilustrasi, QA, deploy)
```

## Aturan penting

1. **Isi setia pada sumber.** Slide dibuat dari `Pembahasan-N.md` dan `Kurikulum-N.md` dari guru. Jangan mengarang fakta, bacaan, atau hadis. Salah ketik di sumber: perbaiki dengan hati-hati, catat di `docs/decisions.md`, laporkan ke guru.
2. **Tidak ada audio, penyimpanan progres, akun, atau analitik.** Jangan menambahkannya.
3. **Teks selalu dari kode.** Label di ilustrasi memakai `<Label>` atau `<text>` SVG. Tidak ada gambar bitmap.
4. **Bahasa Indonesia** untuk teks antarmuka dan catatan guru. Kalimat singkat, cocok dibacakan ke anak kelas 1.
5. **Alamat langsung** (`#hash` atau `#hash-N`): `hash` hanya huruf kecil, tanpa tanda hubung, dan unik. Regex di `src/App.tsx`: `^#([a-z]+)(?:-(\d+))?$`.
6. **Setiap bagian (scene) punya catatan guru lengkap**: `skrip`, `pemantik`, `kesalahan`, `aktivitas`. `npm run check:content -- --verbose` menampilkan yang kosong.
7. **Satu tempat untuk karakter orang**: `Person`, `Head`, `lookOf` di `src/artkit.tsx`. Jangan menggambar kepala atau rambut sendiri di berkas lain. `Actor` (PJOK) memakai `Head` yang sama.
8. **Ukuran panggung**: ilustrasi memakai viewBox `0 0 400 500`. Konten teks harus muat di 1280×720 dan tidak boleh menimpa bilah kemajuan atau tombol melayang. Audit memeriksanya.
9. **Rahasia**: jangan commit `.env`. Kredensial hanya lewat variabel lingkungan.
10. **Lisensi non-komersial** (PolyForm Noncommercial 1.0.0). Jangan menambah kode atau aset dengan lisensi yang bertentangan, jangan menghapus `LICENSE` dan `NOTICE`, dan jangan menambah fitur berbayar atau iklan.
11. **Perubahan struktur besar** (model data, engine, alur) ditulis ringkas di `docs/decisions.md`.

## Pola kerja

- **Tambah bab baru**: ikuti skill `add-lesson` (`.agents/skills/add-lesson/SKILL.md`). Kumpulkan isi dulu, baru tulis berkas pelajaran, ilustrasi, lalu daftarkan.
- **Tambah atau ubah ilustrasi**: skill `add-illustration`. Ilustrasi diperiksa dengan `npm run shots`.
- **Sebelum selesai**: skill `qa-audit`.
- **Menyajikan dengan login**: skill `deploy-basic-auth`.

## Jebakan yang pernah terjadi

- Jumlah langkah pelajaran dihitung otomatis oleh `scripts/lessons.mjs`. Jangan menulis angka manual di skrip audit.
- Teks Arab di `<text>` SVG memakai font Amiri dan butuh `fontWeight="700"` agar harakat terbaca. Spasi di tengah teks yang di-`Letters`-kan memakai ` `.
- Konten tinggi diskalakan oleh `Fit` (minimal 0,5). Kalau teks terlalu panjang, pecah slide, jangan perkecil huruf.
- `kind: 'arabic'` memecah menjadi tab Arab/Latin/Arti bila teks lebih dari 120 karakter.
- Slide `number` menampilkan `big` setinggi 230 px (190 bila lebih dari 2 karakter). Persamaan panjang lebih baik memakai `fact` dengan gambar.
- Ikon mapel dibuat sebagai komponen SVG inline di `Launcher.tsx` dan didaftarkan di `ICONS`. Mapel baru tanpa ikon tampil kosong.
- Mapel baru berarti kartu bertambah. Pastikan daftar mapel masih muat di 1280×720 tanpa scroll (`docs/qa.md`).
- Kata "Kelas" pada layar pertama berada di dalam tombol berisi angka. Skrip yang mengklik tombol kelas harus mencari teks yang dimulai dengan angka.
