# Merek Ankura

**Ankura** berarti tunas, benih yang baru tumbuh (Sanskerta). Tandanya: buku terbuka dengan tunas dua daun.

| Berkas | Fungsi |
|---|---|
| `logo.svg` | logo mendatar untuk latar terang (nama + tagline) |
| `logo-dark.svg` | logo mendatar untuk latar gelap |
| `logo-mark.svg` | tanda saja, kotak 128, untuk avatar dan ikon |
| `favicon.svg` | ikon tab, hanya tunas agar terbaca di 16 px. Disisipkan langsung ke `index.html` |
| `logo-512.png`, `apple-touch-icon.png` | ekspor PNG transparan |
| `social-preview.png` | 1280 x 640, untuk GitHub: Settings > General > Social preview |

## Warna

| Nama | Kode | Pemakaian |
|---|---|---|
| Matahari | `#FFC83D` | kotak logo |
| Tinta | `#1B2A4E` | garis, nama |
| Teal | `#1FA38A` | daun kiri |
| Teal muda | `#35C2A5` | daun kanan |
| Krem | `#FFF3D6` | latar layar pembuka, nama di latar gelap |

Huruf: Lexend (nama 700, tagline 500). Di berkas SVG huruf sudah menjadi path.

## Pakai

- Beri ruang kosong di sekeliling logo minimal setengah tinggi kotak.
- Lebar minimal: logo mendatar 120 px, tanda 24 px, ikon tab 16 px.
- Jangan mengubah warna, memiringkan, menambah bayangan, atau mengganti nama di dalam gambar.

## Mengganti nama atau bentuk

Semua bentuk ada di `scripts/gen-brand.py`. Skrip membuat ulang `brand/*.svg`, `src/shared/brand/brandAssets.ts` (dipakai layar pembuka), dan ikon di `index.html`.

```bash
pip install fonttools
python3 scripts/gen-brand.py --name Ankura \
  --font path/lexend-latin-700-normal.woff --font-mid path/lexend-latin-500-normal.woff
node scripts/brand-png.mjs   # ekspor ulang PNG (butuh Chrome)
```

Berkas font Lexend ada di paket npm `@fontsource/lexend` (`files/lexend-latin-700-normal.woff`).
Setelah mengganti nama, cari sisa nama lama: `grep -rn "Ankura" --exclude-dir=node_modules --exclude-dir=dist .`

Nama dan logo bukan bagian dari lisensi kode. Lihat README bagian Merek.
