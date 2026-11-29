# Menyajikan dengan Basic Auth

`dist/index.html` adalah berkas statis, jadi login tidak bisa dipasang di dalamnya. `server/server.mjs` menyajikan `dist/` dengan HTTP Basic Auth, tanpa dependensi (Node 22 atau lebih baru).

## Jalankan lokal

```bash
npm run build
BASIC_AUTH_USER=guru BASIC_AUTH_PASS='sandi-panjang-acak' npm start
# buka http://localhost:8080
```

Server menolak berjalan tanpa `BASIC_AUTH_USER` dan `BASIC_AUTH_PASS` (sandi minimal 8 karakter). Hanya untuk percobaan: `ALLOW_NO_AUTH=1`.

## Variabel lingkungan

| Nama | Bawaan | Arti |
|---|---|---|
| `BASIC_AUTH_USER` | wajib | nama pengguna |
| `BASIC_AUTH_PASS` | wajib | sandi, minimal 8 karakter |
| `PORT` | 8080 | port |
| `HOST` | 0.0.0.0 | alamat bind |
| `TRUST_PROXY` | 0 | isi 1 bila di belakang proxy tepercaya agar IP dibaca dari `X-Forwarded-For` |
| `MAX_FAILS` | 10 | login gagal per IP per 5 menit sebelum 429 |
| `ALLOW_NO_AUTH` | kosong | 1 = matikan login (hanya percobaan) |

Salin `.env.example`. Jangan commit `.env`.

## Docker

```bash
docker build -t ankura-belajar .
docker run -p 8080:8080 -e BASIC_AUTH_USER=guru -e BASIC_AUTH_PASS='...' ankura-belajar
```

Image dibuat dua tahap, berjalan sebagai pengguna `node`, dan punya `HEALTHCHECK` ke `/healthz`.

## Perilaku server

- `/healthz` terbuka tanpa login, untuk pemeriksaan kesehatan.
- Semua jalur lain butuh login. Tanpa atau salah login: 401 dengan `WWW-Authenticate`. Perbandingan kredensial tahan serangan waktu.
- Setelah `MAX_FAILS` percobaan salah dari satu IP dalam 5 menit: 429 dan `Retry-After`.
- Hanya GET dan HEAD. Jalur dibatasi ke dalam `dist/` (tidak bisa keluar lewat `..`).
- Header keamanan: CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: no-referrer`. CSP mengizinkan Google Fonts karena `index.html` memuat Lexend, Andika, dan Amiri dari sana.
- HTML tidak di-cache (`no-store`), aset lain `private`.

## HTTPS wajib

Basic Auth mengirim sandi hampir apa adanya. **Pasang di belakang HTTPS** (Caddy, nginx, Cloudflare Tunnel, atau layanan hosting). Contoh Caddy:

```
belajar.contoh.id {
  reverse_proxy 127.0.0.1:8080
}
```

Dengan proxy, set `TRUST_PROXY=1`.

## Netlify

`netlify.toml` mengatur build (`npm run build`, publish `dist`), header keamanan (CSP, `X-Frame-Options`, dan lainnya), dan memasang Edge Function `netlify/edge-functions/basic-auth.ts` pada semua jalur.

Langkah: dorong repo ke GitHub, lalu di Netlify pilih *Add new site, Import an existing project*.

Login Basic Auth di Netlify bersifat opsional dan gratis (tidak memakai fitur *Password Protection* berbayar):

| `BASIC_AUTH_USER` | `BASIC_AUTH_PASS` | Hasil |
|---|---|---|
| kosong | kosong | situs terbuka untuk umum |
| terisi | terisi | login diminta pada semua jalur |
| hanya salah satu terisi | | 503 pada semua jalur, agar tidak terbuka tanpa sengaja |

Isi variabel di *Site configuration, Environment variables*, lalu deploy ulang. Repo yang publik aman karena kredensial tidak ada di repo.

Uji logika fungsi ini secara lokal dengan `npm run test:edge` (Node 22.6 atau lebih baru). Fungsi memakai `Netlify.env.get` dan Web Crypto, sama seperti di lingkungan Deno Netlify. Pengujian di Netlify sebenarnya tetap perlu dilakukan setelah deploy pertama.

Batas: pembatas percobaan login gagal (429) hanya ada di `server/server.mjs`, tidak di Edge Function Netlify. Gunakan sandi panjang dan acak.

## Batas

- Satu pasang kredensial bersama. Tidak ada akun per guru, kedaluwarsa, atau pembatalan sesi.
- Pembatas percobaan disimpan di memori, hilang saat server dimulai ulang, dan tidak dibagi antar instance.
- Versi yang dipublikasikan sebagai artifact Claude tidak melewati server ini, jadi tidak memakai Basic Auth.

## Uji

`npm run test:auth` menjalankan server pada port acak dan memeriksa: healthz terbuka, 401 tanpa login, 401 salah sandi, 200 benar, POST 405, path traversal ditolak, 429 setelah gagal berulang.
