// Memuat daftar pelajaran dari registry modul src/modules/index.ts (tanpa browser).
// Dipakai oleh audit, pemeriksa konten, dan `npm run lessons`.
import { createServer } from 'vite'
import { fileURLToPath } from 'node:url'

export async function loadContent() {
  const server = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
  try {
    const mod = await server.ssrLoadModule('/src/modules/index.ts')
    const art = await server.ssrLoadModule('/src/shared/art-kit/index.ts')
    const subjects = mod.AVAILABLE_GRADES.flatMap((grade) => mod.subjectsFor(grade).map((s) => ({ grade, ...s }))).map((s) => ({ grade: s.grade, id: s.id, name: s.name, babs: s.babs.map((b) => ({ id: b.id, title: b.title, hash: b.lesson?.hash, engine: b.lesson?.engine, steps: b.lesson?.steps.length ?? 0, scenes: b.lesson?.scenes?.length ?? 0 })) }))
    return { subjects, lessons: mod.LESSONS, artPrefixes: art.artPrefixes() }
  } finally {
    await server.close()
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { subjects } = await loadContent()
  if (process.argv.includes('--json')) console.log(JSON.stringify(Object.fromEntries(subjects.flatMap((s) => s.babs.filter((b) => b.hash).map((b) => [b.hash, b.steps]))), null, 0))
  else for (const s of subjects) { console.log(s.name); for (const b of s.babs) console.log(`  #${b.hash ?? '-'}  ${b.title}  (${b.steps} langkah, ${b.scenes} bagian)`) }
}
