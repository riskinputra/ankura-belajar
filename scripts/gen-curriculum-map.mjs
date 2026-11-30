// Membuat docs/curriculum-map.md dari registry modul (src/modules/index.ts). Jalankan: npm run docs:map
import fs from 'node:fs'
import { loadContent } from './lessons.mjs'

const { subjects, lessons } = await loadContent()
const byHash = Object.fromEntries(lessons.map((l) => [l.hash, l]))
const lines = ['# Peta kurikulum', '', '_Dibuat otomatis oleh `npm run docs:map`. Jangan diubah manual._', '', '| Mapel | Bab | Alamat langsung | Engine | Slide | Bagian | Catatan guru |', '|---|---|---|---|---|---|---|']
for (const s of subjects) {
  for (const b of s.babs) {
    const l = byHash[b.hash]
    let notes = '-'
    if (l) {
      const keys = ['skrip', 'pemantik', 'kesalahan', 'aktivitas']
      const full = l.scenes.filter((sc) => sc.notes && keys.every((k) => sc.notes[k])).length
      notes = l.scenes.length ? `${full}/${l.scenes.length} lengkap` : '-'
    }
    lines.push(`| ${s.name} | ${b.title} | \`#${b.hash}\` | ${b.engine} | ${b.steps} | ${b.scenes} | ${notes} |`)
  }
}
lines.push('', `Total: ${lessons.length} bab, ${lessons.reduce((n, l) => n + l.steps.length, 0)} slide.`, '')
fs.writeFileSync('docs/curriculum-map.md', lines.join('\n'))
console.log('docs/curriculum-map.md ditulis')
