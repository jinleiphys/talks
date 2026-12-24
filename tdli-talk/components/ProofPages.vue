<script setup lang="ts">
// Slide 5: the 8 pages of the proof, a red dot at each of the 11 corrections (positions read from the PDF, in % of the page).
const imgs = import.meta.glob('../figures/proof/page*.png', { eager: true, import: 'default' }) as Record<string, string>
const src = (i: number) => imgs[`../figures/proof/page${i}.png`]
const W = 595, H = 842, pc = (x: number, y: number) => ({ left: `${(x / W - .06) / .9 * 100}%`, top: `${(y / H - .03) / .94 * 100}%` })
const dots: Record<number, number[][]> = { 3: [[77, 554]], 5: [[94, 603], [121, 752], [476, 278], [401, 462]], 6: [[176, 303], [156, 374], [152, 417], [366, 360]], 7: [[179, 180], [98, 190]] }
</script>

<template>
  <div class="pages">
    <div v-for="i in 8" :key="i" class="pg"><img :src="src(i)" alt="" /><b v-for="(d, k) in dots[i] ?? []" :key="k" :style="{ ...pc(d[0], d[1]), animationDelay: 1.6 + i * .12 + 's' }" /></div>
  </div>
</template>

<style scoped>
.pages { display: flex; gap: 9px; }
.pg { position: relative; width: 66px; background: #fff; box-shadow: 0 0 0 1px #dedbcf, 0 3px 8px rgba(60,50,30,.10); }
.pg img { display: block; width: 100%; opacity: .62; }
.pg b { position: absolute; width: 9px; height: 9px; margin: -4.5px; border-radius: 50%; background: #b53333; box-shadow: 0 0 0 1px #fff; animation: pop .4s cubic-bezier(.2,1.6,.4,1) backwards; }
@keyframes pop { from { transform: scale(0); } }
:global(html.print .pages .pg b) { animation: none; }
</style>
