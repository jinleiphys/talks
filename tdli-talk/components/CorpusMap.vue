<script setup lang="ts">
// Slide 6: the public map of the knowledge base, one dot per arXiv nuclear-theory paper; gold = this year's papers from slide 4. Built by tools/make_assets.py map.
import map from '../figures/corpus-map.json'
import src from '../figures/corpus-map.png'
const names: [string, string, number, number][] = [
  ['shell-model', '壳模型', -9, 3], ['few-body-systems', '少体系统', 0, -3], ['chiral-perturbation-theory', '手征微扰论', 0, -4], ['quark-gluon-plasma', '夸克胶子等离子体', 10, 7],
  ['quark-matter', '夸克物质', 0, 4], ['symmetry-energy', '对称能', 9, 4], ['quark-model', '夸克模型', 0, 0], ['generalized-parton-distributions', '部分子分布', 5, -6], ['fission', '裂变', 5, 0],
]
const at = (s: string) => (map.labels as Record<string, number[]>)[s]
</script>

<template>
  <div class="cmap">
    <img :src="src" alt="55,850 篇 arXiv 核理论论文的地图" />
    <b v-for="(p, i) in map.mine" :key="i" class="me" :style="{ left: p[0] + '%', top: p[1] + '%', animationDelay: .5 + i * .05 + 's' }" />
    <span v-for="n in names" :key="n[0]" :style="{ left: at(n[0])[0] + n[2] + '%', top: at(n[0])[1] + n[3] + '%' }">{{ n[1] }}</span>
  </div>
</template>

<style scoped>
.cmap { position: relative; }
.cmap img { display: block; width: 100%; }
.cmap span { position: absolute; transform: translate(-50%, -50%); font: 600 14.5px/1.2 var(--f-body); color: #1d1c1a; background: rgba(245,244,237,.80); border-radius: 5px; padding: 1px 6px; white-space: nowrap; }
.me { position: absolute; z-index: 2; width: 11px; height: 11px; margin: -5.5px; border-radius: 50%; background: #e9a81c; box-shadow: 0 0 0 1.8px #1d1c1a; animation: pop2 .4s cubic-bezier(.2,1.6,.4,1) backwards; }
@keyframes pop2 { from { transform: scale(0); } }
:global(html.print .cmap .me) { animation: none; }
</style>
