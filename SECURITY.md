# Keamanan

Aplikasi ini berupa halaman statis tanpa backend, tanpa akun, dan tanpa menyimpan data anak. Bagian yang relevan dengan keamanan adalah `server/server.mjs` (Basic Auth) dan `netlify/edge-functions/basic-auth.ts`.

## Melaporkan kerentanan

Jangan membuka issue publik. Gunakan fitur **Report a vulnerability** pada tab Security repo ini (GitHub private vulnerability reporting), atau hubungi pemelihara lewat alamat yang tercantum di profil GitHub mereka. Sertakan langkah mengulang dan dampaknya. Pemelihara berusaha menanggapi dalam 7 hari.

## Catatan

- Basic Auth hanya aman di atas HTTPS.
- Kredensial hanya lewat variabel lingkungan. Jangan pernah commit `.env`.
