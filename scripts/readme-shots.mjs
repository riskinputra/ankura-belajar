// Membuat tangkapan layar README ke docs/images. Pakai: node scripts/readme-shots.mjs
// Font Google tidak selalu bisa diunduh di lingkungan terbatas. Bila FONTS_DIR diisi
// (berisi node_modules/@fontsource/{lexend,andika,amiri}), font dipasok dari sana.
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'

const FONTS = process.env.FONTS_DIR
const fontCss = () => {
  const face = (fam, pkg, file, weight, range) => {
    const p = path.join(FONTS, 'node_modules/@fontsource', pkg, 'files', file)
    const b64 = fs.readFileSync(p).toString('base64')
    return `@font-face{font-family:'${fam}';font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2');${range ? `unicode-range:${range};` : ''}}`
  }
  const out = []
  for (const w of [400, 500, 600, 700]) out.push(face('Lexend', 'lexend', `lexend-latin-${w}-normal.woff2`, w))
  for (const w of [400, 700]) out.push(face('Andika', 'andika', `andika-latin-${w}-normal.woff2`, w))
  for (const w of [400, 700]) {
    out.push(face('Amiri', 'amiri', `amiri-arabic-${w}-normal.woff2`, w, 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF'))
    out.push(face('Amiri', 'amiri', `amiri-latin-${w}-normal.woff2`, w, 'U+0000-00FF'))
  }
  return out.join('\n')
}

const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] })
const p = await b.newPage()
await p.setViewport({ width: 1280, height: 720 })
if (FONTS) {
  const css = fontCss()
  await p.setRequestInterception(true)
  p.on('request', (r) => {
    const u = r.url()
    if (u.includes('fonts.googleapis.com/css')) r.respond({ status: 200, contentType: 'text/css', body: css })
    else if (u.includes('fonts.gstatic.com')) r.abort()
    else r.continue()
  })
}
const base = `file://${process.cwd()}/dist-offline/index.html`
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const shot = async (name) => {
  await wait(1800)
  await p.screenshot({ path: `docs/images/${name}.png` })
  console.log(`docs/images/${name}.png`)
}

// layar pembuka: ?splash=1 memaksanya tampil di browser otomatis
await p.goto(`${base}?splash=1`, { waitUntil: 'load' })
await wait(2700)
await p.screenshot({ path: 'docs/images/splash.png' })
console.log('docs/images/splash.png')
await p.goto('about:blank')
await p.goto(base, { waitUntil: 'load' })
await wait(800)
await p.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.trim().startsWith('1'))?.click())
await shot('mapel')

for (const [name, hash] of [['slide-arab', 'keluargaku-14'], ['slide-matematika', 'kurang-4'], ['slide-tahsin', 'harakat-3'], ['slide-pjok', 'manipulatif-3']]) {
  await p.goto('about:blank')
  await p.goto(`${base}#${hash}`, { waitUntil: 'load' })
  await shot(name)
}
await b.close()
