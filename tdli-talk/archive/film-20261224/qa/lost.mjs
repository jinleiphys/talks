// Lose the graphics context during the talk: (a) driver gives it back, (b) it never comes back, (c) no graphics for the first 6 s after opening.   node lost.mjs <base> <out>
import { chromium } from 'playwright-chromium'
import fs from 'node:fs'
const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true })
const b = await chromium.launch({ channel: 'chromium', args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=vulkan', '--enable-features=Vulkan', '--hide-scrollbars'] })
for (const back of [true, false]) {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let loads = 0; p.on('load', () => loads++); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 200)))
  await p.goto(`${base}/9?clicks=0&dark`); await p.waitForSelector('.film canvas.on', { timeout: 30000 }); await p.waitForTimeout(6000)
  const n = back ? 'a' : 'b'; await p.screenshot({ path: `${out}/${n}0.jpg`, type: 'jpeg' })
  await p.evaluate(back => { const c = document.querySelector('.film canvas'), g = c.getContext('webgl2'), x = g.getExtension('WEBGL_lose_context'); x.loseContext(); if (back) setTimeout(() => x.restoreContext(), 800) }, back)
  await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${n}1.jpg`, type: 'jpeg' })
  await p.waitForTimeout(11000); await p.screenshot({ path: `${out}/${n}2.jpg`, type: 'jpeg' })
  console.log(back ? 'given back' : 'never back', 'page loads', loads, 'at', p.url().replace(base, ''), 'canvas shown', await p.evaluate(() => !!document.querySelector('.film canvas.on')))
}
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (...a) { return /webgl/.test(a[0]) && performance.now() < 6000 ? null : g.apply(this, a) } })
await p.goto(`${base}/9?clicks=0&dark`); await p.waitForTimeout(4000); await p.screenshot({ path: `${out}/c0.jpg`, type: 'jpeg' }); const before = await p.evaluate(() => !!document.querySelector('.film canvas.on'))
await p.waitForTimeout(9000); await p.screenshot({ path: `${out}/c1.jpg`, type: 'jpeg' }); console.log('late start: shown at 4 s', before, 'at 13 s', await p.evaluate(() => !!document.querySelector('.film canvas.on')))
await b.close()
