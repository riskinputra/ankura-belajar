// Tangkapan layar panel ilustrasi per slide, untuk dilihat mata.
// Pakai: node scripts/shots.mjs '[["keluargaku",3],["bermain",5]]'   -> shots/<hash>-<nn>.png
// Lalu gabungkan jadi satu lembar kontak dengan: node scripts/shots.mjs --sheet
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const OUT = 'shots'
fs.mkdirSync(OUT, { recursive: true })
const arg = process.argv[2]
if (!arg || arg.startsWith('--')) {
  console.log('Pakai: node scripts/shots.mjs \'[["hash",nomor],...]\'')
  process.exit(1)
}
const list = JSON.parse(arg)
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] })
const p = await b.newPage()
await p.setViewport({ width: 1280, height: 720 })
for (const [hash, i] of list) {
  await p.goto('about:blank')
  await p.goto(`file://${process.cwd()}/dist-offline/index.html#${hash}-${i}`, { waitUntil: 'load' })
  await new Promise((r) => setTimeout(r, 1500))
  // Panel ilustrasi pada 1280x720 berada di x48,y56, ukuran 540x608.
  await p.screenshot({ path: `${OUT}/${hash}-${String(i).padStart(2, '0')}.png`, clip: { x: 48, y: 56, width: 540, height: 608 } })
  console.log(`${OUT}/${hash}-${String(i).padStart(2, '0')}.png`)
}
await b.close()
