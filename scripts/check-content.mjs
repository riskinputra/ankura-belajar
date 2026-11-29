// Pemeriksa isi pelajaran. Gagal (exit 1) jika ada struktur yang rusak.
import fs from 'node:fs'
import { loadContent } from './lessons.mjs'

const { lessons } = await loadContent()
const artSrc = fs.readFileSync('src/art/Art.tsx', 'utf8')
const router = artSrc.slice(artSrc.indexOf('export function Art('))
const known = new Set([...router.matchAll(/^    case '([a-z]+)':/gm)].map((m) => m[1]))
const errors = []
const warn = []
const hashes = new Set()
const ids = new Set()

for (const l of lessons) {
  if (hashes.has(l.hash)) errors.push(`hash ganda: ${l.hash}`)
  hashes.add(l.hash)
  if (!/^[a-z]+$/.test(l.hash)) errors.push(`${l.id}: hash harus huruf kecil tanpa tanda hubung ("${l.hash}")`)
  if (l.engine === 'face') continue
  l.steps.forEach((s, i) => {
    const where = `${l.hash}#${i + 1} (${s.id})`
    if (ids.has(s.id)) errors.push(`${where}: id ganda`)
    ids.add(s.id)
    if (!l.scenes[s.scene]) errors.push(`${where}: scene ${s.scene} tidak ada`)
    if (!s.art) warn.push(`${where}: tanpa ilustrasi`)
    else if (!known.has(s.art.split(':')[0])) errors.push(`${where}: awalan ilustrasi tidak dikenal "${s.art}"`)
    if (s.kind === 'arabic' && !s.arabic) errors.push(`${where}: kind arabic tanpa teks`)
    if (s.kind === 'list' && !(s.items?.length)) errors.push(`${where}: kind list tanpa items`)
    if (s.kind === 'table' && !(s.rows?.length)) errors.push(`${where}: kind table tanpa rows`)
    if (s.kind === 'fact' && !(s.lines?.length)) errors.push(`${where}: kind fact tanpa lines`)
  })
  l.scenes.forEach((sc, i) => {
    const n = sc.notes
    if (!n) warn.push(`${l.hash} bagian ${i + 1} "${sc.title}": tanpa catatan guru`)
    else for (const k of ['skrip', 'pemantik', 'kesalahan', 'aktivitas']) if (!n[k]) warn.push(`${l.hash} bagian ${i + 1}: catatan "${k}" kosong`)
    if (!l.steps.some((s) => s.scene === i)) errors.push(`${l.hash} bagian ${i + 1} "${sc.title}": tidak punya slide`)
  })
}
console.log(`${lessons.length} pelajaran diperiksa, awalan ilustrasi: ${[...known].join(', ')}`)
const byLesson = {}
for (const w of warn) { const k = w.split(/[ #]/)[0]; byLesson[k] = (byLesson[k] ?? 0) + 1 }
for (const [k, n] of Object.entries(byLesson)) console.log(`PERINGATAN ${k}: ${n} catatan guru atau ilustrasi belum lengkap`)
if (process.argv.includes('--verbose')) for (const w of warn) console.log('  ', w)
for (const e of errors) console.log('GALAT', e)
process.exit(errors.length ? 1 : 0)
