<script setup lang="ts">
// One WebGL stage under all slides. It never reloads: a slide only names a shot, and the camera travels there.
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { createFilm, type Label } from '../film/stage'

const props = defineProps<{ shot: string; subs: string[]; clicks: number; page: number; presenter?: boolean }>()
const canvas = ref<HTMLCanvasElement>(), labels = shallowRef<Label[]>([]), ready = ref(false), failed = ref('')
const sub = computed(() => props.subs[Math.min(props.clicks, props.subs.length - 1)] ?? '')
const still = new URLSearchParams(location.search).has('still')          // ?still: jump to the final state (screenshots)
if (still) document.documentElement.classList.add('still')
// the film plays in daylight, because the projector of the room may not show dark pictures; key L switches to night, in every open window; ?light or ?dark sets it
const query = new URLSearchParams(location.search), paint = (on: boolean) => document.documentElement.classList.toggle('light', on)
if (query.has('light') || query.has('dark')) localStorage.setItem('film-daylight', query.has('light') ? '1' : '0')
paint(localStorage.getItem('film-daylight') !== '0')
const onKey = (e: KeyboardEvent) => { if (e.key.toLowerCase() !== 'l' || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName)) return; const on = !document.documentElement.classList.contains('light'); localStorage.setItem('film-daylight', on ? '1' : '0'); paint(on) }
const onStore = (e: StorageEvent) => { if (e.key === 'film-daylight') paint(e.newValue === '1') }
onMounted(() => { window.addEventListener('keydown', onKey); window.addEventListener('storage', onStore) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); window.removeEventListener('storage', onStore) })
let film: Awaited<ReturnType<typeof createFilm>> | undefined, raf = 0, dead = false, lost = false, rescue = 0

onMounted(async () => {
  // no graphics at the start (a browser refuses it for a while after a driver crash): the words are there, and it tries again every 4 s
  for (let k = 0; !film && !dead; k++) {
    try { film = await createFilm(canvas.value!, import.meta.env.BASE_URL, l => { labels.value = l }); failed.value = '' }
    catch (e) { if (k === 0) console.error(e); if (k > 4) failed.value = String(e); await new Promise(r => setTimeout(r, 4000)) }
  }
  if (!film) return
  if (dead) { film.dispose(); return }
  // if the graphics driver drops the picture, the words stay readable on plain ground; it comes back by itself, else the page reloads in place
  canvas.value!.addEventListener('webglcontextlost', e => {
    e.preventDefault(); lost = true; ready.value = false; canvas.value!.style.visibility = 'hidden'; console.warn('picture lost, recovering')
    rescue = window.setTimeout(() => { const k = 'film-reload', t = Number(sessionStorage.getItem(k) ?? 0); if (lost && Date.now() - t > 20000) { sessionStorage.setItem(k, String(Date.now())); location.reload() } }, 2500)
  })
  canvas.value!.addEventListener('webglcontextrestored', () => { lost = false; clearTimeout(rescue) })
  let q = props.presenter ? .5 : 1, last = performance.now(), acc = 0, n = 0, t0 = last, slow = 0, good = 0, tries = 0
  const levels = [1, .85, .72, .6]
  const fit = () => { const r = canvas.value!.getBoundingClientRect(); const k = Math.min(devicePixelRatio, 2940 / r.width, 2) ; film!.setQuality(q); film!.resize(r.width * k, r.height * k) }
  film.go(props.shot, props.clicks, true); fit()
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop); if (document.hidden || lost) { last = now; return }
    const dt = (now - last) / 1000; if (props.presenter && dt < .03) return
    last = now; fit(); film!.render(still ? 40 : (now - t0) / 1000 + 12, dt); if (!ready.value) { ready.value = true; canvas.value!.style.visibility = '' }
    if (still || props.presenter) return
    acc += dt; n++                                                       // drop resolution before dropping frames, and take it back when there is room
    if (acc > 2) {
      const fps = n / acc, i = Math.max(0, levels.indexOf(q)); (window as any).__fps = fps; (window as any).__q = q; acc = 0; n = 0
      slow = fps < 40 ? slow + 1 : 0; good = fps > 55 ? good + 1 : 0
      if (slow > 1 && i < levels.length - 1) { q = levels[i + 1]; slow = 0 } else if (good > 3 && i > 0 && tries < 4) { q = levels[i - 1]; good = 0; tries++ }
    }
  }
  raf = requestAnimationFrame(loop); (window as any).__film = film
})
watch(() => [props.shot, props.clicks] as const, ([s, c]) => film?.go(s, c, still))
onBeforeUnmount(() => { dead = true; cancelAnimationFrame(raf); film?.dispose() })
</script>

<template>
  <div class="film">
    <canvas ref="canvas" :class="{ on: ready }" />
    <div class="film-labels">
      <div v-for="l in labels" :key="l.id" :class="['fl', l.cls]" :style="{ left: l.x + 'px', top: l.y + 'px', opacity: l.o }" v-html="l.html" />
    </div>
    <div class="bar top" /><div class="bar bottom">
      <Transition name="sub" mode="out-in"><div v-if="sub" :key="page + '.' + sub" class="sub" v-html="sub" /></Transition>
      <span v-if="page > 1" class="pg">{{ page }}</span>
    </div>
    <div v-if="failed" class="film-fail">画面没有启动，请打开 PDF。</div>
  </div>
</template>
