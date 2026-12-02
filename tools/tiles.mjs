// The city prepared ahead: every tile of buildings (src/city.js, cityTiles) worked out here and written as plain
// numbers, so that the page only has to load the tiles the camera can see instead of shaping the whole city itself.
//   node tools/tiles.mjs [--if-stale]  -> public/tiles/<column>_<row>.bin.gz one file per tile: its meshes' numbers
//                                         public/tiles/index.json           what is where in each file, each
//                                                                           tile's bounds, the city's figures, and
//                                                                           the size of the files the page reads first
// Each tile is gzipped here (src/loading.js undoes it in the page): Cloudflare, where the site is published, does
// not compress a file of an unknown kind, and the city's geometry shrinks to about a sixth. No comma in the names:
// Cloudflare answers a name with one with a redirect first, which doubled the requests while the city loaded.
// public/tiles/ is NOT in git (it is large, and made from what is): every machine makes its own. Nobody has to
// remember to: vite.config.mjs runs this with --if-stale whenever the viewer is served or built — and so do the
// tools that start their own server (tools/shot.mjs, tools/pace.mjs, tools/check-place.mjs) — and it only works
// when something it is made from has changed: public/data/city.json, ages.json, future.json and terrain.*, or the code that
// shapes a building (src/city.js, src/buildings.js, src/terrain.js, this file).
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { cityTiles } from '../src/city.js';
import { makeTerrain } from '../src/terrain.js';

const FROM = ['public/data/city.json', 'public/data/ages.json', 'public/data/future.json', 'public/data/terrain.json', 'public/data/terrain.bin', 'src/city.js', 'src/buildings.js', 'src/terrain.js', 'tools/tiles.mjs'];
const hash = createHash('sha1'); for (const f of FROM) hash.update(f).update(existsSync(f) ? readFileSync(f) : '');
const made = hash.digest('hex'), OUT = 'public/tiles';
if (process.argv.includes('--if-stale') && existsSync(`${OUT}/index.json`) && JSON.parse(readFileSync(`${OUT}/index.json`, 'utf8')).madeFrom === made) process.exit(0);

const t0 = Date.now();
console.log('preparing the city’s tiles (public/tiles/)…');
const data = JSON.parse(readFileSync('public/data/city.json', 'utf8'));
const ages = existsSync('public/data/ages.json') ? JSON.parse(readFileSync('public/data/ages.json', 'utf8')) : null;
const bin = readFileSync('public/data/terrain.bin');
const terrain = makeTerrain(JSON.parse(readFileSync('public/data/terrain.json', 'utf8')), new Int16Array(bin.buffer, bin.byteOffset, bin.length / 2));

rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const KIND = new Map([[Float32Array, 'f32'], [Uint16Array, 'u16'], [Uint32Array, 'u32']]);
const future = existsSync('public/data/future.json') ? JSON.parse(readFileSync('public/data/future.json', 'utf8')) : null; // (the stop ahead: tools/future.mjs)
const city = cityTiles(data, terrain, ages, future), tiles = [];
let bytes = 0, packed = 0;
for (const tile of city.tiles) {
  // one file: every array one after the other, each starting on a multiple of 4 bytes (a 32-bit number cannot be
  // read from anywhere else)
  const chunks = []; let at = 0;
  const add = (array) => { const offset = at; chunks.push([offset, array]); at += Math.ceil(array.byteLength / 4) * 4; return offset; };
  const spec = (a) => [KIND.get(a.array.constructor), add(a.array), a.count, a.itemSize, a.normalized ? 1 : 0];
  let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  let split = 0; // (where today's buildings end in the file and the ruins and lost houses begin: the page cuts it there)
  const parts = tile.parts.map(({ name, stops, geometry: g, edges }) => {
    if (name !== 'city' && !split) split = at;
    const b = g.boundingBox, s = g.boundingSphere;
    lo = lo.map((v, i) => Math.min(v, b.min.getComponent(i))); hi = hi.map((v, i) => Math.max(v, b.max.getComponent(i)));
    const part = { name, stops, attributes: Object.fromEntries(Object.entries(g.attributes).map(([k, a]) => [k, spec(a)])), index: spec(g.index),
      edges: [add(edges.positions), edges.whens.length / 2, add(edges.whens)],
      sphere: [s.center.x, s.center.y, s.center.z, s.radius].map((v) => +v.toFixed(2)), box: [...b.min.toArray(), ...b.max.toArray()].map((v) => +v.toFixed(2)) };
    return part;
  });
  const out = Buffer.alloc(at);
  for (const [offset, a] of chunks) Buffer.from(a.buffer, a.byteOffset, a.byteLength).copy(out, offset);
  const file = `${tile.key.replace(',', '_')}.bin.gz`, gz = gzipSync(out); writeFileSync(`${OUT}/${file}`, gz); bytes += at; packed += gz.length;
  const c = lo.map((v, i) => (v + hi[i]) / 2);
  tiles.push({ file, split: split || at, sphere: [...c, Math.hypot(...hi.map((v, i) => v - lo[i])) / 2].map((v) => +v.toFixed(2)), parts });
}
// (how many bytes the page will read before it can start: its progress bar, src/main.js)
const sizes = Object.fromEntries(['data/city.json', 'data/terrain.bin'].map((f) => [f, statSync(`public/${f}`).size]));
writeFileSync(`${OUT}/index.json`, JSON.stringify({ madeFrom: made, stats: city.stats, sizes, tiles }));
console.log(`${tiles.length} tiles, ${city.stats.meshes} meshes, ${city.stats.buildings} buildings, ${city.stats.lost} lost ones and ${city.stats.planned} planned (over ${city.stats.builtOver} of today's): ${(bytes / 1e6).toFixed(0)} MB (${(packed / 1e6).toFixed(0)} MB compressed) in ${readdirSync(OUT).length} files, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
