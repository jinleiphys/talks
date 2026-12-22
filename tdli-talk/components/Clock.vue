<script setup lang="ts">
// Runs 0:00 to 3:43 in ten seconds; the steps appear along the way.
import { onBeforeUnmount, onMounted, ref } from 'vue'
const p = defineProps<{ steps: string[]; done?: boolean }>(), t = ref(0); let raf = 0
const still = new URLSearchParams(location.search).has('still')
onMounted(() => { if (p.done || still) { t.value = 1; return } const t0 = performance.now() + 700; const f = (n: number) => { t.value = Math.min(1, Math.max(0, (n - t0) / 10000)); if (t.value < 1) raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f) })
onBeforeUnmount(() => cancelAnimationFrame(raf))
const T = () => p.done ? 1 : t.value
const mm = () => { const s = Math.round(T() * 223); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
</script>
<template>
  <div class="clock"><b>{{ mm() }}<i>min</i></b>
    <ol><li v-for="(s, i) in steps" :key="i" :class="{ on: T() >= (i + .6) / (steps.length + .4) }" v-html="s" /></ol></div>
</template>
