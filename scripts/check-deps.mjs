// Menegakkan aturan arsitektur (lihat docs/architecture.md). Tanpa dependensi. Gagal (exit 1) bila ada pelanggaran.
//   shared/    tidak mengimpor modules/, features/, app/
//   modules/X  hanya mengimpor shared/ dan dirinya sendiri (tidak modul lain, features, app)
//   features/X mengimpor shared/ dan registry modules/index.ts saja; tidak fitur lain, tidak app
//   siklus impor dilarang (import type tidak dihitung)
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve('src')
const EXT = ['.ts', '.tsx']
const files = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (EXT.includes(path.extname(p)) && !p.endsWith('.d.ts')) files.push(p)
  }
})(SRC)

const rel = (p) => path.relative(SRC, p).split(path.sep).join('/')
function resolve(from, spec) {
  if (!spec.startsWith('.')) return null
  const base = path.resolve(path.dirname(from), spec)
  for (const c of [base, ...EXT.map((e) => base + e), ...EXT.map((e) => path.join(base, 'index' + e))]) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c
  return null
}

const graph = new Map()
const errors = []
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8')
  const deps = []
  for (const m of src.matchAll(/^\s*(import|export)\s+(type\s+)?(?:[^'"]*?\sfrom\s+)?['"]([^'"]+)['"]/gm)) {
    const to = resolve(f, m[3])
    if (!to) {
      if (m[3].startsWith('.')) errors.push(`${rel(f)}: impor tidak ditemukan "${m[3]}"`)
      continue
    }
    deps.push({ to, typeOnly: !!m[2] })
  }
  graph.set(f, deps)
}

const layer = (r) => r.split('/')[0]
const unit = (r) => r.split('/')[1]
for (const [f, deps] of graph) {
  const a = rel(f)
  for (const { to } of deps) {
    const b = rel(to)
    const la = layer(a)
    const lb = layer(b)
    const where = `${a} -> ${b}`
    if (la === 'shared' && lb !== 'shared') errors.push(`shared harus dasar, tidak boleh mengimpor ke atas: ${where}`)
    if (la === 'modules' && unit(a) !== 'index.ts') {
      if (lb !== 'shared' && !(lb === 'modules' && unit(b) === unit(a))) errors.push(`modul hanya boleh memakai shared (dan dirinya sendiri): ${where}`)
    }
    if (la === 'features') {
      if (lb === 'modules' && b !== 'modules/index.ts') errors.push(`features hanya boleh lewat registry modules/index.ts: ${where}`)
      if (lb === 'features' && unit(b) !== unit(a)) errors.push(`fitur tidak boleh mengimpor fitur lain: ${where}`)
      if (lb === 'app') errors.push(`features tidak boleh mengimpor app: ${where}`)
    }
  }
}

// siklus (DFS, abaikan import type)
const state = new Map()
const stack = []
function dfs(f) {
  state.set(f, 1)
  stack.push(f)
  for (const { to, typeOnly } of graph.get(f) ?? []) {
    if (typeOnly) continue
    if (state.get(to) === 1) errors.push(`siklus impor: ${[...stack.slice(stack.indexOf(to)), to].map(rel).join(' -> ')}`)
    else if (!state.has(to)) dfs(to)
  }
  stack.pop()
  state.set(f, 2)
}
for (const f of graph.keys()) if (!state.has(f)) dfs(f)

const edges = [...graph.values()].reduce((n, d) => n + d.length, 0)
console.log(`${files.length} berkas, ${edges} impor diperiksa`)
for (const e of errors) console.log('GALAT', e)
process.exit(errors.length ? 1 : 0)
