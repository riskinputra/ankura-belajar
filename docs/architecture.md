# Arsitektur

## Teknologi

React 19, Vite 8, TypeScript, `motion/react` untuk animasi. Tanpa router, tanpa state global, tanpa backend. Alamat langsung memakai `location.hash`.

Dua jenis build: `npm run build` menghasilkan situs web biasa di `dist/` (untuk Netlify dan Docker), `npm run build:offline` menghasilkan satu berkas `dist-offline/index.html` yang bisa dibuka dari `file://` (dipakai juga oleh audit dan tangkapan layar).

## Peta folder: vertical slice per mata pelajaran

```
src/
  app/            merangkai: App (alur layar, deep link), Splash, main, styles.css
  features/       fitur yang dilihat pengguna
    launcher/     layar Kelas, Mapel, Bab, lembar persiapan
    player/       pemutar presentasi (kontrol, lembar catatan guru, Fit)
    done/         layar selesai
  modules/        SATU folder per mata pelajaran
    index.ts      registry: daftar modul, ENGINES, subjectsFor(kelas), findLesson(hash)
    <mapel>/
      index.ts    ModuleDef: id, nama, warna, ikon, bab per kelas, ilustrasi
      Icon.tsx    ikon kartu mapel
      art.tsx     ilustrasi mapel ini + awalan kunci art yang didaftarkan
      content/
        kelas-1.ts   isi pelajaran kelas 1 (kelas-2.ts dst. menyusul)
    inggris/face/ engine "face" (kamera pada wajah/tubuh) milik mapel Inggris
  shared/         dasar yang dipakai semua
    core/         tipe (Lesson, Slide, Engine, ModuleDef, ...), GRADES, lessonLabel
    design/       tokens warna dan font (satu sumber)
    art-kit/      primitif gambar (Pop, Glow, Person, Actor, ...), registry Art, ArtStage
    engines/      engine "slide" bawaan
    ui/           Arti, Letters, Underline
    lib/          preset gerak (pop, soft, camera, buzz)
    brand/        Logo, brandAssets (dibuat scripts/gen-brand.py)
```

## Aturan dependensi (dijaga `npm run check:deps`, bagian dari `npm run verify`)

| Dari | Boleh mengimpor | Tidak boleh |
|---|---|---|
| `shared/` | `shared/` | `modules/`, `features/`, `app/` |
| `modules/<x>/` | `shared/`, dirinya sendiri | modul lain, `features/`, `app/` |
| `features/<x>/` | `shared/`, registry `modules/index.ts` | isi modul, fitur lain, `app/` |
| `app/` | semuanya | (tidak ada) |

Siklus impor juga dilarang. Dua modul yang butuh benda gambar yang sama: pindahkan benda itu ke `shared/art-kit` (contoh: `Ball`, `Cup`, `Tooth`, `Actor`), jangan saling impor.

Menambah mapel, kelas, atau engine **tidak** mengubah `features/`, `shared/`, atau `app/`. Yang disentuh hanya folder modul dan satu baris di `modules/index.ts`.

## Model data (`src/shared/core/types.ts`)

```
ModuleDef { id, name, color, Icon, grades: { 1?: Bab[], 2?: Bab[], ... }, art: ArtEntry[], engines? }
Subject   { id, name, color, Icon, babs[] }      // hasil subjectsFor(kelas)
Bab       { id, title, desc, lesson? }
Lesson    { id, hash, engine: 'face' | 'slide', title, desc, goals[], chips[], chipsLabel,
            scenes[], doneTitle, thumb, steps[] }
SceneDef  { title, chips?, notes?: { skrip, pemantik, kesalahan, aktivitas } }
Slide     { id, scene, kind, heading?, big?, unit?, lines?, items?, rows?,
            arabic?, latin?, arti?, variants?, art }
```

