<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
    <img src="brand/logo.svg" alt="Ankura, media belajar" width="360">
  </picture>
</p>

<h1 align="center">Ankura</h1>

<p align="center"><strong>Media belajar SD/SDIT</strong> untuk disajikan guru dan orang tua.</p>

[![Lisensi: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/lisensi-PolyForm%20Noncommercial%201.0.0-orange)](LICENSE)
![Node 22+](https://img.shields.io/badge/node-22%2B-3c873a)
![SD/SDIT](https://img.shields.io/badge/jenjang-SD%2FSDIT-1fa38a)
![Hanya non-komersial](https://img.shields.io/badge/penggunaan-non--komersial-red)

**Ankura** adalah media belajar berbasis web untuk **SD/SDIT di Indonesia**, disajikan oleh guru atau orang tua di depan anak. Berjalan di tablet Android (landscape) dan desktop. **Tanpa audio, tanpa akun, tanpa menyimpan data anak.**

> **Hanya untuk penggunaan non-komersial.** Gratis dipakai untuk mengajar, belajar di rumah, madrasah, sekolah, dan lembaga nirlaba. Menjual, menyewakan, atau memakainya dalam produk atau layanan berbayar tidak diizinkan. Lihat [Lisensi](#lisensi-dan-penggunaan-non-komersial).

<p align="center">
  <img src="docs/images/splash.png" alt="Layar pembuka Ankura: buku terbuka dengan tunas" width="48%">
  <img src="docs/images/mapel.png" alt="Layar pilih mata pelajaran: 10 mapel" width="48%">
</p>
<p align="center">
  <img src="docs/images/slide-arab.png" alt="Slide Bahasa Arab: Ini kakekku, dengan tulisan Arab berharakat" width="48%">
  <img src="docs/images/slide-matematika.png" alt="Slide Matematika: pengurangan dengan biskuit" width="48%">
  <img src="docs/images/slide-pjok.png" alt="Slide PJOK: gerak manipulatif" width="48%">
</p>

## Daftar isi

- [Fitur](#fitur)
- [Isi pelajaran](#isi-pelajaran)
- [Mulai cepat](#mulai-cepat)
- [Deploy](#deploy)
- [Perintah](#perintah)
- [Struktur repo](#struktur-repo)
- [Merek](#merek)
- [Dokumentasi](#dokumentasi)
- [Bekerja dengan agen AI](#bekerja-dengan-agen-ai)
- [Berkontribusi](#berkontribusi)
- [Lisensi dan penggunaan non-komersial](#lisensi-dan-penggunaan-non-komersial)
- [Sumber isi dan penafian](#sumber-isi-dan-penafian)

## Fitur

- **Dibuat untuk disajikan guru.** Satu ide per layar, tulisan besar, ketuk kanan untuk lanjut, bilah kemajuan bergaya Stories.
- **Catatan guru di setiap bagian**: skrip, pertanyaan pemantik, kesalahan umum, dan aktivitas, dibuka dari tombol "Catatan guru".
- **Ilustrasi datar buatan kode** (SVG + Motion). Semua label adalah teks, bukan gambar.
- **Teks Arab berharakat** dengan huruf Amiri, arah kanan ke kiri, cara baca, dan arti.
- **Satu berkas.** Hasil build hanya `dist/index.html`. Bisa dibuka dari flashdisk atau di-host di mana saja.
- **Alamat langsung ke bab atau slide**, misalnya `/#keluargaku` atau `/#kurang-5`.
- **Layar pembuka** dengan logo yang tumbuh. Ketuk untuk melewati. Tidak muncul pada alamat langsung `/#bab`.
- **Tanpa pelacakan.** Tidak ada analitik, cookie, akun, atau penyimpanan progres.
- **Login opsional** dengan Basic Auth (server Node, Docker, atau Netlify).

## Isi pelajaran

Saat ini tersedia **kelas 1** (10 mata pelajaran, 20 bab, 470 slide). Kelas lain menyusul.

| Mata pelajaran | Bab |
|---|---|
| Pendidikan Agama Islam | Sholat, Kisah Nabi Adam, Kisah Nabi Nuh |
| Pendidikan Pancasila | Aturan di Lingkungan Keluarga |
| Bahasa Inggris | My Face and My Body, My Mother Is Kind, Let's Play |
| Bahasa Indonesia | Aku Menjaga Kesehatan, Berlatih Supaya Bisa |
| Seni Rupa | Alat dan Bahan di Sekitar Kita |
| Informatika | Aku Mengenal Sinyal Komunikasi, Aku Berpikir |
| PJOK | Gerak Manipulatif, Permainan Bola Kecil |
| Tahsin | Huruf Hijaiyyah, Mengenal Harakat |
| Matematika | Pengurangan sampai 10, Bangun Datar |
| Bahasa Arab | Keluargaku, Ayo Kita Bermain |

Daftar lengkap beserta alamat langsung: [docs/curriculum-map.md](docs/curriculum-map.md).

## Mulai cepat

Butuh Node 22 atau lebih baru.

```bash
git clone https://github.com/OWNER/ankura-belajar.git
cd REPO
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil: dist/index.html
```

> Ganti `OWNER` dengan akun atau organisasi GitHub Anda.

Font Lexend, Andika, dan Amiri dimuat dari Google Fonts, jadi perangkat perlu terhubung internet saat pertama dibuka. Tanpa internet, font cadangan sistem dipakai dan tampilan Arab bisa berbeda.

## Deploy

### Netlify

`netlify.toml` sudah disiapkan (build `npm run build`, publish `dist`, header keamanan).

1. Dorong repo ke GitHub.
2. Di Netlify: **Add new site, Import an existing project**, pilih repo. Pengaturan build terbaca otomatis dari `netlify.toml`.
3. Selesai. Atau klik: `https://app.netlify.com/start/deploy?repository=https://github.com/OWNER/ankura-belajar`

**Memasang login di Netlify (gratis).** Edge Function `netlify/edge-functions/basic-auth.ts` menyalakan Basic Auth jika dua variabel ini diisi di *Site configuration, Environment variables*:

| Variabel | Isi |
|---|---|
| `BASIC_AUTH_USER` | nama pengguna |
| `BASIC_AUTH_PASS` | sandi panjang dan acak |

Jika keduanya kosong, situs terbuka untuk umum. Jika hanya satu yang terisi, situs menjawab 503 (aman secara bawaan). Kredensial tidak pernah masuk repo.

### Server sendiri atau Docker

```bash
npm run build
BASIC_AUTH_USER=guru BASIC_AUTH_PASS='sandi-panjang-acak' npm start

# atau
docker build -t ankura-belajar .
docker run -p 8080:8080 -e BASIC_AUTH_USER=guru -e BASIC_AUTH_PASS='...' ankura-belajar
```

Pasang di belakang HTTPS. Rincian, variabel lingkungan, dan batasnya: [docs/deploy.md](docs/deploy.md).

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | server pengembangan |
| `npm run build` | cek tipe dan build satu berkas |
| `npm start` | sajikan `dist/` dengan Basic Auth |
| `npm run lessons` | daftar mapel, bab, alamat langsung, jumlah slide |
| `npm run check:content` | periksa struktur isi pelajaran |
| `npm run audit` | audit tata letak di 4 ukuran layar (butuh Chrome) |
| `npm run shots -- '[["hash",1]]'` | tangkapan layar panel ilustrasi ke `shots/` |
| `npm run test:auth` | uji Basic Auth (server Node) |
| `npm run test:edge` | uji Basic Auth (Edge Function Netlify) |
| `npm run docs:map` | perbarui `docs/curriculum-map.md` |
| `npm run verify` | build, check:content, test:auth, test:edge, audit |

## Struktur repo

```
brand/                logo, favicon, dan gambar pratinjau (lihat brand/README.md)
src/                  aplikasi: isi pelajaran per mapel, ilustrasi, pemutar presentasi
server/               server statis dengan Basic Auth (Node, tanpa dependensi)
netlify/              Edge Function Basic Auth untuk Netlify
scripts/              pemeriksa isi, audit tata letak, tangkapan layar, uji auth
docs/                 arsitektur, sistem ilustrasi, menulis bab, QA, deploy, keputusan
.agents/skills/       skill untuk agen AI pada tugas berulang
AGENTS.md             petunjuk untuk agen AI
CONTEXT.md            konteks produk dan prinsip desain
```

## Merek

Nama **Ankura** (Sanskerta: tunas, benih yang baru tumbuh) dan logonya, buku terbuka dengan tunas, ada di [`brand/`](brand/). Berkas SVG dibuat oleh `scripts/gen-brand.py`, sehingga nama bisa diganti dengan satu perintah. Panduan pemakaian: [brand/README.md](brand/README.md).

> Lisensi repo ini mengatur kode dan isi pelajaran. Nama dan logo Ankura tidak ikut dilisensikan sebagai merek. Jangan memakainya untuk produk atau layanan lain tanpa izin pemilik.

## Dokumentasi

| | |
|---|---|
| [CONTEXT.md](CONTEXT.md) | prinsip produk, alur pengguna, gaya visual, batasan |
| [docs/architecture.md](docs/architecture.md) | model data, mesin presentasi, panggung dan skala |
| [docs/art-system.md](docs/art-system.md) | sistem ilustrasi dan karakter |
| [docs/authoring-lessons.md](docs/authoring-lessons.md) | menulis bab baru dari sumber guru |
| [docs/qa.md](docs/qa.md) | audit dan daftar periksa rilis |
| [docs/deploy.md](docs/deploy.md) | Basic Auth, Docker, Netlify, HTTPS |
| [docs/decisions.md](docs/decisions.md) | catatan keputusan dan perbaikan sumber |

## Bekerja dengan agen AI

Repo ini disiapkan untuk agen AI: baca [AGENTS.md](AGENTS.md) (aturan dan perintah) dan [CONTEXT.md](CONTEXT.md). Skill untuk tugas berulang ada di `.agents/skills/` (`add-lesson`, `add-illustration`, `qa-audit`, `deploy-basic-auth`). Agar tersedia di semua proyek:

```bash
mkdir -p ~/.agents/skills
ln -s "$PWD"/.agents/skills/* ~/.agents/skills/
```

## Berkontribusi

Koreksi isi, laporan tampilan di perangkat nyata, ilustrasi, dan bab baru sangat disambut. Baca [CONTRIBUTING.md](CONTRIBUTING.md). Untuk kerentanan keamanan, lihat [SECURITY.md](SECURITY.md).

## Lisensi dan penggunaan non-komersial

Kode dan isi repo ini dilisensikan di bawah **[PolyForm Noncommercial License 1.0.0](LICENSE)**. Singkatnya:

| Boleh | Tidak boleh tanpa izin tertulis |
|---|---|
| Mengajar di kelas, madrasah, sekolah, dan bimbingan nirlaba | Menjual atau menyewakan media ini |
| Belajar di rumah oleh orang tua dan anak | Memasukkannya ke produk, aplikasi, atau layanan berbayar |
| Memakai di lembaga pendidikan, lembaga nirlaba, dan pemerintah | Memasangnya di balik langganan atau paywall |
| Mengubah dan membagikannya lagi untuk tujuan non-komersial, dengan menyertakan lisensi dan `NOTICE` | Memakainya untuk iklan atau promosi bisnis |
| Mempelajari kode dan membuat turunan non-komersial | Menawarkan jasa berbayar yang memakai isi atau kodenya |

Catatan:
- Lisensi ini **tidak termasuk "sumber terbuka" menurut definisi OSI**, karena membatasi penggunaan komersial. Istilah yang lebih tepat: *source-available*.
- Setiap salinan atau turunan harus menyertakan salinan [LICENSE](LICENSE) (atau tautannya) dan baris `Required Notice` di [NOTICE](NOTICE).
- Komponen pihak ketiga (React, Motion, Vite, font, dan lainnya) tetap memakai lisensi masing-masing, lihat [NOTICE](NOTICE).
- Untuk izin komersial, hubungi pemegang hak cipta lewat profil GitHub repo ini.
- Ringkasan ini bukan nasihat hukum. Yang mengikat adalah teks [LICENSE](LICENSE).

## Sumber isi dan penafian

- Isi pelajaran **disusun dari bahan ajar yang diberikan oleh guru** untuk kurikulum kelas 1 SD/SDIT dan dirapikan menjadi slide. Hak atas bahan sumber tetap pada pemiliknya. Proyek ini **tidak berafiliasi dengan dan tidak disahkan oleh** Kementerian Pendidikan, penerbit, atau lembaga mana pun.
- **Bacaan Al-Qur'an, doa, hadis, harakat, dan angka Arab perlu diperiksa oleh guru yang menguasainya sebelum dipakai mengajar.** Jika menemukan kesalahan, buka issue dengan template "Koreksi isi pelajaran".
- Perangkat lunak ini diberikan apa adanya, tanpa jaminan apa pun.
- Tokoh Nabi tidak digambarkan wajahnya. Tidak ada merek atau tokoh berhak cipta dalam ilustrasi.
