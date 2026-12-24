// The shot list. Each slide names a `shot` in its frontmatter; "shot.click" changes only what it states,
// everything else carries over from the previous line. Angles in degrees, lengths in fm.
// az = 0: camera on the +z side looking along -z, beam runs left to right. az = 180: opposite side.
// shift = vertical lens shift (picture half-heights): the camera stays level and the horizon sits low, so graphs are not distorted.
// side > 0 moves the camera left, so the nucleus stands that many fm to the right of the picture centre.
export type State = Record<Key, number>
export type Key =
  | 'az' | 'el' | 'dist' | 'tx' | 'ty' | 'tz' | 'side' | 'shift' | 'fov' | 'tau'        // camera; tau = seconds of easing
  | 'amp' | 'front' | 's' | 'nuc' | 'shell' | 'red' | 'glow' | 'key' | 'sea'  // wave amplitude, wave front, radius scale, ...
  | 'mesh' | 'solve' | 'gal'                                                // the grid of the calculation; radius (fm) up to which the wave is solved; galaxy (1) or citation map (0)
  | 'unroll' | 'ring' | 'a' | 'b' | 'wrong' | 'data' | 'grid' | 'gap'         // detector ring and graph
  | 'stars' | 'names' | 'links' | 'focus' | 'expo' | 'rl' | 'scrim'      // scrim darkens the left side behind text

