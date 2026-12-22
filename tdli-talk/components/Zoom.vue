<script setup lang="ts">
// The size on screen, from a galaxy to a nucleus. It runs together with the flight in film/stage.ts (1.5 s to the star, then on).
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
const p = defineProps<{ go: boolean }>(), e = ref(21); let raf = 0
const still = () => new URLSearchParams(location.search).has('still')
const run = () => { const t0 = performance.now(); const f = (now: number) => { const t = (now - t0) / 1000; e.value = t < 1.5 ? 21 - 12 * (t / 1.5) ** 1.6 : Math.max(-14, 9 - 23 * (1 - (1 - Math.min(1, (t - 1.5) / 1.0)) ** 2)); if (e.value > -14) raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f) }
onMounted(() => { if (p.go) e.value = -14 })
watch(() => p.go, g => { cancelAnimationFrame(raf); if (!g) e.value = 21; else if (still()) e.value = -14; else run() })
onBeforeUnmount(() => cancelAnimationFrame(raf))
const n = computed(() => Math.round(e.value)), what = computed(() => n.value > 19 ? 'a galaxy' : n.value > 7 && n.value < 12 ? 'a star' : n.value === -10 ? 'an atom' : n.value < -13 ? 'a lead nucleus' : '')
</script>
<template><div class="zoom"><b>10<sup>{{ n < 0 ? '−' + -n : n }}</sup> m</b><span>{{ what }}&nbsp;</span></div></template>
