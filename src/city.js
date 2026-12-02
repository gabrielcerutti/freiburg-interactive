// The generic city: every OSM building in city.json that no hand-made place has claimed, standing on the terrain.
// All the parts of one building (its `group`, tools/city.mjs) stand on the same ground: the lowest under any of
// them, so none floats and they stay stacked as OSM maps them.
// The city follows the timeline. `ages` (public/data/ages.json, tools/ages.mjs) says, for each stop, whether a
// building stood, lay in ruins or was not there — read off the old plans, an inference and not a record — and lists
// the buildings that are gone today. So there are three meshes:
//   city    today's buildings, each at the stops where it stood;
//   ruins   what was left of those the raid of November 1944 destroyed (src/buildings.js, addRuin), at that stop;
//   lost    the buildings that are gone: plain houses on footprints cut out of the plan of 1920. ASSUMED, all of
//           them but where they stood: three floors, a tiled roof, the colours — and in ruins like the others.
// And a fourth, for the one stop that lies ahead (FUTURE: the year the city's plans give, public/data/future.json,
// tools/future.mjs):
//   planned the largest volumes the city's development plans allow where new districts are to stand: pale, bare
//           blocks with flat roofs, like an architect's model — planning law, not buildings and not designs.
//           Today's buildings are taken to stand then too (ASSUMED), but for those a planned block is drawn over.
// Each of the three is cut into tiles of TILE metres (a building goes to the tile its first corner is in), so that
// only the part of the city in view is drawn — and its shadows only where the sun's view reaches: the city can
// grow without every frame paying for all of it.
// The tiles are not made in the page. A tool makes them ahead (tools/tiles.mjs -> public/tiles/, with `cityTiles`
// below) and the page loads the ones the camera can see and lets go of the ones it cannot (`streamCity`): past
// the fog nothing is ever seen, so a tile further away than the fog's end need not be in memory — the map can grow
// and the page holds no more than the fog's circle of it.
// Every vertex carries the ground under its building and its stops (`aWhen`: one bit per stop, bit 8 for today),
// and the shader raises and lowers each building as the timeline moves (src/look.js). Each mesh also hands over
// its outlines (`userData.edges`: the segments and the same two numbers for each), which rise with it.
import * as THREE from 'three';
import { Mesher, addBuilding, addRuin, orientedBox, KIND } from './buildings.js';
import { FLAT } from './terrain.js';
import { FOG } from './geo.js';
import { gunzipped } from './loading.js';

export const TODAY = 8, FUTURE = 9;
const TILE = 384;
const ALWAYS = 1023;
/** the stops at which a building is in a given state ('1' standing, '2' in ruins), as bits; `today`: and now */
const bits = (when, state, today, ahead = today) => { let n = (today ? 1 << TODAY : 0) | (ahead ? 1 << FUTURE : 0); for (let i = 0; i < when.length; i++) if (when[i] === state) n |= 1 << i; return n; };

/**
 * The city, tile by tile, as plain numbers ready to be written to a file (tools/tiles.mjs): for each tile its meshes
 * (`name`: city, ruins or lost; `stops`: the stops at which any of its buildings stands; `geometry`: compact, see
 * below; `edges`: the outlines). `stats` fills in as the tiles are made.
 */