export const BASE: State = {
  az: -31, el: 6, dist: 52, tx: 0, ty: 5, tz: 0, side: 14.5, shift: .50, fov: 31, tau: 1.5,
  amp: 1.15, front: 120, s: 0, nuc: 1, shell: 0, red: 0, glow: 1, key: 1, sea: 1,
  mesh: 0, solve: 110, gal: 1,
  unroll: 0, ring: 0, a: 0, b: 0, wrong: 0, data: 0, grid: 0, gap: 0,
  stars: 1.3, names: 0, links: 0, focus: 400, expo: 1, rl: 0, scrim: 0,
}
export const SHOTS: Array<[string, Partial<State>]> = [
  ['title.0', {}],
  ['fde.0', { az: -46, el: -17, dist: 62, side: 0, ty: 29, shift: 0, stars: .9, expo: .85, tau: 2.2 }],
  ['fde.1', { az: -38, tau: 2.6 }],
  ['papers.0', { az: 8, el: -16, ty: 34, expo: .6, stars: .35, tau: 2.4 }],
  // why we calculate: a galaxy, then a nucleus on still water (stage.ts flies through a star in between)
  ['why.0', { az: -49, el: -11, dist: 205, tx: 338, ty: 92, tz: -290, side: 24, shift: 0, stars: 1.5, expo: 1, sea: 0, nuc: 0, solve: 0, focus: 205, tau: 2.6 }],
  ['why.1', { az: -20, el: 8, dist: 46, tx: 0, ty: 5.5, tz: 0, side: 12.5, stars: .8, sea: 1, nuc: 1, focus: 400, tau: 2.6 }],
  // computational physics: the equation, the grid, the solution from the centre outwards, the finished wave
  ['trad.0', { scrim: .85, az: 14, el: 9, dist: 52, side: 14, ty: 6.5, stars: .8, tau: 2.4 }],
  ['trad.1', { mesh: 1, el: 15, tau: 2.2 }],
  ['trad.2', { solve: 110, az: 30, tau: 3.6 }],
  ['trad.3', { mesh: 0, az: 42, el: 11, tau: 2.6 }],
  // one sentence, and the machine does all of it alone
  ['ask.0', { scrim: 0, nuc: 0, solve: 0, key: .5, stars: .8, az: 2, el: 3, dist: 78, side: 0, ty: 16, tau: 2 }],
  ['ask.1', { nuc: 1, mesh: .55, solve: 110, key: 1, az: 22, el: 13, dist: 42, ty: 4.5, tau: 2.6 }],
  ['draw.0', { mesh: 0, az: 60, el: 5, dist: 58, ty: 19, expo: .5, tau: 2.6 }],
  ['draw.1', {}],
  ['vote.0', { az: 180, el: 0, dist: 112, ty: 9, shift: .56, tz: 34, fov: 27, nuc: 0, unroll: 1, ring: 1, a: 1, b: 1, grid: 1, amp: .55, sea: .5, glow: .5, stars: .3, expo: 1, tau: 1.7 }],
  ['vote.1', { data: 1 }],
  ['vote.2', { wrong: 1 }],
  ['cause.0', { shift: 0, ring: 0, grid: 0, data: 0, a: 0, b: 0, wrong: 0, unroll: 0, nuc: 1, side: 0, az: 34, el: 12, dist: 40, tx: 0, ty: 3.8, tz: 0, fov: 30, amp: 1, s: 1, shell: 1, red: 1, rl: 1, sea: 1, glow: 1, stars: 1, tau: 2.6 }],
  ['cause.1', { az: 58, el: 4, dist: 60, ty: 13, rl: 0, tau: 2.4 }],
  ['fusion.0', { scrim: 1, az: 82, el: 9, dist: 46, side: 13.5, ty: 5, s: 0, red: 0, shell: 1, rl: 1, tau: 2.2 }],
  ['fusion.1', {}],
  ['fusion.2', { az: 100, el: -7, dist: 62, side: 15, ty: 17, shell: .4, rl: 0, stars: 1.6, tau: 2.4 }],
  ['sky.0', { gal: 0, scrim: 0, az: 320, el: -38.4, dist: 384, side: 0, tx: 200.6, ty: 248.7, tz: -240.7, fov: 62, shell: 0, stars: 2.6, names: 1, focus: 330, expo: 1.05, tau: 2.6 }],
  ['sky.1', { scrim: .92, names: 0, stars: .7, tau: 2 }],
  ['sky.2', { scrim: 0, side: -30, dist: 74, el: -30, az: 330, fov: 44, links: 1, stars: 1.2, focus: 74, expo: 1, tau: 2.7 }],  // target is replaced by the star
  ['again.0', { gal: 1, links: 0, focus: 400, az: 250, el: 5, dist: 58, side: 0, tx: 0, ty: 19, tz: 0, fov: 31, nuc: 1, stars: .4, expo: .5, tau: 2.6 }],
  ['again.1', {}],
  ['mine.0', { az: 180, el: 0, dist: 112, ty: 9, shift: .56, tz: 34, fov: 27, nuc: 0, unroll: 1, ring: 1, b: 1, data: 1, grid: 1, gap: 1, amp: .55, sea: .5, glow: .5, stars: .3, expo: 1, tau: 1.9 }],
  ['mine.1', { shift: 0, nuc: 1, az: 352, el: -6, dist: 58, side: 0, ty: 15, tz: 0, fov: 31, ring: 0, grid: 0, data: 0, gap: 0, b: 0, amp: 1, sea: 1, glow: 1, stars: 1, expo: .8, tau: 2.4 }],
  ['end.0', { az: 329, el: 6, dist: 52, side: 14.5, ty: 5, shift: .50, unroll: 0, amp: 1.15, stars: 1.3, expo: 1, scrim: .5, tau: 2.8 }],
  ['credits.0', { side: 0, scrim: 0, shift: 0, el: -14, dist: 62, ty: 30, stars: 1, expo: .8, tau: 4 }],
]
// progress variables run at a constant rate (units per second) instead of easing
export const RATE: Partial<Record<Key, number>> = { front: 30, a: .42, b: .42, data: .42, solve: 30, links: .4, gap: .6 }

const table = new Map<string, State>()
{ let s = { ...BASE }; for (const [k, d] of SHOTS) { s = { ...s, ...d, tau: d.tau ?? 1.4 }; table.set(k, s) } }
export function stateFor(shot: string, click: number): State {
  for (let c = click; c >= 0; c--) { const s = table.get(`${shot}.${c}`); if (s) return s }
  return BASE
}
