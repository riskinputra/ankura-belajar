// Menjalankan audit tata letak di 4 ukuran layar secara paralel.
// Pakai: npm run audit            (semua pelajaran)
//        ONLY=kurang,bermain npm run audit
import { spawn } from 'node:child_process'

const SIZES = ['1280x800', '1733x800', '1024x768', '844x390']
const runs = SIZES.map(
  (size, vp) =>
    new Promise((resolve) => {
      let out = ''
      const p = spawn(process.execPath, ['scripts/audit.mjs'], { env: { ...process.env, VP: String(vp) } })
      p.stdout.on('data', (d) => (out += d))
      p.stderr.on('data', (d) => (out += d))
      p.on('close', (code) => resolve({ size, out: out.trim(), code }))
    }),
)
const results = await Promise.all(runs)
let bad = false
for (const r of results) {
  const clear = r.code === 0 && r.out.includes('ALL CLEAR')
  if (!clear) bad = true
  console.log(`== ${r.size}: ${clear ? 'bersih' : 'ADA MASALAH'}`)
  if (!clear) console.log(r.out)
}
process.exit(bad ? 1 : 0)