export function cityTiles(data, terrain = FLAT, ages = null, future = null) {
  const assumed = {}, ground = new Map();
  for (const b of data.buildings) {
    const key = b.group ?? b.id, h = terrain.lowest(b.rings[0]) - 0.3; // (a little into the ground: no gap under the walls)
    ground.set(key, Math.min(ground.get(key) ?? Infinity, h));
  }
  // which tile each building and each lost house goes to (the tile its first corner is in)
  const tiles = new Map();
  const tileOf = (ring) => {
    const [x, z] = ring[0], key = `${Math.floor(x / TILE)},${Math.floor(z / TILE)}`;
    if (!tiles.has(key)) tiles.set(key, { buildings: [], lost: [] });
    return tiles.get(key);
  };
  for (const b of data.buildings) if (!b.place) tileOf(b.rings[0]).buildings.push(b);
  (ages?.lost ?? []).forEach((l, i) => tileOf(l.ring).lost.push([l, i]));
  const planned = future?.blocks ?? [];
  planned.forEach((p, i) => (tileOf(p.ring).planned ??= []).push([p, i]));
  // a building of today is not there at the stop ahead if a planned block is drawn over it: its middle lies in a
  // block, or a block's middle lies in it (an inference: the plans do not list what is pulled down)
  const inside = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
  const middle = (ring) => [ring.reduce((n, p) => n + p[0], 0) / ring.length, ring.reduce((n, p) => n + p[1], 0) / ring.length];
  const CELL = 64, grid = new Map(), mids = planned.map((p) => middle(p.ring));
  planned.forEach((p, i) => { const xs = p.ring.map((q) => q[0]), zs = p.ring.map((q) => q[1]);
    for (let a = Math.floor(Math.min(...xs) / CELL); a <= Math.floor(Math.max(...xs) / CELL); a++) for (let c = Math.floor(Math.min(...zs) / CELL); c <= Math.floor(Math.max(...zs) / CELL); c++) (grid.get(`${a},${c}`) ?? grid.set(`${a},${c}`, []).get(`${a},${c}`)).push(i); });
  const builtOver = (ring) => {
    if (!planned.length) return false;
    const [mx, mz] = middle(ring), xs = ring.map((q) => q[0]), zs = ring.map((q) => q[1]);
    for (let a = Math.floor(Math.min(...xs) / CELL); a <= Math.floor(Math.max(...xs) / CELL); a++) for (let c = Math.floor(Math.min(...zs) / CELL); c <= Math.floor(Math.max(...zs) / CELL); c++)
      for (const i of grid.get(`${a},${c}`) ?? []) if (inside(planned[i].ring, mx, mz) || inside(ring, mids[i][0], mids[i][1])) return true;
    return false;
  };
  const gone = new Set(); // (a building is its outline: all its parts go together)
  for (const b of data.buildings) if (!b.place && builtOver(b.rings[0])) gone.add(b.group ?? b.id);

  /** adds one thing to a mesh, remembering which of its vertices are this building's and when it stands */
  const put = (part, lift, stops, add) => {
    if (!stops) return;
    const from = part.m.vertices, lines = part.m.seg.length;
    part.m.when = [lift, stops]; add(part.m);
    if (part.m.vertices > from) { part.spans.push([from, part.m.vertices, lift, stops, lines, part.m.seg.length]); part.stops |= stops; }
  };
  const stats = { tiles: tiles.size, meshes: 0, buildings: 0, lost: ages?.lost?.length ?? 0, planned: planned.length, builtOver: gone.size, vertices: 0, sizes: {}, assumed };
  // One tile at a time: its buildings are drawn into lists of numbers, the lists are packed into compact arrays,
  // and the lists are let go before the next tile begins.
  function* each() {
    for (const [key, tile] of tiles) {
      const part = (name) => ({ name, m: new Mesher(), spans: [], stops: 0 }), parts = { city: part('city'), ruins: part('ruins'), lost: part('lost'), planned: part('planned') };
      for (const b of tile.buildings) {
        const k = b.group ?? b.id, when = ages?.standing[k], lift = ground.get(k);
        const ahead = !gone.has(k);
        put(parts.city, lift, when ? bits(when, '1', true, ahead) : ahead ? ALWAYS : ALWAYS & ~(1 << FUTURE), (m) => {
          const r = addBuilding(m, b, { lift, chimneys: !b.group && b.type !== 'part' }); stats.buildings++;
          for (const a of r.assumed) assumed[a] = (assumed[a] ?? 0) + 1;
        });
        if (when) put(parts.ruins, lift, bits(when, '2', false), (m) => addRuin(m, b, { lift }));
      }
      for (const [l, i] of tile.lost) {
        const box = orientedBox(l.ring), lift = terrain.lowest(l.ring) - 0.3;
        const b = { id: `lost${i}`, rings: [l.ring], type: 'yes', levels: 3, roofShape: box.hl < box.hw * 1.35 ? 'hipped' : 'gabled' };
        put(parts.lost, lift, bits(l.when, '1', false), (m) => addBuilding(m, b, { lift, chimneys: true }));
        put(parts.ruins, lift, bits(l.when, '2', false), (m) => addRuin(m, b, { lift }));
      }
      for (const [p, i] of tile.planned ?? []) {
        const lift = terrain.lowest(p.ring) - 0.3;
        const b = { id: `planned${i}`, rings: [p.ring], type: 'yes', height: p.height + 0.3, roofShape: 'flat', colour: '#f3efe6', roofColour: '#e9e4d8' };
        put(parts.planned, lift, 1 << FUTURE, (m) => addBuilding(m, b, { lift, walls: KIND.PLAIN, roof: KIND.PLAIN }));
      }
      const out = [];
      for (const p of Object.values(parts)) {
        if (!p.m.vertices) continue;
        const loose = p.m.toGeometry(); loose.computeBoundingSphere(); loose.computeBoundingBox();
        const edges = edgesOf(loose, p.spans, p.m.seg), geometry = compact(loose); loose.dispose();
        stats.vertices += p.m.vertices; stats.meshes++;
        const s = (stats.sizes[p.name] ??= { vertices: 0, edges: 0 }); s.vertices += p.m.vertices; s.edges += edges.whens.length / 2;
        out.push({ name: p.name, stops: p.stops, geometry, edges });
      }
      if (out.length) yield { key, parts: out };
    }
  }
  return { tiles: each(), stats };
}

