# Arsitektur

## Teknologi

React 19, Vite 8, TypeScript, `motion/react` untuk animasi, `vite-plugin-singlefile` agar hasil build berupa satu `dist/index.html`. Tanpa router, tanpa state global, tanpa backend. Alamat langsung memakai `location.hash`.

## Model data (`src/content/content.ts`)

```
Subject  { id, name, color, babs[] }
Bab      { id, title, desc, lesson? }
Lesson   { id, hash, engine: 'face' | 'slide', title, desc, goals[], chips[], chipsLabel,
           scenes[], doneTitle, thumb, steps[] }
SceneDef { title, chips?, notes?: { skrip, pemantik, kesalahan, aktivitas } }
Slide    { id, scene, kind, heading?, big?, unit?, lines?, items?, rows?,
           arabic?, latin?, arti?, variants?, art }
```

- `scene` pada slide adalah indeks ke `scenes[]`. Satu scene = satu bagian topik dengan satu set catatan guru.
- `kind` menentukan tata letak: `fact` (judul + baris), `number` (angka besar), `arabic` (teks Arab + latin + arti), `list` (daftar bernomor), `word` (kata besar), `table` (baris pertama = kepala kolom).
- `variants` dipakai untuk bacaan sholat yang punya beberapa versi sahih (tombol Versi 1, Versi 2).
- `art` adalah kunci ilustrasi, lihat `art-system.md`.
- Engine `face` hanya dipakai satu bab (English "My Face and My Body", hash `presentasi`) dengan kamera yang menyorot bagian wajah. Semua bab lain memakai engine `slide`.
- `lessonLabel` dan `lessonNotes` mengambil judul dan catatan guru untuk lembar sisi.

## Layar (`src/app/App.tsx`, `src/screens/Launcher.tsx`)

`App` menampilkan `Splash` sekali saat dibuka (dilewati untuk `#hash`, `?nosplash`, dan browser otomatis; `?splash=1` memaksanya). Setelah itu `App` membaca `#hash` saat dimuat. Jika cocok dengan `lesson.hash` (dan nomor langkah opsional), langsung membuka presentasi. Jika tidak, alur normal: KelasScreen, MapelScreen (kartu dari `SUBJECTS`, ikon dari `ICONS`), lembar persiapan, BabScreen, lalu `Player`, lalu `Done`.

Kartu mapel memakai grid 5 kolom di lebar lebih dari 1100 px, `auto-fit` di bawahnya, dengan media query yang memadatkan kartu agar 10 mapel muat tanpa scroll di 1280×720, 1733×800, dan 1024×768.

## Panggung dan skala

Panggung tingginya tetap 720. Lebarnya `clamp(1280, 720 × rasio layar, 1760)`. Hook `useStage` menskalakannya ke jendela. Semua ukuran huruf dan jarak dalam piksel panggung, bukan piksel layar.

## Mesin presentasi (`src/player/Player.tsx`)

- `SlideContent` memilih tata letak dari `kind`.
- `Fit` mengecilkan konten yang tinggi (minimal skala 0,5) agar tidak menabrak tombol bawah.
- `Arti` menampilkan terjemahan. `Letters` memecah teks per huruf untuk animasi. `Chips` menampilkan kata kunci per scene.
- Lembar catatan guru membaca `scenes[i].notes`.
- Teks Arab: `dir="rtl"`, font Amiri (dimuat di `index.html`). Ukuran 68 px (sampai 28 karakter), 52 (di atas 28), 40 (di atas 55). Lebih dari 120 karakter dipecah menjadi tab Arab, Latin, Arti.
- Bilah kemajuan bergaya Stories di atas. Tombol melayang di bawah.

## Berkas ilustrasi

Lihat `art-system.md`. Intinya: `Art.tsx` hanya routing, gambar sebenarnya ada di `Art*.tsx` per kelompok, primitif bersama di `artkit.tsx`.
