// The trees: the ones OpenStreetMap maps in the old town (natural=tree, and tree rows: see tools/city.mjs), and the
// woods OSM maps as areas (landuse=forest, natural=wood — the Schlossberg), filled with trees. As two instanced
// meshes, crowns and trunks, standing on the terrain, in tiles of 512 m, made and let go as the camera moves and plainer with the
// distance (see buildTrees).
// Data: where the mapped trees stand, and their `height` / `diameter_crown` when OSM has them; where the woods are.
// ASSUMED: the size of trees OSM does not measure (9 to 13 m, the crown about 0.6 as wide); the lumpy shape of a crown; every tree inside a wood
// (OSM maps the wood, not its trees: one every 80 m² or so, at random but always the same, and none within 4 m of a
// building's footprint); the shades of green.
import * as THREE from 'three';
import { lookMaterial } from './look.js';
import { KIND } from './buildings.js';
import { FLAT } from './terrain.js';
import { FOG } from './geo.js';

const GREENS = ['#5f8a3e', '#6e9a47', '#517a38', '#7aa550', '#5a8444'].map((c) => new THREE.Color(c));
const WOODS = new Set(['forest', 'wood']), PER_TREE = 80, MAX_WOOD_TREES = 1_000_000, TILE = 512;

const inside = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };

// No tree of a wood grows inside a building or against its walls: a spot closer than CLEAR to a footprint is left
// empty (CLEAR is the widest crown a wood's tree gets, so a crown at most touches a wall). OSM's mapped trees are
// where OSM puts them.
const CLEAR = 4, CELL = 32;
function buildingGrid(buildings = []) {
  const grid = new Map();
  for (const b of buildings) {
    const ring = b.rings?.[0]; if (!ring?.length) continue;
    const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]);
    for (let i = Math.floor((Math.min(...xs) - CLEAR) / CELL); i <= Math.floor((Math.max(...xs) + CLEAR) / CELL); i++)
      for (let j = Math.floor((Math.min(...zs) - CLEAR) / CELL); j <= Math.floor((Math.max(...zs) + CLEAR) / CELL); j++)
        (grid.get(`${i},${j}`) ?? grid.set(`${i},${j}`, []).get(`${i},${j}`)).push(ring);
  }
  return grid;
}
const nearWall = (ring, x, z) => {
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[j], [bx, bz] = ring[i], dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz;
    const t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)) : 0;
    if (Math.hypot(x - ax - t * dx, z - az - t * dz) < CLEAR) return true;
  }
  return false;
};
// (its own copy of `inside`: sharing it with the woods' outlines made the whole fill nearly three times slower,
//  measured — the engine optimises a function for the shapes it is given, and the two lists differ)
const inFootprint = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
const built = (grid, x, z) => (grid.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? []).some((r) => inFootprint(r, x, z) || nearWall(r, x, z));

/** trees scattered over OSM's woods, on a jittered grid so they never clump, and clear of the buildings */
function woodTrees(green, extent, buildings) {
  const grid = buildingGrid(buildings);
  const out = [], step = Math.sqrt(PER_TREE);
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (const a of green) {
    if (!WOODS.has(a.kind)) continue;
    const [outer, ...holes] = a.rings;
    const xs = outer.map((p) => p[0]), zs = outer.map((p) => p[1]);
    // (OSM's woods run on into the Black Forest: only the part over the terrain is filled)
    const [ex0, ez0, ex1, ez1] = extent ?? [-Infinity, -Infinity, Infinity, Infinity];
    for (let x = Math.max(ex0, Math.min(...xs)); x < Math.min(ex1, Math.max(...xs)); x += step) for (let z = Math.max(ez0, Math.min(...zs)); z < Math.min(ez1, Math.max(...zs)); z += step) {
      const px = x + (rnd() - 0.5) * step * 0.9, pz = z + (rnd() - 0.5) * step * 0.9;
      if (inside(outer, px, pz) && !holes.some((h) => inside(h, px, pz)) && !built(grid, px, pz)) out.push([px, pz, null, null]);
      // (a ceiling, so a mistake in the data cannot plant millions; if the map grows past it, raise it: the woods
      //  that come last in the data are the ones left bare, as happened to the Schlossberg at 40 thousand)
      if (out.length >= MAX_WOOD_TREES) { console.warn(`woods: stopped at ${MAX_WOOD_TREES} trees, some woods are bare`); return out; }
    }
  }
  return out;
}

// Trees are most of what there is to draw (31 thousand mapped ones and 290 thousand in the woods: measured, 16 of
// the 21 million triangles of a frame before this), so they are drawn as plainly as the distance allows. Both kinds
// go in tiles of TILE metres; a tile's trees are made when the camera comes within the fog's reach, let go when it
// leaves, and made again more plainly or more finely as it moves away or comes near:
//   a mapped tree   up to 1,000 m: a lumpy crown of 320 faces; to 2,600 m: 80 faces; beyond: 20 — the same lumps,
//                   sampled more coarsely (at 1,000 m a crown is a dozen pixels across; at 2,600 m, four)
//   a wood's tree   20 faces at any distance; beyond 2,600 m, no trunk (it cannot be seen under the crowns)
// Every tree keeps its place, its size, its turn and its green whatever the distance.
const STEPS = [1000, 2600], SLACK = 120; // (a tile changes a little late, so one on the line does not flicker)
const MAPPED = [{ detail: 2, plain: false, trunks: true }, { detail: 1, plain: true, trunks: true }, { detail: 0, plain: true, trunks: true }];
const WOOD = [{ detail: 0, plain: true, trunks: true }, { detail: 0, plain: true, trunks: true }, { detail: 0, plain: true, trunks: false }];