// How far the page keeps the city: a tile is loaded when it comes within IN metres of the camera and let go when it
// is further than OUT. The fog closes at FOG.far metres (src/geo.js): a tile is fetched before any of it can show.
const IN = FOG.far + 300, OUT = FOG.far + 1000, AT_ONCE = 6;
const KINDS = { f32: Float32Array, u16: Uint16Array, u32: Uint32Array };

/**
 * The city as the page shows it: the tiles made by tools/tiles.mjs (public/tiles/), loaded as the camera comes near
 * and let go as it leaves. `materials`: { solid, open, depth } — the look for the buildings, the same drawn from
 * both sides for the ruins (their walls are a single skin) and the one for the shadows (src/look.js:
 * lookMaterial({ rise }), riseDepthMaterial). `onMesh(mesh)`: called for each mesh as it arrives, with its outlines
 * in `mesh.userData.edges` (src/main.js draws them).
 *   update(position, also)  call now and then with the camera's position (and where it is flying to, if anywhere)
 *   busy(position)          whether a tile the camera can see is still on its way
 *   ready(position, onProgress)  resolves once none is (onProgress(done, of): the tiles in sight that are there)
 *   showStops(from, to)     a mesh is only drawn while one of its buildings stands at one of the two stops
 */
export async function loadTileIndex(base) {
  const res = await fetch(`${base}tiles/index.json`).catch(() => null);
  if (!res?.ok) throw new Error('The city’s tiles are missing (public/tiles/): run `npm run tiles`.');
  return res.json();
}
/** `index`: what loadTileIndex gave (the page reads it first: it also says how big the files it reads next are) */
export function streamCity(base, index, materials, { onMesh = () => {} } = {}) {
  const group = new THREE.Group(); group.name = 'city';
  const tiles = index.tiles.map((t) => ({ ...t, center: new THREE.Vector3(...t.sphere), radius: t.sphere[3], state: 'out', meshes: [] }));
  let stops = (1 << TODAY), loading = 0;
  const reach = (t, points) => Math.min(...points.map((p) => p.distanceTo(t.center))) - t.radius;

  // The arrays are views on the file as it was fetched — nothing is copied — and each goes to the graphics card the
  // first time its mesh is drawn, when the page lets it go (lighten). A file is only let go whole, so it is cut in
  // two first: today's buildings, which are drawn as soon as they are in view, and the ruins and the lost houses
  // of other years, which at «Today» are never drawn and would otherwise keep the whole file in memory.
  const piece = (buffer, kind, offset, n) => new KINDS[kind](buffer, offset, n);
  const attribute = (buffer, [kind, offset, count, size, normalized], shift) => new THREE.BufferAttribute(piece(buffer, kind, offset - shift, count * size), size, Boolean(normalized));
  function build(t, whole) {
    const later = t.split < whole.byteLength ? whole.slice(t.split) : null, first = later ? whole.transferToFixedLength?.(t.split) ?? whole.slice(0, t.split) : whole;
    for (const p of t.parts) {
      const buffer = p.name === 'city' ? first : later ?? first, shift = buffer === later ? t.split : 0;
      const g = new THREE.BufferGeometry();
      for (const [name, spec] of Object.entries(p.attributes)) g.setAttribute(name, attribute(buffer, spec, shift));
      g.setIndex(attribute(buffer, p.index, shift));
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...p.sphere), p.sphere[3]);
      g.boundingBox = new THREE.Box3(new THREE.Vector3(...p.box.slice(0, 3)), new THREE.Vector3(...p.box.slice(3)));
      const mesh = new THREE.Mesh(g, p.name === 'ruins' ? materials.open : materials.solid);
      mesh.customDepthMaterial = materials.depth; mesh.castShadow = mesh.receiveShadow = true; mesh.name = p.name;
      mesh.userData.stops = p.stops; mesh.visible = Boolean(p.stops & stops);
      mesh.userData.edges = { positions: piece(buffer, 'f32', p.edges[0] - shift, p.edges[1] * 6), whens: piece(buffer, 'f32', p.edges[2] - shift, p.edges[1] * 2) };
      onMesh(mesh); lighten(g);
      group.add(mesh); t.meshes.push(mesh);
    }
  }
  function drop(t) {
    for (const mesh of t.meshes) { group.remove(mesh); mesh.traverse((o) => o.geometry?.dispose()); }
    t.meshes = []; t.state = 'out';
  }
  async function load(t) {
    t.state = 'loading'; loading++;
    try {
      const r = await fetch(`${base}tiles/${t.file}`); if (!r.ok) throw new Error(`${t.file}: HTTP ${r.status}`);
      const buffer = await gunzipped(await r.arrayBuffer()); // (each tile is gzipped: tools/tiles.mjs)
      if (t.state === 'loading') { build(t, buffer); t.state = 'in'; } else t.state = 'out'; // (the camera left meanwhile)
    } catch (e) { console.warn('city tile', e.message); t.state = 'out'; }
    loading--;
  }
  let last = [new THREE.Vector3()];
  function update(position, also) {
    const points = also ? [position, also] : [position]; last = points.map((p) => p.clone());
    const wanted = [];
    for (const t of tiles) {
      const d = reach(t, points);
      if (t.state === 'out' && d < IN) wanted.push([d, t]);
      else if (t.state !== 'out' && d > OUT) { if (t.state === 'in') drop(t); else t.state = 'left'; }
      else if (t.state === 'left' && d < IN) t.state = 'loading';
    }
    wanted.sort((a, b) => a[0] - b[0]); // (the nearest first)
    for (const [, t] of wanted) { if (loading >= AT_ONCE) break; load(t); }
  }
  const busy = (position) => loading > 0 || tiles.some((t) => t.state !== 'in' && reach(t, position ? [position] : last) < IN);
  const inSight = (position) => tiles.filter((t) => reach(t, [position]) < IN);
  const ready = async (position, onProgress = () => {}) => {
    const sight = inSight(position);
    while (busy(position)) { update(position); onProgress(sight.filter((t) => t.state === 'in').length, sight.length); await new Promise((r) => setTimeout(r, 30)); }
    onProgress(sight.length, sight.length);
  };
  /** a mesh is only drawn while one of its buildings stands: at the stop the timeline comes from, or the one it goes to */
  const showStops = (from, to) => { stops = (1 << from) | (1 << to); for (const t of tiles) for (const mesh of t.meshes) mesh.visible = Boolean(mesh.userData.stops & stops); };
  return { group, update, busy, ready, showStops, stats: index.stats, loaded: () => tiles.filter((t) => t.state === 'in').length };
}