- Mata pelajaran = modul. Kelas = subfolder konten (`content/kelas-1.ts`) dan kunci `grades` pada `ModuleDef`. Kelas 2 berarti menambah `content/kelas-2.ts` dan `grades: { 2: [...] }`. Struktur folder tidak berubah. Layar Kelas menyalakan kelas yang punya konten (`AVAILABLE_GRADES`); sisanya tampil "Segera".
- `scene` pada slide adalah indeks ke `scenes[]`. Satu scene = satu bagian topik dengan satu set catatan guru.
- `kind` menentukan tata letak: `fact`, `number`, `arabic`, `list`, `word`, `table`.
- `variants` dipakai untuk bacaan sholat yang punya beberapa versi sahih.
- `art` adalah kunci ilustrasi, lihat `art-system.md`.
- `hash` huruf kecil, tanpa tanda hubung, **unik di semua kelas dan mapel** (dicek `check:content`).

## Engine (kontrak penyaji pelajaran)

`Engine = { Panel, Content, Footer, Thumb }` (`shared/core/types.ts`). Player hanya memanggil `ENGINES[lesson.engine]` dan tidak tahu isi pelajaran:

- `slide` (bawaan, `shared/engines/slide.tsx`): panel ilustrasi, konten per `kind`, footer judul scene.
- `face` (`modules/inggris/face/engine.tsx`): panel karakter dengan kamera, kalimat per kata, chip kosakata.

Engine baru: buat di modul yang membutuhkannya, daftarkan lewat `ModuleDef.engines`, dan tambahkan id-nya ke union `Lesson` di `shared/core/types.ts`. Bentuk langkah engine itu (seperti `FaceStep`) tinggal di `shared/core` supaya union `Lesson` tidak bergantung pada modul.

## Layar (`src/app/App.tsx`, `src/features/launcher`)

`App` menampilkan `Splash` sekali saat dibuka (dilewati untuk `#hash`, `?nosplash`, dan browser otomatis; `?splash=1` memaksanya). Lalu `App` membaca `#hash` saat dimuat; jika cocok dengan `lesson.hash` (`findLesson`, nomor langkah opsional `#hash-N`) langsung membuka presentasi pada kelas dan mapel yang benar. Jika tidak: KelasScreen, MapelScreen (kartu dari `subjectsFor(kelas)`, ikon dari `Subject.Icon`), lembar persiapan, BabScreen, `Player`, `Done`.

Kartu mapel memakai grid 6 kolom di lebar 1000 px ke atas (11 mapel jadi 6 + 5), `auto-fit` di bawahnya. Layar mapel (`.screen-fit`) memakai tinggi tetap 100dvh agar baris kartu membagi sisa ruang, sehingga 11 mapel muat tanpa scroll di 1280×720, 1733×800, dan 1024×768.

## Panggung dan skala

Panggung tingginya tetap 720. Lebarnya `clamp(1280, 720 × rasio layar, 1760)`. Hook `useStage` (di `features/player`) menskalakannya ke jendela. Semua ukuran huruf dan jarak dalam piksel panggung, bukan piksel layar.

## Pemutar (`src/features/player/Player.tsx`)

- `Fit` mengecilkan konten yang tinggi (minimal skala 0,5) agar tidak menabrak tombol bawah.
- Lembar catatan guru membaca `scenes[i].notes` lewat `lessonNotes`.
- Teks Arab: `dir="rtl"`, font Amiri (dimuat di `index.html`). Ukuran 68 px (sampai 28 karakter), 52 (di atas 28), 40 (di atas 55). Lebih dari 120 karakter dipecah menjadi tab Arab, Latin, Arti.
- Bilah kemajuan bergaya Stories di atas. Tombol melayang di bawah.

## Ilustrasi

Lihat `art-system.md`. Intinya: tiap modul mendaftarkan awalan kunci art-nya, `shared/art-kit` hanya routing dan primitif.

## Yang sengaja belum dipisah

`app/styles.css` masih satu berkas global (kelas `.screen`, `.card`, `.sheet`, dst.). Memisahkannya per fitur adalah langkah berikutnya bila berkas ini mulai sulit dirawat.