export function buildTrees(data, terrain = FLAT) {
  const wood = woodTrees(data.green, terrain.extent, data.buildings);
  const group = new THREE.Group(); group.name = 'trees';
  const tiles = [];
  const cut = (trees, levels, seedOf, crownOf) => {
    const by = new Map();
    trees.forEach((t, n) => { const k = `${Math.floor(t[0] / TILE)},${Math.floor(t[1] / TILE)}`; (by.get(k) ?? by.set(k, []).get(k)).push(levels === MAPPED ? [...t.slice(0, 4), n] : t); });
    [...by].forEach(([k, list], n) => { const [i, j] = k.split(',').map(Number), x = (i + 0.5) * TILE, z = (j + 0.5) * TILE;
      tiles.push({ trees: list, levels, seed: seedOf(n), crown: crownOf(n), x, y: terrain.heightAt(x, z), z, level: -1, meshes: null }); });
  };
  // (a mapped tree is told apart by its number in the whole list — the last of its five numbers — so it is the same
  //  tree whichever tile it falls in; a wood's tree by its number in its tile, as the tiles of the woods always were)
  cut(data.trees, MAPPED, () => 0, () => 0);
  cut(wood, WOOD, (n) => 1e5 + 977 * n, (n) => (1e5 + 977 * n) % 7);
  const IN = FOG.far + 300 + TILE * 0.71, OUT = IN + 700;
  const drop = (t) => { for (const m of t.meshes ?? []) { group.remove(m); m.dispose(); } t.meshes = null; t.level = -1; };
  /** call now and then with the camera's position: makes the trees near it, as fine as the distance asks, and lets go of the far ones */
  const update = (position) => {
    for (const t of tiles) {
      const d = Math.hypot(position.x - t.x, position.y - t.y, position.z - t.z);
      if (d > OUT) { if (t.meshes) drop(t); continue; }
      if (!t.meshes && d > IN) continue;
      let level = 0; STEPS.forEach((step, k) => { if (d > step + (t.level > k ? -SLACK : SLACK)) level = k + 1; });
      if (level === t.level) continue;
      drop(t); t.level = level; t.meshes = instanced(t.trees, terrain, { ...t.levels[level], seed: t.seed, crown: t.crown }); group.add(...t.meshes);
    }
  };
  return { group, update, count: data.trees.length + wood.length, inWoods: wood.length };
}

/**
 * A crown: a ball pushed in and out into lumps and flattened underneath, so its outline is leafy, not round.
 * Its normals stay those of the ball: the light falls on it softly and the shader breaks it into clumps of tone.
 */
function crownGeometry(detail, seed) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  const bump = (x, y, z) => Math.sin(x * 3.1 + seed) * Math.sin(y * 2.7 + seed * 1.7) * Math.sin(z * 3.3 + seed * 0.6) + 0.5 * Math.sin(x * 6.3 + y * 5.1 + seed) * Math.sin(z * 5.7 + y * 4.3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    const r = 1 + 0.2 * bump(v.x, v.y, v.z), squash = v.y < -0.35 ? 0.55 : 1; // (flatter underneath)
    p.setXYZ(i, v.x * r, v.y * r * squash, v.z * r);
  }
  g.setAttribute('aFacade', new THREE.Float32BufferAttribute(new Array(p.count).fill([0, 0, 0, KIND.FOLIAGE]).flat(), 4));
  g.computeBoundingSphere();
  return g;
}

// (the shapes and the two materials are shared by every tile: made once, never let go)
const shapes = new Map(), shape = (key, make) => shapes.get(key) ?? shapes.set(key, make()).get(key);
let leaf = null, bark = null;

/**
 * Crowns and trunks for a list of trees [x, z, height, crown's width, number]: `detail` of the crown (2: 320 faces,
 * 1: 80, 0: 20), `plain` trunks (four sides, no ends) or not (five, closed), `trunks` or none; `seed` and the tree's
 * number give it its size, its turn and its green; `crown`: which of the seven lumpy shapes.
 */
function instanced(trees, terrain, { detail, plain, trunks, seed, crown }) {
  const rand = (i, k) => { const x = Math.sin((i + seed) * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  leaf ??= lookMaterial({ vertexColors: false }); bark ??= lookMaterial({ vertexColors: false });
  const crowns = new THREE.InstancedMesh(shape(`crown ${detail} ${crown}`, () => crownGeometry(detail, crown)), leaf, trees.length);
  const stems = trunks ? new THREE.InstancedMesh(shape(`trunk ${plain}`, () => new THREE.CylinderGeometry(0.16, 0.26, 1, plain ? 4 : 5, 1, plain).translate(0, 0.5, 0)), bark, trees.length) : null;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), trunk = new THREE.Color('#5d4a38');
  trees.forEach(([x, z, h, d, number], n) => {
    const i = number ?? n, H = h ?? 9 + rand(i, 1) * 4, R = (d ?? H * 0.62) / 2, crownBase = H * 0.3, y = terrain.heightAt(x, z);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand(i, 2) * 6.3);
    m.compose(p.set(x, y + crownBase + (H - crownBase) * 0.5, z), q, s.set(R, (H - crownBase) / 2, R)); crowns.setMatrixAt(n, m);
    crowns.setColorAt(n, GREENS[Math.floor(rand(i, 3) * GREENS.length)]);
    if (stems) { m.compose(p.set(x, y - 0.5, z), q, s.set(1, crownBase + 1.2, 1)); stems.setMatrixAt(n, m); stems.setColorAt(n, trunk); }
  });
  const made = stems ? [crowns, stems] : [crowns];
  for (const t of made) { t.castShadow = true; t.receiveShadow = true; t.instanceMatrix.needsUpdate = true; t.computeBoundingSphere(); }
  return made;
}