/**
 * The same geometry in fewer bytes, and the picture the same to the pixel: every corner that several triangles
 * share is kept once (about a third of the city's corners are repeats: the two triangles of a wall share two), the
 * triangles name their corners by number, and each corner's colour is stored as three 16-bit whole numbers (one
 * part in 65 thousand) instead of three 32-bit decimals. Positions, normals, what the shader paints (aFacade) and
 * the stops (aWhen) stay exactly as they were — normals too: stored coarser, the tiles the shader paints on the
 * roofs moved by a hair (tried on 30 November 2026: one pixel value in a thousand changed with 16-bit normals, one
 * in twelve with 8-bit ones; with this, none by more than 1 of 255).
 * About 60 % of the bytes: the city's geometry is what the memory of the page and of the graphics card goes on
 * (`node tools/pace.mjs --where`), and it grows with the map.
 */
const WORDS = [['position', 3], ['normal', 3], ['color', 3], ['aFacade', 4], ['aWhen', 2]];
export function compact(geometry) {
  const from = WORDS.filter(([name]) => geometry.attributes[name]).map(([name, size]) => ({ name, size, f: geometry.attributes[name].array }));
  const n = geometry.attributes.position.count;
  // each corner as its raw bits, to tell two that are exactly alike
  const bits = from.map((a) => new Uint32Array(a.f.buffer, a.f.byteOffset, a.f.length));
  let size = 1; while (size < n * 2) size <<= 1;
  const table = new Int32Array(size).fill(-1), first = new Uint32Array(n), index = new Uint32Array(n);
  let unique = 0;
  for (let i = 0; i < n; i++) {
    let h = 0x9e3779b9;
    for (let j = 0; j < bits.length; j++) { const b = bits[j], s = from[j].size; for (let c = 0; c < s; c++) h = Math.imul(h ^ b[i * s + c], 0x85ebca6b) ^ (h >>> 13); }
    let slot = (h >>> 0) & (size - 1);
    for (;;) {
      const u = table[slot];
      if (u < 0) { table[slot] = unique; first[unique] = i; index[i] = unique++; break; }
      const k = first[u]; let same = true;
      for (let j = 0; same && j < bits.length; j++) { const b = bits[j], s = from[j].size; for (let c = 0; c < s; c++) if (b[i * s + c] !== b[k * s + c]) { same = false; break; } }
      if (same) { index[i] = u; break; }
      slot = (slot + 1) & (size - 1);
    }
  }
  const g = new THREE.BufferGeometry();
  for (const { name, size: s, f } of from) {
    const Kind = name === 'normal' ? Float32Array : name === 'color' ? Uint16Array : Float32Array, scale = name === 'color' ? 65535 : 0;
    const out = new Kind(unique * s);
    for (let u = 0; u < unique; u++) { const k = first[u] * s; for (let c = 0; c < s; c++) out[u * s + c] = scale ? Math.round(Math.max(-1, Math.min(1, f[k + c])) * scale) : f[k + c]; }
    g.setAttribute(name, new THREE.BufferAttribute(out, s, scale > 0));
  }
  g.setIndex(new THREE.BufferAttribute(unique > 65535 ? index : Uint16Array.from(index), 1));
  g.boundingSphere = geometry.boundingSphere; g.boundingBox = geometry.boundingBox;
  return g;
}

