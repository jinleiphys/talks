<script setup lang="ts">
// Cover and last slide: the real scattering wave of a 30.3 MeV proton on 208Pb (KD02, checked against FRESCO), Re(psi e^{-iwt}),
// with 82 protons (red) and 126 neutrons (cream) drawn to the same scale. Built by tools/make_assets.py wave.
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import { INK, mountStage } from '../utils/three-kit'
const props = withDefaults(defineProps<{ cx?: number; cy?: number; scale?: number; panel?: number; dim?: number }>(), { cx: 806, cy: 232, scale: 9.6, panel: 627, dim: 1 })
const host = ref<HTMLDivElement>()
let stop: (() => void) | undefined, dead = false
const NX = 304, NZ = 160, DX = 0.390625
onMounted(async () => {
  const base = import.meta.env.BASE_URL
  const [buf, nuc] = await Promise.all([fetch(`${base}pb208-wave.bin`).then(r => r.arrayBuffer()), fetch(`${base}pb208.json`).then(r => r.json())])
  if (dead || !host.value) return
  const a = new Int8Array(buf), half = new Uint16Array(NX * NZ * 2)
  for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(a[i] / 127 * 2.5)
  const tex = new THREE.DataTexture(half, NX, NZ, THREE.RGFormat, THREE.HalfFloatType)
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true
  const D = 11, FOV = 32, U = 2 * D * Math.tan(FOV * Math.PI / 360) / 552            // world units per slide pixel at z = 0
  stop = mountStage(host.value, { fov: FOV, pos: [0, 0, D], env: 0.55, exposure: 1.05 }, ({ scene }) => {
    const wave = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { tex: { value: tex }, t: { value: 0 }, c: { value: new THREE.Vector2(props.cx, props.cy) }, s: { value: props.scale }, px: { value: props.panel }, dim: { value: props.dim } },
      vertexShader: 'varying vec2 p; void main(){ p = vec2(uv.x*980., (1.-uv.y)*552.); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform sampler2D tex; uniform float t,s,px,dim; uniform vec2 c; varying vec2 p;
        void main(){ vec2 q = (p-c)/s; vec2 f = texture2D(tex, vec2(q.x/${(NX * DX).toFixed(4)}+.5, (abs(q.y)/${DX}+.0)/${NZ}.)).rg;
          float v = f.x*cos(t)+f.y*sin(t), u = f.y*cos(t)-f.x*sin(t), amp = length(f)+1e-4, edge = smoothstep(59.,46.,abs(q.x));
          float sn = u/amp, line = v > 0. ? 1.-smoothstep(.6, 1.7, abs(sn)/max(fwidth(sn),1e-4)) : 0., crest = pow(clamp(v*.5+.5,0.,1.6), 2.4);
          float on = smoothstep(px-.7,px+.7,p.x);
          vec3 col = mix(vec3(.106,.212,.365), vec3(.80,.87,.95), on);
          float al = mix(.42*smoothstep(px-85.,px-10.,p.x)*line, dim*(.02+.20*crest+.55*line*clamp(amp,0.,1.3)), on)*edge;
          gl_FragColor = vec4(col, clamp(al,0.,.75)); }`,
    })
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(980 * U, 552 * U), wave); scene.add(plane)
    const g = new THREE.Group(); g.position.set((props.cx - 490) * U, (276 - props.cy) * U, 0); scene.add(g)
    const k = props.scale * U, geo = new THREE.SphereGeometry(0.93 * k, 28, 20)
    const mat = (color: number) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.2 })
    for (const [kind, color] of [[1, INK.red], [0, 0xefe9da]]) {
      const pts = nuc.filter((q: number[]) => q[3] === kind), m = new THREE.InstancedMesh(geo, mat(color), pts.length), M = new THREE.Matrix4()
      pts.forEach((q: number[], i: number) => m.setMatrixAt(i, M.makeTranslation(q[0] * k, q[1] * k, q[2] * k))); g.add(m)
    }
    const key = new THREE.DirectionalLight(0xfff0d8, 2.6); key.position.set(-4, 5, 6); scene.add(key)
    const rim = new THREE.DirectionalLight(0x9cc0ff, 3); rim.position.set(5, 1, -4); scene.add(rim)
    scene.add(new THREE.AmbientLight(0x2d4a74, 0.6))
    return (t) => { wave.uniforms.t.value = t * 2.1; g.rotation.y = t * 0.14; g.rotation.x = 0.2; return true }
  })
})
onUnmounted(() => { dead = true; stop?.() })
</script>

<template>
  <div ref="host" class="cover-wave" aria-label="30.3 MeV 质子打在铅 208 上的散射波（KD02 计算）" />
</template>

<style scoped>
.cover-wave { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
.cover-wave :deep(canvas) { width: 100% !important; height: 100% !important; }
</style>
