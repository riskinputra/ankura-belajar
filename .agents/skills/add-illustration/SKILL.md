---
name: add-illustration
description: Membuat atau memperbaiki ilustrasi SVG datar untuk slide Media belajar, termasuk karakter orang. Pakai saat gambar perlu ditambah, diganti, atau terlihat aneh.
---

# Ilustrasi

Baca `docs/art-system.md` dan skill `illustration-style`. Gaya: datar, tampak depan, hangat, bentuk membulat, label dari kode.

## Langkah

1. Tentukan **satu ide** yang harus terbaca dari jauh. Satu objek utama, maksimal dua tokoh.
2. Buka `src/modules/<mapel>/art.tsx` milik mapel itu (awalannya terdaftar di `ModuleDef.art`; tabelnya ada di `docs/art-system.md`). Mapel baru: buat `art.tsx` dan ekspor `ArtEntry[]`. Kunci: `awalan:b:c:d`.
3. Pakai primitif dari `src/shared/art-kit` (`Pop`, `Glow`, `Label`, `Person`) dan warna dari `src/shared/design/tokens.ts`. Benda yang dipakai dua mapel dipindah ke `shared/art-kit`, jangan impor modul lain. Karakter orang **hanya** lewat `Person`, `Head`, `lookOf`. Jangan menggambar kepala atau rambut baru di tempat lain.
4. viewBox 400×500. Beri `Glow` putih di belakang. Animasi masuk dengan `Pop` bertahap, tanpa gerak berulang.
5. Teks Arab: font Amiri, `fontWeight="700"`, minimal 36, ruang cukup untuk harakat.
6. **Lihat hasilnya**: `npm run build:offline` lalu `npm run shots -- '[["hash",n],...]'` dan buka PNG di `shots/`. Periksa terpotong, label saling menimpa, harakat, dan wajah tokoh. Perbaiki lalu ulangi.

## Larangan

Tidak ada tokoh berhak cipta, merek, logo, atau wajah Nabi. Tidak ada gambar bitmap. Warna memakai token dari `shared/design/tokens.ts` kecuali warna khas benda.
