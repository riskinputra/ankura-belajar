# Berkontribusi

Terima kasih sudah mau membantu. Proyek ini untuk SD/SDIT (saat ini baru kelas 1), jadi ketepatan isi dan kejelasan lebih penting daripada fitur baru.

## Lisensi kontribusi

Proyek ini memakai [PolyForm Noncommercial 1.0.0](LICENSE). Dengan mengirim kontribusi, Anda setuju kontribusi itu dilisensikan dengan ketentuan yang sama dan Anda berhak menyerahkannya. Proyek ini bukan perangkat lunak sumber terbuka menurut definisi OSI, karena melarang penggunaan komersial.

## Cara mulai

```bash
npm install
npm run dev
```

Baca `CONTEXT.md` (prinsip produk), `AGENTS.md` (aturan kerja), dan `docs/`.

## Yang paling dibutuhkan

- **Koreksi isi**: kesalahan ketik, bacaan Arab, angka, atau fakta. Sertakan sumber. Gunakan template "Koreksi isi pelajaran".
- **Bab baru**: ikuti `docs/authoring-lessons.md`. Isi harus berasal dari bahan ajar yang Anda berhak bagikan.
- **Ilustrasi**: ikuti `docs/art-system.md`.
- **Tampilan di perangkat nyata**: laporan dari tablet Android yang dipakai di kelas sangat berharga.

## Sebelum membuka pull request

```bash
npm run build
npm run check:content
ONLY=<hash-bab> npm run audit     # bila berpengaruh pada tata letak
npm run shots -- '[["hash",1]]'    # lihat gambar ilustrasi
```

## Di luar cakupan

Audio, akun murid, penyimpanan progres, analitik, dan iklan. Lihat batasan di `CONTEXT.md`.

## Isi keagamaan

Bacaan Al-Qur'an, doa, dan hadis harus disalin dari sumber yang jelas dan diperiksa orang yang menguasainya. Perubahan pada bagian ini akan ditinjau lebih ketat.
