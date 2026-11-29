// Server statis kecil untuk dist/. Tanpa dependensi.
// Pakai: npm start (PORT dan HOST bisa diubah lewat variabel lingkungan)
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
const { PORT = '8080', HOST = '0.0.0.0' } = process.env

if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  console.error('dist/index.html belum ada. Jalankan: npm run build')
  process.exit(1)
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.woff2': 'font/woff2' }
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'",
}

function send(res, code, body, headers = {}) {
  res.writeHead(code, { ...SECURITY, ...headers })
  res.end(body)
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (url.pathname === '/healthz') return send(res, 200, 'ok', { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' })

  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' })

  let rel
  try {
    rel = decodeURIComponent(url.pathname)
  } catch {
    return send(res, 400, 'Bad request')
  }
  if (rel.includes('\0')) return send(res, 400, 'Bad request')
  const file = path.resolve(ROOT, '.' + (rel.endsWith('/') ? rel + 'index.html' : rel))
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, 'Forbidden')

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Tidak ditemukan', { 'Content-Type': 'text/plain; charset=utf-8' })
    const ext = path.extname(file)
    const headers = { 'Content-Type': TYPES[ext] ?? 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': ext === '.html' ? 'no-store' : 'private, max-age=3600' }
    res.writeHead(200, { ...SECURITY, ...headers })
    if (req.method === 'HEAD') return res.end()
    fs.createReadStream(file).pipe(res)
  })
})

server.listen(Number(PORT), HOST, () => {
  console.log(`Ankura di http://${HOST}:${PORT}`)
})

for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)))
