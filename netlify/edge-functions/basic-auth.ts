// Basic Auth untuk Netlify (Edge Function, Deno). Hanya aktif jika kedua variabel
// BASIC_AUTH_USER dan BASIC_AUTH_PASS diisi. Jika keduanya kosong, situs terbuka untuk umum.
// Jika hanya salah satu terisi, situs menolak semua permintaan (503) agar tidak terbuka tanpa sengaja.

declare const Netlify: { env: { get(key: string): string | undefined } }

const enc = new TextEncoder()
const sha = async (v: string) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(v)))
const same = (a: Uint8Array, b: Uint8Array) => {
  let d = a.length ^ b.length
  for (let i = 0; i < a.length; i++) d |= a[i] ^ (b[i] ?? 0)
  return d === 0
}

export default async (req: Request, context: { next(): Promise<Response> }) => {
  const user = Netlify.env.get('BASIC_AUTH_USER')
  const pass = Netlify.env.get('BASIC_AUTH_PASS')
  if (!user && !pass) return context.next()
  if (!user || !pass) return new Response('Konfigurasi login tidak lengkap.', { status: 503 })

  const header = req.headers.get('authorization') ?? ''
  if (header.startsWith('Basic ')) {
    try {
      const decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)))
      const i = decoded.indexOf(':')
      if (i >= 0) {
        const okUser = same(await sha(decoded.slice(0, i)), await sha(user))
        const okPass = same(await sha(decoded.slice(i + 1)), await sha(pass))
        if (okUser && okPass) return context.next()
      }
    } catch {
      /* header rusak: jatuh ke 401 */
    }
  }
  return new Response('Perlu login.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Ankura", charset="UTF-8"', 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
