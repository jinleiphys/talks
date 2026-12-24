// Still pictures of the two embedded scenes for the PDF export: node tools/stills.mjs   (dev server on 3041)
import { createRequire } from 'node:module'
const { chromium } = createRequire(process.cwd() + '/')('playwright-chromium')
const b = await chromium.launch({ args: ['--no-proxy-server'] })
const shot = async (url, file, w, h) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); await p.goto('http://localhost:3041/' + url, { waitUntil: 'load' }); await p.waitForTimeout(1200); await p.screenshot({ path: 'public/' + file }); await p.close() }
const tail = f => f.match(/ls=[^`"]*/)[0]
import fs from 'node:fs'
const fde = tail(fs.readFileSync('components/FdeScene.vue', 'utf8')), desk = tail(fs.readFileSync('components/DeskScene.vue', 'utf8'))
await Promise.all([shot(`fde.html?embed=1&u=.95&${fde}`, 'fde_0.png', 600, 446), ...[0, 1, 2, 3, 4].map(k => shot(`desk.html?embed=1&mode=agent&k=${k}&${desk}`, `desk_agent_${k}.png`, 540, 418))])
await b.close()
