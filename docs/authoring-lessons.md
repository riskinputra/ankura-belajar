# Menulis bab baru

Alur dari dua berkas guru (`Kurikulum-N.md`, `Pembahasan-N.md`) sampai bab yang bisa dipresentasikan.

## 1. Baca dan petakan sumber

1. Baca `Kurikulum` (tujuan) dan `Pembahasan` (isi). Bab = satu judul "BAB N" di Kurikulum.
2. Bagi isi Pembahasan menjadi 3 sampai 9 **bagian (scene)**: satu bagian = satu ide yang bisa dibahas guru dalam beberapa menit.
3. Catat semua teks yang harus **persis** dari sumber (bacaan Arab, doa, angka, istilah). Salin dari berkas, jangan mengetik ulang dari ingatan.
4. Tandai salah ketik atau isi yang janggal di sumber. Perbaiki hati-hati, catat di `docs/decisions.md`, laporkan ke guru.

## 2. Tulis slide

Berkas baru `src/modules/<mapel>/content/kelas-N.ts` (N = kelas), mengikuti pola `src/modules/senirupa/content/kelas-1.ts`:

```ts
const build = (prefix, raw) => raw.map((s, k) => ({ ...s, id: `${prefix}-${k + 1}` }))
const fact = (scene, heading, lines, art) => ({ scene, kind: 'fact', heading, lines, art })
```

Aturan slide:
- **Satu ide per slide.** Judul pendek, 1 sampai 4 baris. Daftar sampai 7 butir.
- Kalimat untuk dibacakan ke anak kelas 1. Hindari istilah dewasa tanpa penjelasan.
- Untuk setiap kosakata atau contoh, satu slide dengan gambarnya sendiri lebih baik daripada daftar panjang.
- Teks Arab: `kind: 'arabic'` dengan `arabic` (berharakat), `latin` (cara baca), `arti`.
- Persamaan matematika memakai `fact` dengan ilustrasi, bukan `number`.
- Setiap slide punya `art` (lihat `art-system.md`).

## 3. Tulis catatan guru per scene

Setiap `SceneDef` memakai `notes`, keempatnya wajib:

| Kunci | Isi |
|---|---|
| `skrip` | Apa yang dilakukan dan diucapkan guru, 2 sampai 3 kalimat |
| `pemantik` | Satu pertanyaan untuk anak |
| `kesalahan` | Salah paham yang biasa terjadi dan cara meluruskannya |
| `aktivitas` | Kegiatan singkat tanpa alat mahal |

## 4. Daftarkan

1. Ekspor `Lesson` dari berkas mapel: `id`, `hash` (huruf kecil, tanpa tanda hubung, unik), `engine: 'slide'`, `title`, `desc`, `goals`, `chips`, `chipsLabel`, `scenes`, `doneTitle`, `thumb`, `steps`.
2. Di `src/modules/<mapel>/index.ts`: impor lesson, lalu tambahkan bab ke `grades[N]` pada `ModuleDef`.
3. Mapel baru: salin folder modul yang paling mirip, isi `index.ts` (`id`, `name`, `color`, `Icon`), tulis `Icon.tsx`, lalu tambahkan **satu baris** di `src/modules/index.ts` (urutan di sana = urutan tampil).
4. Kelas baru untuk mapel yang sudah ada: tambah `content/kelas-N.ts` dan `grades: { N: [...] }`. Layar Kelas menyalakan kelas itu otomatis.
5. Ilustrasi: lihat `art-system.md`. Awalan baru didaftarkan lewat `ModuleDef.art`.

## 5. Periksa

```bash
npm run build
npm run check:content
npm run check:deps
npm run shots -- '[["hashbaru",1],["hashbaru",5]]'   # lihat gambarnya
ONLY=hashbaru npm run audit
npm run docs:map
```

Lalu buka `#hashbaru` di browser dan klik seluruh slide sekali.
