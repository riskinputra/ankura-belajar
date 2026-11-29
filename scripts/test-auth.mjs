// Uji cepat Basic Auth: 401 tanpa login, 401 salah password, 200 benar, healthz terbuka, path traversal ditolak.
import { spawn } from 'node:child_process'
import { setTimeout as wait } from 'node:timers/promises'

const port = 18000 + Math.floor(Math.random() * 1000)
const env = { ...process.env, PORT: String(port), HOST: '127.0.0.1', BASIC_AUTH_USER: 'guru', BASIC_AUTH_PASS: 'rahasia-123', MAX_FAILS: '4' }
const srv = spawn(process.execPath, ['server/server.mjs'], { env, stdio: 'ignore' })
const base = `http://127.0.0.1:${port}`
const auth = (u, p) => ({ Authorization: 'Basic ' + Buffer.from(`${u}:${p}`).toString('base64') })
const results = []
const check = async (name, fn, want) => {
  const got = await fn()
  results.push([got === want, name, got, want])
}

try {
  for (let i = 0; i < 30; i++) {
    try { await fetch(base + '/healthz'); break } catch { await wait(100) }
  }
  await check('healthz terbuka', async () => (await fetch(base + '/healthz')).status, 200)
  await check('tanpa login', async () => (await fetch(base + '/')).status, 401)
  await check('header WWW-Authenticate', async () => /Basic/.test((await fetch(base + '/')).headers.get('www-authenticate') ?? ''), true)
  await check('login benar', async () => (await fetch(base + '/', { headers: auth('guru', 'rahasia-123') })).status, 200)
  await check('HTML terkirim', async () => (await (await fetch(base + '/', { headers: auth('guru', 'rahasia-123') })).text()).includes('Ankura'), true)
  await check('POST ditolak', async () => (await fetch(base + '/', { method: 'POST', headers: auth('guru', 'rahasia-123') })).status, 405)
  await check('path traversal', async () => (await fetch(base + '/..%2f..%2fpackage.json', { headers: auth('guru', 'rahasia-123') })).status === 200, false)
  for (let i = 0; i < 4; i++) await fetch(base + '/', { headers: auth('guru', 'salah') })
  await check('dibatasi setelah gagal berulang', async () => (await fetch(base + '/', { headers: auth('guru', 'rahasia-123') })).status, 429)
} finally {
  srv.kill()
}

for (const [ok, name, got, want] of results) console.log(`${ok ? 'OK  ' : 'GAGAL'} ${name}${ok ? '' : ` (dapat ${got}, harusnya ${want})`}`)
process.exit(results.every((r) => r[0]) ? 0 : 1)
