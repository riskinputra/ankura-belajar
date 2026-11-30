# Menyajikan Media belajar

Aplikasi ini berupa situs statis (`dist/index.html` dan `dist/assets/`). Tidak ada login, akun, atau backend. Siapa pun yang punya alamatnya bisa membuka halaman.

## Lokal atau server Node

```
npm run build
npm start            # http://localhost:8080
```

`server/server.mjs` tanpa dependensi (Node 22 atau lebih baru). Variabel:

| Variabel | Bawaan | Fungsi |
|---|---|---|
| `PORT` | 8080 | port |
| `HOST` | 0.0.0.0 | alamat bind |

Endpoint `/healthz` mengembalikan `ok` untuk pemeriksaan kesehatan. Server juga mengirim header keamanan (CSP, `X-Frame-Options`, `Referrer-Policy`).

## Docker

```
docker build -t ankura-belajar .
docker run -p 8080:8080 ankura-belajar
```

## Netlify

`netlify.toml` mengatur build (`npm run build`, publish `dist`) dan header keamanan.

## HTTPS

Pasang di belakang HTTPS (Caddy, nginx, Cloudflare Tunnel, atau layanan hosting). Contoh Caddy:

```
belajar.contoh.id {
  reverse_proxy 127.0.0.1:8080
}
```

## Uji

`npm run verify` menjalankan build, `check:content`, dan audit tata letak. Tidak ada uji login karena fitur login sudah dihapus.
