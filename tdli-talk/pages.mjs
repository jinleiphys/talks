// GitHub Pages only serves files that exist: one copy of index.html per slide, so that a reload in the middle of the talk works online
import fs from 'node:fs'
const n = fs.readFileSync('slides.md', 'utf8').match(/^Central message/gm).length          // every slide has exactly one note
fs.mkdirSync('dist/presenter', { recursive: true })
for (let i = 1; i <= n; i++) for (const d of ['', 'presenter/']) fs.copyFileSync('dist/index.html', `dist/${d}${i}.html`)
console.log(n, 'slide pages')