/**
 * Once a geometry is on the graphics card, the copy of its numbers kept in the page's memory is let go: for the whole
 * city that copy is well over a gigabyte. (Nothing reads it afterwards: the city's meshes are not clicked on — only
 * the hand-made places are — and their bounds are worked out before.)
 */
export function lighten(geometry) {
  geometry.computeBoundingSphere(); geometry.computeBoundingBox();
  for (const a of Object.values(geometry.attributes)) (a.isInterleavedBufferAttribute ? a.data : a).onUpload(function () { this.array = null; });
  if (geometry.index) geometry.index.onUpload(function () { this.array = null; });
}

/**
 * The outlines of every building of a mesh, each with its building's ground and stops: the lines the building named
 * itself (the ruins do), or else its edges (where two faces meet at more than 28°).
 */
function edgesOf(geometry, spans, named) {
  const pos = geometry.attributes.position.array, segs = [], whens = [];
  for (const [from, to, lift, stops, l0, l1] of spans) {
    if (l1 > l0) { for (let i = l0; i < l1; i += 6) { for (let j = 0; j < 6; j++) segs.push(named[i + j]); whens.push(lift, stops); } continue; }
    const one = new THREE.BufferGeometry();
    one.setAttribute('position', new THREE.BufferAttribute(pos.subarray(from * 3, to * 3), 3));
    const e = new THREE.EdgesGeometry(one, 28), p = e.attributes.position.array;
    for (let i = 0; i < p.length; i += 6) { segs.push(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); whens.push(lift, stops); }
    e.dispose(); one.dispose();
  }
  return { positions: new Float32Array(segs), whens: new Float32Array(whens) };
}
