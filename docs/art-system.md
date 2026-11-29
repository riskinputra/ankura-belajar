# Sistem ilustrasi

## Kunci ilustrasi

Setiap slide punya `art: 'prefix:b:c:d'`. `src/art/Art.tsx` memecah kunci menjadi `a, b, c, d` dan memilih komponen dari `a` (awalan):

| Awalan | Berkas | Isi |
|---|---|---|
| `pose`, `times`, `quran`, `hourglass`, `garden`, `adam`, `nuh`, `pkn` | `Art.tsx` | PAI dan Pancasila |
| `eng` | `ArtEng.tsx` | Bahasa Inggris (mainan, keluarga, sifat, to be, kepemilikan) |
| `inf`, `pjok` | `ArtMisc.tsx` | Informatika dan PJOK (memuat `Actor`) |
| `ind`, `sr` | `ArtId.tsx` | Bahasa Indonesia dan Seni Rupa |
| `tah`, `mat` | `ArtTM.tsx` | Tahsin dan Matematika |
| `ar` | `ArtAr.tsx` | Bahasa Arab |

Contoh: `ar:this:ab` = komponen `This` dengan `c = 'ab'`. `mat:sub:6:2` = pengurangan 6 − 2 (c = 6, d = 2).

Mapel baru = awalan baru: buat `ArtXxx.tsx`, tambah `case 'xx':` di router `Art()`, dan `npm run check:content` akan mengenalinya otomatis.

## Primitif bersama (`src/art/artkit.tsx`)

`Pop` (muncul dengan pegas), `Glow` (lingkaran cahaya), `Label`, `Ground`, `Cloud`, `Sun`, `Tree`, `House`, `Heart`, `Check`, `Cross`, `Bubble`, `Clock`, warna `CORAL TEAL SUN INK LEAF WATER SKIN`, dan karakter orang.

## Karakter orang

- `Person({ x, y, s, role })`. Peran: `ayah ibu kakak adik girl kakek nenek paman bibi bayi`. Titik `(x, y)` adalah pangkal badan. Kaki berada sekitar `y + 38 × skala`. Tinggi tiap peran diatur `h` di tabel `LOOK`.
- `Head({ look })` menggambar kepala, telinga, leher, wajah, dan rambut, berpusat di `(0, -78)`. Gaya rambut: `side`, `crew`, `spiky`, `bowl`, `pigtail`, `tuft`, `elder`, `hijab`.
- `lookOf(role)` mengembalikan `LOOK[role]`. `Actor` di `ArtMisc.tsx` (tokoh bergerak PJOK, dengan sudut lengan dan kaki) memakai `Head` yang sama, dipilih lewat prop `who` atau otomatis dari warna baju.
- Mia dan Kid (`Mia.tsx`, `Kid.tsx`) hanya untuk bab English "My Face and My Body". Gayanya lebih detail dan tidak dipakai di tempat lain.
- Menambah peran baru: tambahkan ke tipe `Role`, tabel `LOOK`, dan (jika perlu gaya rambut baru) cabang di `Head`.

## Aturan menggambar

- viewBox 400 × 500. Area aman: jangan menaruh teks atau objek penting di luar x 20–380, y 20–480. Pada tampilan 1280×720, panel ilustrasi berada di x 48, y 56 dengan ukuran 540 × 608.
- Latar panel sudah ada. Beri `Glow` putih di belakang objek utama.
- Satu objek utama per ilustrasi, maksimal dua tokoh. Hindari detail yang tidak terbaca dari jarak jauh.
- Animasi masuk: `Pop` dengan `delay` bertahap (0,1 sampai 1 detik). Hindari gerakan terus-menerus yang mengalihkan perhatian anak.
- Teks Arab dalam gambar: `fontFamily` Amiri, `fontWeight="700"`, ukuran minimal 36. Beri ruang untuk harakat di atas dan bawah huruf.
- Warna tokoh dan benda memakai konstanta dari `artkit.tsx`, bukan hex baru, kecuali warna khas benda.
- Tidak ada tokoh berhak cipta, merek, atau logo. Tidak ada wajah Nabi.

## Memeriksa ilustrasi

`npm run shots -- '[["hash",nomor],...]'` lalu lihat PNG di `shots/`. Periksa: tidak terpotong di tepi panel, label tidak menimpa objek, Arab terbaca lengkap dengan harakat, tokoh tidak aneh.
