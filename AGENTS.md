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
npm run build:offline  # satu berkas dist-offline/index.html (dipakai audit dan shots)
npm run check:deps     # aturan arsitektur modular
npm run verify         # build, build:offline, check:content, check:deps, audit
npm start              # sajikan dist/ lewat server Node
```

Selesai mengubah kode atau isi = `npm run build` bersih, `npm run check:content` dan `npm run check:deps` tanpa GALAT, dan `npm run audit` bersih untuk pelajaran yang disentuh (`ONLY=hash1,hash2 npm run audit`). Untuk ilustrasi, **lihat gambarnya** lewat `npm run shots`, jangan hanya percaya build lolos.

## Peta repo

```
src/app/            App (alur layar, deep link), Splash, main, styles.css (satu berkas global)
src/features/       launcher (Kelas/Mapel/Bab), player (pemutar, catatan guru), done
src/modules/        SATU folder per mapel: index.ts (ModuleDef), Icon.tsx, art.tsx, content/kelas-N.ts
src/modules/index.ts   registry: MODULES, ENGINES, subjectsFor(kelas), findLesson(hash), LESSONS
src/modules/inggris/face/   engine "face" (My Face and My Body): data, Mia, Kid, kamera
src/shared/core/    tipe (Lesson, Slide, Engine, ModuleDef), GRADES, lessonLabel/lessonNotes
src/shared/design/  tokens warna dan font (satu sumber)
src/shared/art-kit/ primitif gambar (Pop, Glow, Actor, Ball, ...), characters/ (Person dan mainan dari SVG), registry Art, ArtStage
assets/characters/  SVG sumber karakter; scripts/gen-characters.py menghasilkan characters/data.ts, jangan diedit tangan
src/shared/engines/ engine "slide" bawaan; shared/ui (Arti, Letters); shared/lib (motion)
src/shared/brand/   Logo; brandAssets.ts DIBUAT scripts/gen-brand.py, jangan diedit tangan
brand/              logo, favicon, PNG, panduan merek
server/server.mjs   server statis untuk dist/ tanpa dependensi
scripts/            lessons, check-content, check-deps, audit, audit-all, shots
docs/               arsitektur, sistem ilustrasi, panduan menulis pelajaran, QA, keputusan, peta kurikulum, deploy
.agents/skills/     skill untuk tugas yang berulang (tambah bab, ilustrasi, QA, deploy)
```

**Aturan dependensi** (dijaga `npm run check:deps`): `shared` tidak mengimpor ke atas; modul hanya mengimpor `shared` dan dirinya sendiri; `features` hanya mengimpor `shared` dan registry `modules/index.ts`, tidak fitur lain; tanpa siklus. Detail di `docs/architecture.md`.

## Aturan penting

1. **Isi setia pada sumber.** Slide dibuat dari `Pembahasan-N.md` dan `Kurikulum-N.md` dari guru. Jangan mengarang fakta, bacaan, atau hadis. Salah ketik di sumber: perbaiki dengan hati-hati, catat di `docs/decisions.md`, laporkan ke guru.
2. **Tidak ada audio, penyimpanan progres, akun, atau analitik.** Jangan menambahkannya.
3. **Teks selalu dari kode.** Label di ilustrasi memakai `<Label>` atau `<text>` SVG. Tidak ada gambar bitmap.
4. **Bahasa Indonesia** untuk teks antarmuka dan catatan guru. Kalimat singkat, cocok dibacakan ke anak kelas 1.
5. **Alamat langsung** (`#hash` atau `#hash-N`): `hash` hanya huruf kecil, tanpa tanda hubung, dan unik di semua kelas dan mapel. Regex di `src/app/App.tsx`: `^#([a-z]+)(?:-(\d+))?$`.
6. **Setiap bagian (scene) punya catatan guru lengkap**: `skrip`, `pemantik`, `kesalahan`, `aktivitas`. `npm run check:content -- --verbose` menampilkan yang kosong.
7. **Satu tempat untuk karakter orang**: `Person` di `src/shared/art-kit/characters/` (dari SVG referensi, lihat skill `illustration-style`); `Head`, `lookOf` di `primitives.tsx` hanya untuk `Actor`. Jangan menggambar kepala atau rambut sendiri di berkas lain. `Actor` memakai `Head` yang sama.
8. **Ukuran panggung**: ilustrasi memakai viewBox `0 0 400 500`. Konten teks harus muat di 1280×720 dan tidak boleh menimpa bilah kemajuan atau tombol melayang. Audit memeriksanya.
9. **Rahasia**: jangan commit `.env`. Kredensial hanya lewat variabel lingkungan.
10. **Lisensi non-komersial** (PolyForm Noncommercial 1.0.0). Jangan menambah kode atau aset dengan lisensi yang bertentangan, jangan menghapus `LICENSE` dan `NOTICE`, dan jangan menambah fitur berbayar atau iklan.
11. **Perubahan struktur besar** (model data, engine, alur) ditulis ringkas di `docs/decisions.md`.

## Pola kerja

- **Tambah bab baru**: ikuti skill `add-lesson` (`.agents/skills/add-lesson/SKILL.md`). Kumpulkan isi dulu, baru tulis `modules/<mapel>/content/kelas-N.ts`, ilustrasi, lalu daftarkan di `ModuleDef`.
- **Tambah atau ubah ilustrasi**: skill `add-illustration`. Ilustrasi diperiksa dengan `npm run shots`.
- **Sebelum selesai**: skill `qa-audit`.

## Jebakan yang pernah terjadi

- Jumlah langkah pelajaran dihitung otomatis oleh `scripts/lessons.mjs`. Jangan menulis angka manual di skrip audit.
- Teks Arab di `<text>` SVG memakai font Amiri dan butuh `fontWeight="700"` agar harakat terbaca. Spasi di tengah teks yang di-`Letters`-kan memakai ` `.
- Konten tinggi diskalakan oleh `Fit` (minimal 0,5). Kalau teks terlalu panjang, pecah slide, jangan perkecil huruf.
- `kind: 'arabic'` memecah menjadi tab Arab/Latin/Arti bila teks lebih dari 120 karakter.
- Slide `number` menampilkan `big` setinggi 230 px (190 bila lebih dari 2 karakter). Persamaan panjang lebih baik memakai `fact` dengan gambar.
- Ikon mapel ada di `modules/<mapel>/Icon.tsx` dan dibawa lewat `ModuleDef.Icon`. Mapel baru wajib punya `Icon`.
- Modul **tidak boleh** mengimpor modul lain. Kalau dua mapel butuh benda gambar yang sama, pindahkan ke `shared/art-kit` (sudah dilakukan untuk `Ball`, `Cup`, `Tooth`, `Actor`). `check:deps` akan gagal kalau dilanggar.
- Awalan kunci `art` harus unik antar modul; registry melempar error saat start kalau ada yang ganda.
- Audit dan tangkapan layar membuka `dist-offline/index.html` (build satu berkas), bukan `dist/`: halaman bermodul tidak bisa dimuat dari `file://`. Jalankan `npm run build:offline` dulu.
- Chrome tanpa kepala membatasi animasi tab yang tidak terlihat. Bila membandingkan tangkapan layar, jalankan satu tab pada satu waktu supaya tidak ada selisih palsu.
- Mapel baru berarti kartu bertambah. Pastikan daftar mapel masih muat di 1280×720 tanpa scroll (`docs/qa.md`).
- Kata "Kelas" pada layar pertama berada di dalam tombol berisi angka. Skrip yang mengklik tombol kelas harus mencari teks yang dimulai dengan angka.
