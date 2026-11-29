// Ekspor PNG dari aset merek: ikon 512, apple-touch-icon 180, dan gambar pratinjau sosial GitHub 1280x640.
// Butuh Chrome. Jalankan: node scripts/brand-png.mjs
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const uri = (f) => `data:image/svg+xml;base64,${fs.readFileSync(f).toString('base64')}`
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] })
const p = await b.newPage()

const render = async (w, h, body, file, transparent = false) => {
  await p.setViewport({ width: w, height: h })
  await p.setContent(`<body style="margin:0;width:${w}px;height:${h}px;display:grid;place-items:center;background:${transparent ? 'transparent' : '#FFF3D6'}">${body}</body>`)
  await p.screenshot({ path: file, omitBackground: transparent })
  console.log(file)
}

await render(512, 512, `<img src="${uri('brand/logo-mark.svg')}" width="512" height="512">`, 'brand/logo-512.png', true)
await render(180, 180, `<img src="${uri('brand/logo-mark.svg')}" width="180" height="180">`, 'brand/apple-touch-icon.png', true)
await render(1280, 640, `<img src="${uri('brand/logo.svg')}" width="860">`, 'brand/social-preview.png')
await b.close()
