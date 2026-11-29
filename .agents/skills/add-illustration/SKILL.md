---
name: add-illustration
description: Membuat atau memperbaiki ilustrasi SVG datar untuk slide Media belajar, termasuk karakter orang. Pakai saat gambar perlu ditambah, diganti, atau terlihat aneh.
---

# Ilustrasi

Baca `docs/art-system.md`. Gaya: datar, tampak depan, hangat, bentuk membulat, label dari kode.

## Langkah

1. Tentukan **satu ide** yang harus terbaca dari jauh. Satu objek utama, maksimal dua tokoh.
2. Pilih berkas sesuai awalan (`ArtEng`, `ArtMisc`, `ArtId`, `ArtTM`, `ArtAr`) atau buat `ArtXxx.tsx` baru dan `case` di `Art()` pada `src/art/Art.tsx`. Kunci: `prefix:b:c:d`.
3. Pakai primitif dari `src/art/artkit.tsx` (`Pop`, `Glow`, `Label`, `Person`, warna). Karakter orang **hanya** lewat `Person`, `Head`, `lookOf`. Jangan menggambar kepala atau rambut baru di tempat lain.
4. viewBox 400×500. Beri `Glow` putih di belakang. Animasi masuk dengan `Pop` bertahap, tanpa gerak berulang.
5. Teks Arab: font Amiri, `fontWeight="700"`, minimal 36, ruang cukup untuk harakat.
6. **Lihat hasilnya**: `npm run build` lalu `npm run shots -- '[["hash",n],...]'` dan buka PNG di `shots/`. Periksa terpotong, label saling menimpa, harakat, dan wajah tokoh. Perbaiki lalu ulangi.

## Larangan

Tidak ada tokoh berhak cipta, merek, logo, atau wajah Nabi. Tidak ada gambar bitmap. Warna memakai konstanta `artkit` kecuali warna khas benda.
