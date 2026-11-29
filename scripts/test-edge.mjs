// Menguji logika Edge Function Netlify (netlify/edge-functions/basic-auth.ts) di Node 22.6 atau lebih baru.
// Dijalankan dengan: node --experimental-strip-types scripts/test-edge.mjs (lihat npm run test:edge)
import { spawnSync } from 'node:child_process'

if (!process.env.__EDGE_CHILD) {
  const cases = [
    { U: 'guru', P: 'rahasia-123', want: [401, 200, 401, 401], name: 'login aktif' },
    { U: '', P: '', want: [200, 200, 200, 200], name: 'tanpa kredensial: terbuka' },
    { U: 'guru', P: '', want: [503, 503, 503, 503], name: 'setengah terisi: 503' },
  ]
  let bad = false
  for (const c of cases) {
    const r = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', 'scripts/test-edge.mjs'], { env: { ...process.env, __EDGE_CHILD: '1', U: c.U, P: c.P }, encoding: 'utf8' })
    const got = JSON.parse(r.stdout.trim() || '[]')
    const ok = JSON.stringify(got) === JSON.stringify(c.want)
    if (!ok) bad = true
    console.log(`${ok ? 'OK  ' : 'GAGAL'} ${c.name} ${ok ? '' : `(dapat ${JSON.stringify(got)}${r.stderr ? ' ' + r.stderr.slice(0, 200) : ''})`}`)
  }
  process.exit(bad ? 1 : 0)
}

globalThis.Netlify = { env: { get: (k) => ({ BASIC_AUTH_USER: process.env.U, BASIC_AUTH_PASS: process.env.P })[k] || undefined } }
const mod = await import(new URL('../netlify/edge-functions/basic-auth.ts', import.meta.url).href)
const next = async () => new Response('ok', { status: 200 })
const call = async (h) => (await mod.default(new Request('https://x/', { headers: h }), { next })).status
const b = (u, p) => ({ authorization: 'Basic ' + Buffer.from(`${u}:${p}`).toString('base64') })
console.log(JSON.stringify([await call({}), await call(b('guru', 'rahasia-123')), await call(b('guru', 'salah')), await call({ authorization: 'Basic !!!' })]))
