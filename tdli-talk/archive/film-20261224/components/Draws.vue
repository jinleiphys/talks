<script setup lang="ts">
// One card per request: the first complete result of the agent, from the real runs in experiment/ (film/draws.json, made by cards.py), bundled with the page.
import { computed, onMounted, ref } from 'vue'
import data from '../film/draws.json'
type Run = { sr: number | null; ok: boolean; c: number[] }
const props = defineProps<{ arm: 'bare' | 'fusion'; open: boolean; judge: boolean }>()
const all = data as unknown as { bare: Run[]; fusion: Run[] }, up = ref(false)
onMounted(() => { setTimeout(() => { up.value = true }, 250) })
const runs = computed(() => all[props.arm]), cols = computed(() => Math.max(1, Math.ceil(runs.value.length / 2)))
const path = (c: number[]) => c.length ? 'M' + c.map((v, i) => `${(3 + 94 * i / (c.length - 1)).toFixed(1)} ${(4 + 92 * (0.55 - v) / 2.17).toFixed(1)}`).join('L') : ''
</script>
<template>
  <div class="cards" :class="{ up, open, judge, many: cols > 5 }" :style="{ '--w': Math.min(236, 1132 / cols - 14) + 'px' }">
    <div v-for="(r, i) in runs" :key="i" class="card" :class="{ ok: r.ok }" :style="{ '--i': i, '--x': i % cols - (cols - 1) / 2, '--y': Math.floor(i / cols) }">
      <div class="face back"><span>?</span></div>
      <div class="face front"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path :d="path(r.c)" /></svg><b>{{ r.sr == null ? 'none' : Math.round(r.sr) }}<i>mb</i></b></div>
    </div>
  </div>
</template>
