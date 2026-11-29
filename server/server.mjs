// Server statis kecil dengan HTTP Basic Auth. Tanpa dependensi.
// Pakai: BASIC_AUTH_USER=guru BASIC_AUTH_PASS='...' node server/server.mjs
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
const {
  BASIC_AUTH_USER: USER,
  BASIC_AUTH_PASS: PASS,
  PORT = '8080',
  HOST = '0.0.0.0',
  ALLOW_NO_AUTH,
  TRUST_PROXY,
  MAX_FAILS = '10',
} = process.env

const noAuth = ALLOW_NO_AUTH === '1'
if (!noAuth) {
  if (!USER || !PASS) {
    console.error('BASIC_AUTH_USER dan BASIC_AUTH_PASS wajib diisi. Untuk percobaan lokal saja: ALLOW_NO_AUTH=1')
    process.exit(1)
  }
  if (PASS.length < 8) {
    console.error('BASIC_AUTH_PASS minimal 8 karakter.')
    process.exit(1)
  }
}
if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  console.error('dist/index.html belum ada. Jalankan: npm run build')
  process.exit(1)
}

const sha = (v) => crypto.createHash('sha256').update(v).digest()
const userHash = USER ? sha(USER) : null
const passHash = PASS ? sha(PASS) : null

function checkAuth(header) {
  if (!header || !header.startsWith('Basic ')) return false
  let decoded
  try {
    decoded = Buffer.from(header.slice(6), 'base64').toString('utf8')
  } catch {
    return false
  }
  const i = decoded.indexOf(':')
  if (i < 0) return false
  const okUser = crypto.timingSafeEqual(sha(decoded.slice(0, i)), userHash)
  const okPass = crypto.timingSafeEqual(sha(decoded.slice(i + 1)), passHash)
  return okUser && okPass
}

// Pembatas percobaan gagal per IP: MAX_FAILS kali dalam 5 menit, lalu 429.
const WINDOW = 5 * 60 * 1000
const fails = new Map()
const clientIp = (req) => (TRUST_PROXY === '1' ? String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() : '') || req.socket.remoteAddress || 'unknown'
function blocked(ip) {
  const f = fails.get(ip)
  if (!f) return false
  if (Date.now() - f.first > WINDOW) {
    fails.delete(ip)
    return false
  }
  return f.count >= Number(MAX_FAILS)
}
function recordFail(ip) {
  const f = fails.get(ip)
  if (!f || Date.now() - f.first > WINDOW) fails.set(ip, { count: 1, first: Date.now() })
  else f.count++
}
setInterval(() => {
  for (const [ip, f] of fails) if (Date.now() - f.first > WINDOW) fails.delete(ip)
}, 60_000).unref()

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

  if (!noAuth) {
    const ip = clientIp(req)
    if (blocked(ip)) return send(res, 429, 'Terlalu banyak percobaan. Coba lagi beberapa menit.', { 'Retry-After': '300', 'Content-Type': 'text/plain; charset=utf-8' })
    if (!checkAuth(req.headers.authorization)) {
      if (req.headers.authorization) recordFail(ip)
      return send(res, 401, 'Perlu login.', { 'WWW-Authenticate': 'Basic realm="Ankura", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' })
    }
  }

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
  console.log(`Ankura di http://${HOST}:${PORT} ${noAuth ? '(TANPA login, hanya untuk percobaan)' : '(Basic Auth aktif)'}`)
  if (!noAuth) console.log('Pasang di belakang HTTPS. Basic Auth tanpa TLS mengirim password apa adanya.')
})

for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)))
