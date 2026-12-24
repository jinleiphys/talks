// Screenshots with GPU WebGL.   node shoot.mjs <base> <out> [1:0 2:1 ...]      (no list: every slide and click)
//                                node shoot.mjs <base> <out> live 2:1 6:1 ...   (one step forward from each, a frame every 0.7 s)
import { chromium } from 'playwright-chromium'
import fs from 'node:fs'
let [base, out, ...list] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true })
const CL = [0, 1, 1, 1, 3, 1, 1, 2, 1, 2, 2, 1, 1, 0, 0], live = list[0] === 'live'; if (live) list = list.slice(1)
const light = list[0] === 'light' ? '&light' : '&dark'; if (/^(light|dark)$/.test(list[0] ?? '')) list = list.slice(1)
const jobs = list.length ? list.map(s => s.split(':').map(Number)) : CL.flatMap((c, i) => Array.from({ length: c + 1 }, (_, k) => [i + 1, k]))
const b = await chromium.launch({ channel: 'chromium', args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=vulkan', '--enable-features=Vulkan', '--hide-scrollbars'] })
const N = Math.min(live ? 3 : 5, jobs.length), chunk = Math.ceil(jobs.length / N), name = (n, c) => `${String(n).padStart(2, '0')}-${c}`
await Promise.all(Array.from({ length: N }, async (_, w) => {
  const mine = jobs.slice(w * chunk, (w + 1) * chunk); if (!mine.length) return
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 300)))
  p.on('console', m => { if (m.type() === 'error' && !m.text().includes('FloatingVue')) console.log('console', m.text().slice(0, 400)) })
  const open = async (n, c, q) => { await p.goto(`${base}/${n}?clicks=${c}${q}`, { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.film canvas.on', { timeout: 30000 }); await p.waitForTimeout(2200) }
  const snap = f => p.screenshot({ path: `${out}/${f}.jpg`, type: 'jpeg', quality: 88 })
  if (live) { for (const [n, c] of mine) { await open(n, c, ''); await p.keyboard.press('ArrowRight'); const t0 = Date.now(); for (let k = 0; k < 8; k++) { await p.waitForTimeout(Math.max(0, t0 + 700 * k + 250 - Date.now())); await snap(`${name(n, c)}-${k}`) } } return }
  await open(...mine[0], '&still' + light)
  for (const [n, c] of mine) { await p.evaluate(([n, c]) => window.__slidev__.nav.go(n, c), [n, c]); await p.waitForTimeout(1300); await snap(name(n, c)) }
}))
await b.close()
