# QA

Tidak ada pengujian unit. Mutu dijaga oleh pemeriksaan struktur, audit tata letak otomatis, dan **melihat gambarnya**.

## Pemeriksaan struktur: `npm run check:content`

GALAT (exit 1): hash ganda atau tidak valid, id slide ganda, scene yang dirujuk tidak ada, scene tanpa slide, `kind` tanpa isinya, awalan ilustrasi yang tidak ada di router. PERINGATAN: slide tanpa ilustrasi, catatan guru belum lengkap. `-- --verbose` menampilkan rinciannya.

## Audit tata letak: `npm run audit`

Membuka tiap slide (dan variasinya: Versi 2, tab Arab/Latin/Arti) di Chrome tanpa kepala pada 4 ukuran: 1280×800, 1733×800, 1024×768, 844×390. Melaporkan:
- konten menabrak tombol di bawah (`content bottom > pill top`)
- konten keluar dari tepi kanan atau ada elemen di luar jendela
- konten di bawah bilah kemajuan
- elemen yang menimpa kontrol melayang

Prasyarat: Chrome atau Chromium dan build satu berkas (`npm run build:offline`, karena audit membuka `dist-offline/index.html`). `CHROME=/path/ke/chrome npm run audit` bila bukan `/usr/bin/google-chrome`. `ONLY=hash1,hash2` membatasi pelajaran. Jumlah slide dibaca otomatis dari registry modul (`src/modules/index.ts`). Seluruh audit butuh beberapa menit.

Audit **tidak** menilai ilustrasi. Itu harus dilihat.

## Melihat ilustrasi: `npm run shots`

```bash
npm run shots -- '[["keluargaku",1],["keluargaku",13],["bermain",5]]'
```

PNG masuk `shots/`, memotong panel ilustrasi pada tampilan 1280×720. Periksa:
- objek tidak terpotong di tepi panel (kecuali memang gambar setengah badan)
- label tidak menimpa objek atau saling menimpa
- teks Arab lengkap dengan harakat dan arah kanan ke kiri
- wajah dan rambut tokoh wajar
- satu ide per gambar, jelas dari jarak jauh

## Daftar mapel di berbagai layar

Dengan 11 mapel (kelas 1), daftar harus muat tanpa scroll di 1280×720, 1733×800, dan 1024×768. Layar 844×390 boleh di-scroll. Lihat media query di akhir `src/app/styles.css`. Menambah mapel menambah kartu, jadi periksa lagi.

## Sebelum rilis

1. `npm run verify`
2. Buka tiap bab yang disentuh dan klik semua slide, termasuk catatan guru.
3. Isi Arab, doa, dan angka: guru yang menguasai memeriksa.
4. `npm run docs:map` bila bab atau slide berubah.
5. Bila ada keputusan baru, tulis di `docs/decisions.md`.
