---
name: illustration-style
description: Gaya visual "soft flat" (bentuk membulat, tanpa garis tepi, pastel ceria, bayangan berwarna) untuk semua ilustrasi Ankura. Pakai sebelum menggambar atau mengubah karakter, benda, atau latar.
---

# Gaya soft flat

Jenis karya: flat vector character illustration, gaya "soft shading" ala ilustrasi stok modern (sering disebut soft flat / rounded pastel). Ceria, ramah anak, mudah dianimasikan karena berlapis.

## Aturan
1. **Tanpa garis tepi.** Bentuk dibedakan oleh warna, bukan outline.
2. **2 sampai 3 nada per benda**: dasar, bayangan (lebih gelap, hue bergeser sedikit, saturasi turun sedikit), sorot (lebih terang). Pakai `tones()`, `shadeOf()`, `lightOf()` dari `shared/design/soft.ts`; jangan mengarang hex bayangan.
3. **Bayangan berwarna**, bukan abu-abu: lavender di bidang putih, oranye-merah muda di kulit.
4. **Bentuk membulat**: sudut besar, ujung bulat, siluet sederhana.
5. **Wajah**: mata titik gelap (`SOFT.eye`), alis kecil, pipi merah muda (`SOFT.blush`), mulut sederhana. Jangan tambahkan detail kecil yang hilang di layar HP.
6. **Bayangan lantai** (elips `SOFT.floor`) hanya untuk tokoh/benda yang menapak lantai. Benda melayang, ikon, jam dinding, dan benda di udara: tanpa bayangan. Tokoh melompat: bayangan di lantai mengecil saat naik.
7. **Warna**: pastel hangat dari palet `shared/design`; kontras cukup agar objek utama terbaca dari jauh. Warna tidak jadi satu-satunya pembeda.
8. **Satu ide per slide**, maksimal dua tokoh utama, label dari kode (bukan di dalam gambar).

## Karakter
- Pilih sudut pandang yang membuat gerakan terbaca: gerak tubuh (bungkuk, tekuk, lari, lompat, dorong, tendang, lempar) pakai `ActorSide` tampak samping; berdiri/melambai/keluarga pakai tampak depan.
- Tokoh berpose: `Actor` (rig dari potongan SVG boy, kepala boy/girl). Benda pegangan lewat `holdL`/`holdR`. Butuh potongan baru (tangan, kaki)? Tambahkan ke `RIG` di generator, jangan menggambar tangan sendiri.
- Pakai `Person`, `SoccerBall`, `Basketball`, `Doll`, `ToyCar` dari `shared/art-kit`. Jangan menggambar kepala atau badan baru. Karakter baru: tambahkan SVG ke `assets/characters/`, daftarkan lapisan di `scripts/gen-characters.py`, jalankan generator.
- Hijab: ibu dan nenek putih, bibi ungu (sesuai referensi).
- Pose harus terbaca dari tampak depan: kedua tangan terlihat (lengan ≥ 10°), benda yang didorong/ditarik disentuh tangan atau tali, panah bergerak utuh (batang + kepala dalam satu grup).
- Animasi: `still`, `blink`, `nod`, `sway`, `hop`, `bounce`. Satu gerakan per adegan, hormati `prefers-reduced-motion`.

## Ukuran dan tata letak
- Tokoh utuh dari kepala sampai kaki, kaki di atas y=468 (viewBox 400x500). Satu tokoh utama setinggi ±300; kelompok 3 sampai 4 orang `s` 1,2 sampai 1,35 dengan jarak ≥ 90.
- Garis tepi hitam dilarang; pakai nada bayangan warna isi (`shadeOf`). Garis fungsional (panah, tali) boleh.

## Daftar periksa
- [ ] Tidak ada stroke pada bentuk baru.
- [ ] Tiap benda punya nada dasar + bayangan (+ sorot bila besar).
- [ ] Tidak ada hex bayangan karangan; semua dari `soft.ts`.
- [ ] Jarak antar karakter cukup (karakter ±0,55 lebar/tinggi); label tidak tertutup kaki.
- [ ] Tangkapan layar 1280x720 dan lebar HP diperiksa.
- [ ] `npm run verify` lulus.
