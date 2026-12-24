<script setup lang="ts">
// Slide 4: every paper of 2026 is one tile, stacked by quarter of publication. kind: p published, a accepted, r under review; co = led by collaborators.
const cols = [
  { q: '1–3 月', t: [['PRC 113, 024614', 'boundary matching']] },
  { q: '4–6 月', t: [['PRC 113, 044610', 'fast CDCC emulator'], ['PRC 113, 054601', 'coherent absorption'], ['PLB 877, 140479', 'fusion vs. flux loss'], ['PRC 113, 064618', 'neural-network solver'], ['PRC 113, 064621', '⁶Li alpha production', 'co']] },
  { q: '7–9 月', t: [['PRC 114, 014620', 'neural optical model'], ['PRC 114, 014623', 'Green’s function'], ['PRC 114, 014632', 'breakup sum rules'], ['PLB 880, 140716', 'continuum couplings'], ['PRC 114, 024605', 'channel importance'], ['PRC 114, 034606', 'Trojan-horse method'], ['CPC 329, 110379', 'GPU R-matrix solver']] },
  { q: '10–12 月', t: [['PRC 114, 044618', 'three-body projectiles'], ['PRC 114, 044620', 'nonlocality in transfer', 'hl'], ['PRC 114, 054614', 'Bayesian calibration'], ['PRC, accepted', 'potential information', 'a'], ['PRC, accepted', '⁷Li on tin', 'a co']] },
  { q: '在审', t: [['arXiv:2602.12690', 'spectroscopic quenching', 'r'], ['arXiv:2605.23541', 'Coulomb bridge', 'r'], ['arXiv:2610.16472', 'n-p kinetic energy', 'r'], ['arXiv:2612.12783', 'surrogate reactions', 'r']] },
]
let n = 0
const wall = cols.map(c => ({ q: c.q, t: c.t.map(([ref, key, k = 'p']) => ({ ref, key, k, i: n++ })) }))
</script>

<template>
  <div class="wall">
    <div v-for="c in wall" :key="c.q" class="col" :class="{ rev: c.q === '在审' }">
      <div v-for="p in c.t" :key="p.i" class="tile" :class="p.k" :style="{ animationDelay: p.i * 45 + 'ms' }"><b>{{ p.key }}<i v-if="p.k.includes('co')">*</i></b><span>{{ p.ref }}</span></div>
      <div class="q">{{ c.q }}</div>
    </div>
    <div class="count"><div><strong>16</strong><em>篇已发表</em></div><div><strong>2</strong><em>篇已接收</em></div><div><strong>4</strong><em>篇在审</em></div></div>
  </div>
</template>

<style scoped>
.wall { position: absolute; left: 44px; right: 44px; bottom: 34px; height: 398px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 9px; }
.col { display: flex; flex-direction: column-reverse; gap: 5px; }
.col.rev { margin-left: 5px; } .rev .tile { padding-left: 8px; padding-right: 4px; } .rev .tile b { font-size: 13.5px; letter-spacing: -.03em; }
.q { order: -1; font: 600 15px/22px var(--f-ui); color: var(--olive); text-align: center; border-top: 2px solid #1B365D; padding-top: 5px; margin-top: 3px; }
.rev .q { border-top-color: #b9c6d8; }
.tile { height: 46px; border-radius: 6px; padding: 5px 10px 0; background: #1B365D; color: #fff; animation: rise .5s cubic-bezier(.2,.7,.2,1) backwards; }
.tile b { display: block; font: 600 14.5px/19px var(--f-ui); letter-spacing: -.01em; color: #fff !important; white-space: nowrap; }
.tile i { font-style: normal; margin-left: 3px; color: #f0b9a8; }
.tile span { display: block; font: 400 12.5px/16px var(--f-ui); color: #c4d1e2; }
.tile.a, .tile.a.co { background: #dfe7f1; } .tile.a b, .tile.r b { color: #1B365D !important; } .tile.a span, .tile.r span { color: #5b7393; } .tile.a i { color: #a83a32; }
.tile.r { background: #fcfbf7; box-shadow: inset 0 0 0 1.5px #b9c6d8; }
.tile.hl { background: #f3d58a; } .tile.hl b { color: #1B365D !important; } .tile.hl span { color: #4b5a6e; }
.count { position: absolute; left: 6px; top: 6px; display: flex; gap: 26px; align-items: flex-end; }
.count strong { display: block; font: 700 54px/60px var(--f-title); color: #1B365D; } .count > div:first-child strong { font-size: 84px; line-height: 70px; letter-spacing: -.03em; }
.count em { font: 600 16px/1.5 var(--f-body); color: #3d3d3a !important; white-space: nowrap; }
@keyframes rise { from { opacity: 0; transform: translateY(-26px); } }
:global(html.print .wall .tile) { animation: none; }
</style>
