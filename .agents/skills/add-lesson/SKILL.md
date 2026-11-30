---
name: add-lesson
description: Menambah bab pelajaran baru ke Media belajar dari berkas Kurikulum dan Pembahasan guru. Pakai saat diminta membuat materi mapel atau bab baru.
---

# Tambah bab pelajaran

Baca dulu `CONTEXT.md`, `AGENTS.md`, dan `docs/authoring-lessons.md`. Jawab dalam Bahasa Indonesia.

## Langkah

1. **Baca sumber.** `Kurikulum-N.md` dan `Pembahasan-N.md` dari guru. Jangan mulai menggambar atau menulis kode sebelum semua sumber dibaca.
2. **Petakan.** Satu "BAB" = satu pelajaran. Bagi menjadi 3 sampai 9 bagian (scene). Catat teks yang wajib persis (Arab, doa, angka). Tandai salah ketik atau isi yang janggal.
3. **Tulis `src/modules/<mapel>/content/kelas-N.ts`** mengikuti pola `src/modules/senirupa/content/kelas-1.ts` (`build`, `fact`, `list`, `ar`). Satu ide per slide. Kalimat singkat, cocok untuk kelas 1.
4. **Catatan guru** untuk setiap scene: `skrip`, `pemantik`, `kesalahan`, `aktivitas`. Keempatnya wajib.
5. **Daftarkan** di `src/modules/<mapel>/index.ts` (bab ke `grades[N]`). Mapel baru: salin folder modul yang mirip, tulis `Icon.tsx`, dan tambah satu baris di `src/modules/index.ts`. Jangan mengimpor modul lain.
6. **Ilustrasi** lewat skill `add-illustration`. Awalan baru didaftarkan lewat `ModuleDef.art`.
7. **Periksa**: `npm run build`, `npm run check:content`, `npm run check:deps`, `npm run shots -- '[["hash",1],...]'` (lihat PNG-nya), `ONLY=hash npm run audit`. Mapel baru: pastikan daftar mapel masih muat di 1280×720.
8. **Dokumen**: `npm run docs:map`. Salah ketik sumber yang diperbaiki dicatat di `docs/decisions.md`.

## Batas

- Setia pada sumber. Jangan mengarang fakta, bacaan, atau hadis.
- Tanpa audio, simpan progres, akun, atau analitik.
- `hash` huruf kecil tanpa tanda hubung dan unik.
- Di akhir, beri tahu guru: bagian mana yang disusun sendiri dan perlu diperiksa, serta kekeliruan sumber yang diperbaiki.
