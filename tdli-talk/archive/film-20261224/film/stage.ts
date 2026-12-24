import * as THREE from 'three'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import * as G from './shaders'
import { BASE, RATE, stateFor, type Key, type State } from './shots'

export type Label = { id: string; html: string; cls: string; x: number; y: number; o: number }
type Curves = { L: number; nx: number; nz: number; RV: number; RVslip: number; th: number[]; curves: number[][]; data: number[][]; sigR: number[] }
type Sky = { n: number; y0: number; y1: number; ext: number; star: number; neighbours: number[]; labels: { t: string; x: number; y: number; n: number }[] }

const rad = Math.PI / 180
export async function createFilm(canvas: HTMLCanvasElement, base: string, onLabels: (l: Label[]) => void) {
  const url = (f: string) => `${base}film/${f}`
  const [curves, sky, nuc, waveBuf, skyBuf] = await Promise.all([
    fetch(url('curves.json')).then(r => r.json()) as Promise<Curves>, fetch(url('sky.json')).then(r => r.json()) as Promise<Sky>,
    fetch(url('nucleus.json')).then(r => r.json()) as Promise<number[][]>,
    fetch(url('wave.bin')).then(r => r.arrayBuffer()), fetch(url('sky.bin')).then(r => r.arrayBuffer())])
  await document.fonts.load('700 150px "JetBrains Mono"')

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true })
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.autoClear = false
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 2.388, .5, 2600)
  const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

  // ---- wave function texture: 3 radius scales, Re and Im
  const src = new Int16Array(waveBuf), half = new Uint16Array(src.length)
  for (let i = 0; i < src.length; i++) half[i] = THREE.DataUtils.toHalfFloat(src[i] / 32767 * 4)
  const psi = new THREE.DataArrayTexture(half, curves.nx, curves.nz, 3)
  psi.format = THREE.RGFormat; psi.type = THREE.HalfFloatType; psi.internalFormat = 'RG16F'
  psi.minFilter = psi.magFilter = THREE.LinearFilter; psi.needsUpdate = true

  // ---- the two digits
  const ink = document.createElement('canvas'); ink.width = 256; ink.height = 192
  { const c = ink.getContext('2d')!; c.fillStyle = '#000'; c.fillRect(0, 0, 256, 192); c.fillStyle = '#fff'; c.font = '700 196px "JetBrains Mono"'; c.textAlign = 'center'; c.textBaseline = 'middle'
    for (const [k, t] of ['0', '1'].entries()) { c.save(); c.beginPath(); c.rect(128 * k, 0, 128, 192); c.clip(); c.fillText(t, 64 + 128 * k, 104); c.restore() } }
  const atlas = new THREE.CanvasTexture(ink); atlas.generateMipmaps = true; atlas.minFilter = THREE.LinearMipmapLinearFilter; atlas.anisotropy = 8

  const u = {
    uAtlas: { value: atlas }, uMesh: { value: 0 }, uSolve: { value: 110 }, uStretch: { value: 1 }, uFwd: { value: new THREE.Vector2(0, -1) },
    uGal: { value: 0 }, uGC: { value: V3() }, uGA: { value: V3() }, uGB: { value: V3() },
    uPsi: { value: psi }, uL: { value: curves.L }, uS: { value: 0 }, uAmp: { value: 1 }, uFront: { value: 80 }, uTime: { value: 0 },
    uGlow: { value: V3(0, 0, -1) }, uKey: { value: V3(0, 1, 0) }, uRim: { value: V3(1, 0, 0) }, uGlowI: { value: 1 }, uKeyI: { value: 1 },
    uNuc: { value: 1 }, uShell: { value: 0 }, uRV: { value: curves.RV }, uRed: { value: 0 }, uFog: { value: 900 }, uSea: { value: 1 },
    uUnroll: { value: 0 }, uRes: { value: new THREE.Vector2(1920, 804) }, uStars: { value: 1 }, uPx: { value: 1 }, uFocus: { value: 400 }, uHi: { value: 0 },
    uData: { value: 0 }, uDay: { value: 0 }, uPaper: { value: 0 },
  }
  const mat = (v: string, f: string, extra: Record<string, any> = {}, opt: THREE.ShaderMaterialParameters = {}) =>
    new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...u, ...extra }, ...opt })
  const ADD: THREE.ShaderMaterialParameters = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }
  const add = (o: THREE.Object3D, order = 0) => { o.frustumCulled = false; o.renderOrder = order; scene.add(o); return o }

  // ---- sky dome, sea, nucleus, potential shell
  add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), mat(G.skyVert, G.skyFrag, {}, { side: THREE.BackSide, depthWrite: false, depthTest: false })), -10)
  const seaMat = mat(G.seaVert, G.seaFrag)
  const inner = new THREE.PlaneGeometry(2 * curves.L, 2 * curves.L, 560, 560); inner.rotateX(-Math.PI / 2)
  add(new THREE.Mesh(inner, seaMat), 0)
  const outer = new THREE.RingGeometry(curves.L, 1800, 96, 1, Math.PI / 4)      // from the square patch out to a round horizon
  { const p = outer.attributes.position as THREE.BufferAttribute;  for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)), a = Math.atan2(p.getY(i), p.getX(i)); const R = r < curves.L * 1.2 ? curves.L / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) : 2300; p.setXY(i, R * Math.cos(a), R * Math.sin(a)) } }
  outer.rotateX(-Math.PI / 2); add(new THREE.Mesh(outer, seaMat), 0)

  const ball = new THREE.IcosahedronGeometry(1, 6)
  const nucleus = new THREE.InstancedMesh(ball, mat(G.nucVert, G.nucFrag), nuc.length)
  const kind = new Float32Array(nuc.length), ph = new Float32Array(nuc.length), m4 = new THREE.Matrix4()
  nuc.forEach((q, i) => { nucleus.setMatrixAt(i, m4.makeTranslation(q[0], q[1], q[2])); kind[i] = q[3]; ph[i] = (i * 2.399) % 6.283 })
  nucleus.geometry.setAttribute('aKind', new THREE.InstancedBufferAttribute(kind, 1)); nucleus.geometry.setAttribute('aPh', new THREE.InstancedBufferAttribute(ph, 1))
  add(nucleus, 1)
  const shell = add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), mat(G.shellVert, G.shellFrag, {}, { ...ADD, side: THREE.DoubleSide })), 5)
  const trueI = { uRV: { value: curves.RV }, uRed: { value: 0 }, uShell: { value: 0 } }                      // the right radius stays visible inside the red one
  const trueShell = add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), mat(G.shellVert, G.shellFrag, trueI, { ...ADD, side: THREE.DoubleSide })), 5)

  // ---- detector ring / graph
  const lg = (v: number) => Math.log10(v)
  function pose(th: number, v: number, un: number) {
    const R = 34, a = (th - 90) * rad * R, k = (1 - un) / R
    const x = k < 1e-4 ? -a : -Math.sin(k * a) / k, z = k < 1e-4 ? R : R - (1 - Math.cos(k * a)) / k
    return V3(x, 2 + 4.5 * un + (v + 2) * (7 + 9 * un), z)
  }
  function ribbon(pts: [number, number][]) {
    const n = pts.length - 1, A: number[] = [], B: number[] = [], S: number[] = [], E: number[] = [], I: number[] = []
    for (let i = 0; i < n; i++) for (const [s, e] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { A.push(...pts[i]); B.push(...pts[i + 1]); S.push(s); E.push(e) }
    for (let i = 0; i < n; i++) { const k = 4 * i; I.push(k, k + 1, k + 2, k + 2, k + 1, k + 3) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(4 * n * 3), 3))
    g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 2)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 2))
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(S, 1)); g.setAttribute('aEnd', new THREE.Float32BufferAttribute(E, 1)); g.setIndex(I); return g
  }
  const curve = (vals: number[], w: number, dash: number, tint: THREE.Vector3, night: THREE.Vector3) => {
    const extra = { uDraw: { value: 0 }, uI: { value: 1 }, uW: { value: w }, uRed: { value: 0 }, uDash: { value: dash }, uTint: { value: tint }, uNight: { value: night } }
    const m = mat(G.curveVert, G.curveFrag, extra, { ...ADD, side: THREE.DoubleSide, depthTest: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor })
    add(new THREE.Mesh(ribbon(curves.th.map((t, i) => [t, lg(vals[i])])), m), 8); return extra
  }
  const cB = curve(curves.curves[0], 5.2, 0, V3(.004, .105, .40), V3(.42, .82, 1.35)), cA = curve(curves.curves[2], 5.2, .34, V3(.56, .23, .0), V3(1.2, 1.1, .95))   // B: KD02 radii, A: radii 17% too large

  function segments(list: [THREE.Vector3, THREE.Vector3][], w: number, col: number[], depthTest: boolean) {
    const A: number[] = [], B: number[] = [], S: number[] = [], E: number[] = [], P: number[] = [], I: number[] = []
    list.forEach(([a, b], i) => { for (const [s, e] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { A.push(a.x, a.y, a.z); B.push(b.x, b.y, b.z); S.push(s); E.push(e); P.push(i / Math.max(1, list.length - 1)) } const k = 4 * i; I.push(k, k + 1, k + 2, k + 2, k + 1, k + 3) })
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(A.length), 3))
    g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 3))
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(S, 1)); g.setAttribute('aEnd', new THREE.Float32BufferAttribute(E, 1)); g.setAttribute('aPh', new THREE.Float32BufferAttribute(P, 1)); g.setIndex(I)
    const extra = { uW: { value: w }, uGrow: { value: 1 }, uI: { value: 1 }, uCol: { value: V3(...(col as [number, number, number])) } }
    const mesh = add(new THREE.Mesh(g, mat(G.segVert, G.segFrag, extra, { ...ADD, side: THREE.DoubleSide, depthTest })), 7); return { extra, mesh }
  }
  const grid = segments([0, -1, -2].map(v => [pose(0, v, 1), pose(180, v, 1)] as [THREE.Vector3, THREE.Vector3]), 1.3, [1, 1, 1], false)
  let posts: typeof grid
  const at = (th: number) => { const i = Math.min(curves.th.length - 2, Math.max(0, Math.floor((th - curves.th[0]) / .5))); const t = (th - curves.th[i]) / .5; return lg(curves.curves[0][i] * (1 - t) + curves.curves[0][i + 1] * t) }
  { const l: [THREE.Vector3, THREE.Vector3][] = []; for (let t = 0; t < 180; t += 5) { l.push([pose(t, -2, 0), pose(t + 5, -2, 0)]); if (t % 10 === 0) l.push([pose(t, -2, 0), pose(t, at(t), 0)]) } l.push([pose(180, -2, 0), pose(180, at(180), 0)]); posts = segments(l, 1, [1, 1, 1], false) }
  const gap = segments(curves.data.filter(d => d[0] > 60).map(d => [pose(d[0], lg(d[1]), 1), pose(d[0], at(d[0]), 1)] as [THREE.Vector3, THREE.Vector3]), 5, [1.25, .06, .02], false)

  const quad = new THREE.InstancedBufferGeometry(); quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3])
  quad.instanceCount = curves.data.length
  quad.setAttribute('aD', new THREE.InstancedBufferAttribute(new Float32Array(curves.data.flatMap(d => [d[0], lg(d[1])])), 2))
  quad.setAttribute('aPh', new THREE.InstancedBufferAttribute(new Float32Array(curves.data.map((_, i) => i / curves.data.length)), 1))
  const dataI = { uI: { value: 1 } }; const dataMesh = add(new THREE.Mesh(quad, mat(G.dataVert, G.dataFrag, dataI, { transparent: true, depthWrite: false, depthTest: false })), 9)

  // ---- sky: one star per paper. Direction = citation map, distance = age (older papers are farther away, as with real stars)
  const sb = new Uint16Array(skyBuf), pos = new Float32Array(sky.n * 3), aS = new Float32Array(sky.n * 2)
  const cen = V3(.5, .62, -.6).normalize(), eU = V3(.6, 0, .5).normalize(), eV = V3().crossVectors(eU, cen).normalize()
  const skyPos = (x: number, y: number, yr: number) => {
    x *= 1.5; const r = Math.hypot(x, y), pa = r * 40 * rad, a = Math.atan2(y, x), D = 230 + (sky.y1 - yr) / (sky.y1 - sky.y0) * 420
    const d = cen.clone().multiplyScalar(Math.cos(pa)).addScaledVector(eU, Math.sin(pa) * Math.cos(a)).addScaledVector(eV, Math.sin(pa) * Math.sin(a))
    return d.multiplyScalar(D)
  }
  const star = (i: number) => { const f = (k: number) => sb[4 * i + k] / 65535; return skyPos(f(0) * 2 * sky.ext - sky.ext, f(1) * 2 * sky.ext - sky.ext, sky.y0 + f(2) * (sky.y1 - sky.y0)) }
  for (let i = 0; i < sky.n; i++) { const p = star(i); pos.set([p.x, p.y, p.z], 3 * i); aS.set([((i * .61803) % 1), sb[4 * i + 3] / 65535], 2 * i) }
  // the same stars as a spiral galaxy, seen from the first shot: radius, angle, height
  const aG = new Float32Array(sky.n * 4), rn = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }
  const gs = (i: number, k: number) => Math.sqrt(-2 * Math.log(rn(i, k) + 1e-6)) * Math.cos(6.2832 * rn(i, k + 1))
  for (let i = 0; i < sky.n; i++) {
    const t = rn(i, 1); let r: number, a: number, z: number
    if (t < .17) { r = Math.abs(gs(i, 2)) * .085; a = 6.2832 * rn(i, 4); z = gs(i, 5) * .045 }
    else { r = .05 + .30 * -Math.log(1 - .96 * rn(i, 7)); a = t < .36 ? 6.2832 * rn(i, 4) : 3.2 * Math.log(r / .05) + 3.14159 * (i % 2) + gs(i, 8) * (.20 + .10 / (r + .2)); z = gs(i, 5) * .010 }
    aG.set([r, a, z, 0], 4 * i) }
  { const a = -34 * rad, f = V3(-Math.sin(a), 0, -Math.cos(a)), r = V3(Math.cos(a), 0, -Math.sin(a)), up = V3(0, 1, 0), ro = 20 * rad, ti = 60 * rad
    u.uGC.value.copy(f).multiplyScalar(430).addScaledVector(r, 118).addScaledVector(up, 96)
    u.uGA.value.copy(r).multiplyScalar(Math.cos(ro)).addScaledVector(up, Math.sin(ro)); const v = up.clone().multiplyScalar(Math.cos(ro)).addScaledVector(r, -Math.sin(ro))
    u.uGB.value.copy(v).multiplyScalar(Math.cos(ti)).addScaledVector(f, Math.sin(ti)) }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('aS', new THREE.BufferAttribute(aS, 2)); sg.setAttribute('aG', new THREE.BufferAttribute(aG, 4))
  add(new THREE.Points(sg, mat(G.starVert, G.starFrag, {}, ADD)), -5)
  const hero = star(sky.star), links = segments(sky.neighbours.map(j => [hero, star(j)] as [THREE.Vector3, THREE.Vector3]), 1.5, [1, 1, 1], false)
  const hg = new THREE.BufferGeometry(); const hp = [hero, ...sky.neighbours.map(star)]
  hg.setAttribute('position', new THREE.Float32BufferAttribute(hp.flatMap(p => [p.x, p.y, p.z]), 3)); hg.setAttribute('aS', new THREE.Float32BufferAttribute(hp.flatMap((_, i) => [i / 40, i ? .5 : 1]), 2))
  const heroI = { uStars: { value: 0 } }; add(new THREE.Points(hg, mat(G.starVert, G.starFrag, { ...heroI, uGal: { value: 0 } }, { ...ADD, depthTest: false })), 6)

  // ---- post: MSAA half-float target, bloom, grade and grain
  const rt = new THREE.WebGLRenderTarget(1920, 804, { type: THREE.HalfFloatType, samples: 4 })
  const bloom = new UnrealBloomPass(new THREE.Vector2(960, 402), .42, .75, .82)
  const post = new THREE.ShaderMaterial({ glslVersion: null, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: G.postFrag, depthTest: false, depthWrite: false,
    uniforms: { tA: { value: rt.texture }, uT: { value: 0 }, uExpo: { value: 1 }, uGrain: { value: .016 }, uScrim: { value: 0 }, uFlash: { value: 0 }, uDay: u.uDay, uRes: { value: new THREE.Vector2(1920, 804) } } })
  const postScene = new THREE.Scene(); { const t = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); t.frustumCulled = false; postScene.add(t) }
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

  // the additive layers of the night version become ordinary paint in daylight
  const paints: { m: THREE.Material; b: THREE.Blending }[] = []
  scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m && (m.blending === THREE.AdditiveBlending || m.blending === THREE.CustomBlending)) paints.push({ m, b: m.blending }) })
  let day = -1

  // ---- state
  let goal: State = { ...BASE }, cur: State = { ...BASE }; const vel: Partial<Record<Key, number>> = {}
  let after: State | null = null, dive = 9, at0 = ''                                                  // dive = seconds since the cut inside the star
  let first = true, W = 0, H = 0, quality = 1
  const CAM = new Set<Key>(['shift', 'side', 'az', 'el', 'dist', 'tx', 'ty', 'tz', 'fov'])
  function go(shot: string, click: number, snap = false) {
    goal = { ...stateFor(shot, click) }
    if (shot === 'sky' && click >= 2) { goal.tx = hero.x; goal.ty = hero.y + (click > 2 ? 26 : 0); goal.tz = hero.z }
    let d = goal.az - cur.az; d -= 360 * Math.round(d / 360); goal.az = cur.az + d              // shortest way round
    // from the galaxy to the nucleus: rush into the core, pass through a star, come out in front of the nucleus
    after = null; if (shot === 'why' && click === 1 && !snap && !first && at0 === 'why.0') { after = goal; dive = -1.5; goal = { ...stateFor('why', 0), dist: 9, stars: 2.4, tau: 2.1 } }
    at0 = `${shot}.${click}`
    if (snap || first) { dive = 9; cur = { ...goal }; for (const k in vel) delete vel[k as Key]; first = false }
  }
  function step(dt: number) {
    dive += dt
    if (after && dive >= 0) { goal = after; after = null; cur = { ...goal, dist: goal.dist * .42, el: goal.el + 16 }; for (const k in vel) delete vel[k as Key] }
    for (const k in goal) {
      const key = k as Key; if (key === 'tau') continue
      const r = RATE[key], g = goal[key]
      if (r) { const d = g - cur[key]; if (key === 'gap' && d > 0 && cur.data < .97) continue; const back = d < 0 ? 4 : 1; cur[key] += Math.sign(d) * Math.min(Math.abs(d), r * back * dt); continue }
      const tau = CAM.has(key) ? goal.tau * .62 : key === 's' ? 1.1 : key === 'key' ? 5 : key === 'unroll' ? .75 : .5     // critically damped spring
      const w = 2 / tau, x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x)
      const c = cur[key] - g, v = vel[key] ?? 0, t = (v + w * c) * dt
      vel[key] = (v - w * t) * e; cur[key] = g + (c + t) * e
      if (key === 's' && Math.abs(cur.s - g) < .012) { cur.s = g; vel.s = 0 }                    // so that the radius on screen settles on its value
    }
  }
  const labels: { id: string; html: string; cls: string; p: () => THREE.Vector3; o: () => number }[] = []
  const L = (id: string, html: string, cls: string, p: () => THREE.Vector3, o: () => number) => labels.push({ id, html, cls, p, o })
  const near1 = (x: number) => Math.min(1, Math.max(0, (x - .85) / .15))
  for (const [v, t] of [[0, '1'], [-1, '0.1'], [-2, '0.01']] as [number, string][]) L('y' + t, t, 'tick r', () => pose(0, v, 1).add(V3(1.2, 0, 0)), () => cur.grid * near1(cur.unroll))
  for (const t of [0, 30, 60, 90, 120, 150, 180]) L('x' + t, t + '°', 'tick c', () => pose(t, -2, 1).add(V3(0, -2.1, 0)), () => cur.grid * near1(cur.unroll))
  L('yt', '弹性散射截面 ÷ 卢瑟福截面', 'axis l', () => pose(0, .24, 1), () => cur.grid * near1(cur.unroll))
  L('leg', '<i></i>1974 年的实验', 'axis l leg', () => pose(5, -1.42, 1), () => near1(cur.data) * cur.ring)
  L('xt', '散射角', 'axis c', () => pose(90, -2, 1).add(V3(0, -4.7, 0)), () => cur.grid * near1(cur.unroll))
  L('A', 'A', 'big ca', () => pose(31, lg(.66) + .15, 1), () => cur.ring * near1(cur.a) * near1(cur.unroll))
  L('B', 'B', 'big cb', () => pose(45, lg(.45) + .15, 1), () => cur.ring * near1(cur.b) * near1(cur.unroll))
  L('A2', 'A', 'big ca', () => pose(184, lg(curves.curves[2].at(-1)!), 1), () => cur.ring * near1(cur.a) * near1(cur.unroll))
  L('B2', 'B', 'big cb', () => pose(184, lg(curves.curves[0].at(-1)!), 1), () => cur.ring * near1(cur.b) * near1(cur.unroll))
  L('d0', '0°', 'end', () => pose(0, 0, 0).add(V3(3.5, 0, 0)), () => cur.ring * (1 - cur.unroll * 4))
  L('d180', '180°', 'end', () => pose(180, -1.6, 0).add(V3(-4, 0, 0)), () => cur.ring * (1 - cur.unroll * 4))
  L('beam', '←&ensp;束流', 'end', () => V3(-22, 3.5, 0), () => cur.ring * (1 - cur.unroll * 4))
  L('R0', '正确：7.32 fm', 'radius left', () => { const a = (cur.az - 90) * rad, r = u.uRV.value; return V3(Math.sin(a) * r, 1.2, Math.cos(a) * r) }, () => cur.rl * cur.shell * cur.red * Math.max(0, 1 - Math.abs(cur.side) / 3))
  L('R', '', 'radius', () => { const a = (cur.az + 90) * rad, r = u.uRV.value, up = Math.min(1, Math.max(0, cur.side / 8)), h = r * (1 - up); return V3(Math.sin(a) * h, 1.2 + (r + .6) * up, Math.cos(a) * h) }, () => cur.rl * cur.shell)
  for (const t of ['quark gluon plasma', 'shell model', 'fission', 'quark matter', 'nuclear forces', 'parton distribution functions', 'neutron skin thickness']) {
    const l = sky.labels.find(q => q.t === t); if (l) L('s' + t, ({ 'quark gluon plasma': '夸克胶子等离子体', 'shell model': '壳模型', 'fission': '裂变', 'quark matter': '夸克物质', 'nuclear forces': '核力', 'parton distribution functions': '部分子分布函数', 'neutron skin thickness': '中子皮' } as Record<string, string>)[t], 'name', () => skyPos(l.x, l.y, 2012), () => cur.names)
  }
  L('hero', '<s><b>96</b>, 064607</s><br>Lei 和 Moro，<i>Phys. Rev. C</i> <b>95</b>, 044605 (2017)<small>库里有 25 篇引用它，它引用了 6 篇</small>', 'hero', () => hero, () => near1(cur.links * 2) * Math.min(1, Math.max(0, (-cur.side - 22) / 6)) * Math.min(1, Math.max(0, (cur.expo - .75) * 5)))

  const proj = V3(), look = V3()
  function render(time: number, dt: number) {
    if (dt > 0) step(Math.min(dt, .05))
    const sway = 1 - .94 * Math.min(1, cur.shift * 2.5)
    const az = cur.az * rad + .018 * sway * Math.sin(time * .11), el = cur.el * rad + .006 * sway * Math.sin(time * .17)       // slow drift, never a dead frame
    camera.position.set(cur.tx + cur.dist * Math.cos(el) * Math.sin(az), cur.ty + cur.dist * Math.sin(el), cur.tz + cur.dist * Math.cos(el) * Math.cos(az))
    if (camera.position.y < 1.6) camera.position.y = 1.6
    { const a = cur.az * rad; camera.position.x -= Math.cos(a) * cur.side; camera.position.z += Math.sin(a) * cur.side; look.set(cur.tx - Math.cos(a) * cur.side, cur.ty, cur.tz + Math.sin(a) * cur.side) }
    camera.fov = cur.fov; camera.lookAt(look); camera.updateProjectionMatrix(); camera.projectionMatrix.elements[9] += cur.shift; camera.updateMatrixWorld()   // shift lens: graphs keep straight verticals
    const f = V3(cur.tx - camera.position.x, 0, cur.tz - camera.position.z).normalize(), r = V3(-f.z, 0, f.x)
    u.uGlow.value.copy(f).addScaledVector(r, .42).normalize()
    u.uKey.value.copy(f).multiplyScalar(.28).addScaledVector(r, -.62).add(V3(0, .78, 0)).normalize()
    u.uRim.value.copy(f).multiplyScalar(.62).addScaledVector(r, .66).add(V3(0, .42, 0)).normalize()
    const now = document.documentElement.classList.contains('light') ? 1 : 0
    if (now !== day) { day = u.uDay.value = now; for (const p of paints) p.m.blending = day ? THREE.NormalBlending : p.b }
    const up = Math.min(1, Math.max(0, (cur.ty - 40) / 120)); u.uPaper.value = up                          // daylight: stars only where the film is about them
    u.uTime.value = time * 1.5; u.uAmp.value = cur.amp; u.uFront.value = cur.front; u.uS.value = cur.s
    u.uNuc.value = cur.nuc; u.uShell.value = cur.shell; u.uRed.value = cur.red; u.uGlowI.value = cur.glow; u.uKeyI.value = cur.key; u.uSea.value = cur.sea
    u.uRV.value = curves.RV + (curves.RVslip - curves.RV) * cur.s
    u.uUnroll.value = cur.unroll; u.uStars.value = day ? cur.stars * up : cur.stars; u.uFocus.value = cur.focus; u.uData.value = cur.data;
    u.uMesh.value = cur.mesh; u.uSolve.value = cur.solve; u.uGal.value = cur.gal
    u.uFwd.value.set(f.x, f.z).normalize(); u.uStretch.value = Math.min(3, Math.max(1, .62 * cur.dist / Math.max(camera.position.y, 1)))
    cA.uDraw.value = cur.a; cB.uDraw.value = cur.b; cA.uI.value = cur.ring * .95; cB.uI.value = cur.ring * .95; cA.uRed.value = cur.wrong
    const pw = H / 804; cA.uW.value = cB.uW.value = (day ? 3.1 : 2.7) * pw; grid.extra.uW.value = 1.1 * pw; gap.extra.uW.value = 5.5 * pw; links.extra.uW.value = 1.2 * pw
    posts.extra.uW.value = 1.5 * pw; posts.extra.uI.value = cur.ring * .34 * Math.max(0, 1 - 4 * cur.unroll); posts.mesh.visible = posts.extra.uI.value > .004
    grid.extra.uI.value = cur.grid * .17 * near1(cur.unroll); gap.extra.uI.value = near1(cur.unroll) * .85 * Math.min(1, cur.gap * 4); gap.extra.uGrow.value = cur.gap
    links.extra.uGrow.value = cur.links; links.extra.uI.value = .42 * Math.min(1, cur.links * 5) * Math.min(1, Math.max(.1, .1 + (cur.expo - .55) * 2)); heroI.uStars.value = cur.links * 4
    dataI.uI.value = cur.data > 0 ? 1 : 0
    nucleus.visible = cur.nuc > .01; shell.visible = cur.shell > .01; trueI.uShell.value = cur.shell * cur.red * .9; trueShell.visible = trueI.uShell.value > .01; dataMesh.visible = cur.data > .001;
    grid.mesh.visible = cur.grid > .01; gap.mesh.visible = cur.gap > .001; links.mesh.visible = cur.links > .001
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera)
    if (!day) bloom.render(renderer, rt, rt, 0, false)
    post.uniforms.uT.value = time; post.uniforms.uScrim.value = cur.scrim; post.uniforms.uFlash.value = Math.exp(-Math.pow(dive / (dive < 0 ? .38 : .42), 2)); post.uniforms.uExpo.value = cur.expo * 1.12
    renderer.setRenderTarget(null); renderer.render(postScene, flat)
    const out: Label[] = []
    for (const l of labels) {
      const o = l.o(); if (o <= .01) continue
      proj.copy(l.p()).project(camera); if (proj.z > 1 || Math.abs(proj.x) > 1.1 || Math.abs(proj.y) > 1.15) continue
      const html = l.id === 'R' ? `${cur.red > .5 ? 'A 用的' : 'R'}${cur.red > .5 ? '：' : ' = '}${u.uRV.value.toFixed(2)} fm` : l.html
      const cls = l.id === 'R' && cur.red > .5 || l.id[0] === 'A' && cur.wrong > .5 ? l.cls + ' bad' : l.id === 'R' && cur.side > 6 ? l.cls + ' top' : l.cls
      out.push({ id: l.id, html, cls, x: (proj.x * .5 + .5) * 1280, y: (.5 - proj.y * .5) * 536, o: Math.min(1, o) })
    }
    onLabels(out)
  }
  function resize(w: number, h: number) {
    w = Math.max(320, Math.round(w * quality)); h = Math.max(134, Math.round(h * quality)); if (w === W && h === H) return
    W = w; H = h; renderer.setSize(w, h, false); rt.setSize(w, h); bloom.setSize(w >> 1, h >> 1); camera.aspect = w / h
    u.uRes.value.set(w, h).multiplyScalar(.5); post.uniforms.uRes.value.set(w, h); u.uPx.value = h / 804
  }
  return { go, render, resize, setQuality: (q: number) => { quality = q }, renderer, state: () => cur, dispose: () => { renderer.dispose(); rt.dispose(); bloom.dispose() } }
}
