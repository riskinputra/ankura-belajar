---
name: deploy-basic-auth
description: Menyajikan Media belajar dengan HTTP Basic Auth lewat server/server.mjs atau Docker, termasuk variabel lingkungan dan HTTPS. Pakai saat diminta memasang login atau men-deploy.
---

# Deploy dengan Basic Auth

Baca `docs/deploy.md`.

1. `npm run build` (menghasilkan `dist/index.html`).
2. Kredensial lewat variabel lingkungan, tidak pernah ditulis di berkas yang di-commit. `.env.example` adalah contoh. Sandi minimal 8 karakter, sebaiknya acak: `openssl rand -base64 18`.
3. Lokal: `BASIC_AUTH_USER=... BASIC_AUTH_PASS=... npm start`. Docker: `docker build -t media-belajar .` lalu `docker run -p 8080:8080 -e ... media-belajar`.
4. Pasang di belakang **HTTPS**. Di belakang reverse proxy set `TRUST_PROXY=1`.
5. `npm run test:auth` harus semua OK. Cek manual: tanpa login 401, `/healthz` 200.

Batas yang harus disampaikan: satu kredensial bersama, pembatas percobaan hanya di memori, dan versi artifact Claude yang dipublikasikan tidak memakai server ini.
