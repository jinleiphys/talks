// Screenshots for checking: node tools/shots.mjs <outdir> [slides, e.g. 1,3:4,10:1] [width]  (slide:click)
import { createRequire } from 'node:module'
const { chromium } = createRequire(process.cwd() + '/')('playwright-chromium')
const [out, list = Array.from({ length: 11 }, (_, i) => i + 1).join(','), w = '1280'] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-angle=metal', '--no-proxy-server'] })
const jobs = list.split(',')
async function worker() {
  const p = await b.newPage({ viewport: { width: +w, height: Math.round(w * 9 / 16) }, deviceScaleFactor: 1.5 })
  await p.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
  p.on('pageerror', e => { if (!/Wake Lock/.test(e)) console.log('pageerror', String(e).slice(0, 200)) })
  for (let s; (s = jobs.shift());) {
  const [n, c = '0'] = s.split(':')
  await p.goto(`http://localhost:3041/${n}?clicks=${c}`, { waitUntil: 'load' }); await p.waitForTimeout(n === '1' || n === '11' ? 5000 : 3500)
  await p.screenshot({ path: `${out}/s${n.padStart(2, '0')}_${c}.png` })
  const bad = await p.evaluate(() => { const r = [], L = [...document.querySelectorAll('.slidev-page')].find(e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width); if (!L) return ['no slide']
    const B = L.getBoundingClientRect(); for (const e of L.querySelectorAll('p,h1,h3,span,b,strong,code,em,div')) { if (![...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) continue
      const q = e.getBoundingClientRect(); if (!q.width) continue; const fs = parseFloat(getComputedStyle(e).fontSize)
      if (q.left < B.left - 1 || q.right > B.right + 1 || q.bottom > B.bottom + 1) r.push('OUT ' + e.textContent.trim().slice(0, 30)); if (fs < 12.4) r.push('SMALL ' + fs + ' ' + e.textContent.trim().slice(0, 20)) } return r })
  console.log(s, bad.join(' | ') || 'ok')
}
}
await Promise.all(Array.from({ length: 4 }, worker))   // four pages at a time
await b.close()
