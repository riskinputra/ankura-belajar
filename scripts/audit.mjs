import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] })
const w = (ms) => new Promise(r => setTimeout(r, ms))
import { loadContent } from './lessons.mjs'
const { subjects } = await loadContent()
const counts = Object.fromEntries(subjects.flatMap((s) => s.babs.filter((b) => b.hash && b.engine !== 'face').map((b) => [b.hash, b.steps])))
const only = process.env.ONLY?.split(',')
if (only) for (const k of Object.keys(counts)) if (!only.includes(k)) delete counts[k]
const ALL = [[1280,800],[1733,800],[1024,768],[844,390]]
const VPS = [ALL[Number(process.env.VP)]]
const bad = []
let checked = 0
for (const [vw, vh] of VPS) {
  const p = await b.newPage(); await p.setViewport({ width: vw, height: vh })
  for (const [lesson, n] of Object.entries(counts)) {
    for (let i = 1; i <= n; i++) {
      await p.goto('about:blank')
      await p.goto(`file://${process.cwd()}/dist-offline/index.html#${lesson}-${i}`, { waitUntil: 'load' })
      await w(900)
      const combos = await p.evaluate(() => {
        const tabs = [...document.querySelectorAll('[role=tablist][aria-label]')]
        return { variants: tabs.find(t => t.getAttribute('aria-label') === 'Versi bacaan') ? 2 : 1, parts: !!tabs.find(t => t.getAttribute('aria-label') === 'Tampilan bacaan') }
      })
      const run = async (label) => {
        await w(700)
        const r = await p.evaluate(() => {
          const stage = document.querySelector('.stage').getBoundingClientRect()
          const c = document.querySelector('[data-content]')?.getBoundingClientRect()
          const pill = document.querySelector('[data-pill]')?.getBoundingClientRect()
          const art = document.querySelector('.stage svg')?.getBoundingClientRect()
          const out = []
          if (c && pill && c.bottom > pill.top - 2) out.push(`content bottom ${Math.round(c.bottom)} > pill top ${Math.round(pill.top)}`)
          if (c && c.right > window.innerWidth + 1) out.push('content beyond right edge')
          if (c && c.top < stage.top + 50 * (stage.height / 720)) out.push('content under progress bar')
          // semua teks di dalam viewport
          let off = 0
          document.querySelectorAll('.stage [data-content] *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > window.innerWidth + 1 || r.left < -1)) off++ })
          if (off) out.push(off + ' elements outside viewport')
          // tombol "Catatan guru" / hint menimpa konten
          const btns = [...document.querySelectorAll('.stage button, .stage [aria-hidden=true]')].map(e => e.getBoundingClientRect()).filter(r => r.width && r.top > stage.top + stage.height * 0.85 / 1)
          if (c) for (const r of btns) if (!(r.right < c.left || r.left > c.right || r.bottom < c.top || r.top > c.bottom)) { out.push('overlaps floating control'); break }
          return out
        })
        checked++
        if (r.length) bad.push(`${vw}x${vh} ${lesson}-${i} ${label}: ${r.join('; ')}`)
      }
      await run('base')
      if (combos.variants === 2) {
        await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].find(x => x.textContent === 'Versi 2').click())
        await run('v2')
        if (await p.evaluate(() => !!document.querySelector('[aria-label="Tampilan bacaan"]'))) {
          for (const t of ['Arab', 'Latin', 'Arti']) {
            await p.evaluate((t) => [...document.querySelectorAll('[role=tab]')].find(x => x.textContent === t).click(), t)
            await run('v2-' + t)
          }
        }
      }
    }
  }
  await p.close()
}
console.log('checked', checked)
console.log(bad.join('\n') || 'ALL CLEAR')
await b.close()
