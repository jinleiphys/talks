<script setup lang="ts">
// Types its text once when the slide opens; `done` shows all of it at once.
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
const p = defineProps<{ text: string; done?: boolean; cps?: number }>(), n = ref(0)
let id = 0
onMounted(() => { if (p.done || new URLSearchParams(location.search).has('still')) { n.value = p.text.length; return } id = window.setInterval(() => { if (++n.value >= p.text.length) clearInterval(id) }, 1000 / (p.cps ?? 42)) })
watch(() => p.done, d => { if (d) { clearInterval(id); n.value = p.text.length } })
onBeforeUnmount(() => clearInterval(id))
</script>
<template><span class="typed">{{ text.slice(0, n) }}<i :class="{ off: done }" /><span class="ghost">{{ text.slice(n) }}</span></span></template>
