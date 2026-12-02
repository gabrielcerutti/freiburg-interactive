// The picture the page shows while it starts, over the whole screen: the city's plan of 1838 — the oldest stop of the
// timeline — as the whole sheet, its title and its street index included, put together from that plan's tiles
// (public/plan/1838/, made by tools/plan.mjs from the city's scan; Datengrundlage: Stadt Freiburg, dl-de/by-2-0,
// credited on the page). Nothing is drawn: the tiles are laid side by side as they are; the sheet, which lies turned
// on the map (the plan is placed by its streets, north up), is turned upright by the angle of its own edges, measured
// here, and cut inside its torn border, so it can fill the screen.
//   node tools/cover.mjs  ->  public/cover/1838.webp
// Run it again only if the plan's tiles change (npm run plan).
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

const KEY = '1838', WIDTH = 2000, STEP = 900, INSET = 0.03; // (STEP: pixels per tile while putting together; INSET: the torn border cut away, a share of each side)
const plan = JSON.parse(readFileSync('public/plan/plans.json', 'utf8')).plans.find((p) => p.key === KEY);
const tiles = plan.tiles.map(([c, r]) => [c, r]);
const c0 = Math.min(...tiles.map((t) => t[0])), r0 = Math.min(...tiles.map((t) => t[1]));
const cols = Math.max(...tiles.map((t) => t[0])) - c0 + 1, rows = Math.max(...tiles.map((t) => t[1])) - r0 + 1;
const parts = await Promise.all(tiles.map(async ([c, r]) => ({ input: await sharp(`public/plan/${KEY}/${c}-${r}.webp`).resize(STEP, STEP).toBuffer(), left: (c - c0) * STEP, top: (r - r0) * STEP })));
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const whole = await sharp(await sharp({ create: { width: cols * STEP, height: rows * STEP, channels: 4, background: clear } }).composite(parts).png().toBuffer()).trim().png().toBuffer();

// the sheet's corners, where it first shows from the top and from the right: the angle of its upper edge
const { data, info } = await sharp(whole).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, solid = (x, y) => data[(y * W + x) * 4 + 3] > 128;
const first = (outer, inner, at) => { for (const i of outer) for (const j of inner) if (solid(...at(i, j))) return at(i, j); return null; };
const span = (n, back = false) => (back ? [...Array(n).keys()].reverse() : [...Array(n).keys()]);
const top = first(span(H), span(W), (y, x) => [x, y]), right = first(span(W, true), span(H), (x, y) => [x, y]);
const angle = (Math.atan2(right[1] - top[1], right[0] - top[0]) * 180) / Math.PI;

const upright = await sharp(await sharp(whole).rotate(-angle, { background: clear }).png().toBuffer()).trim().png().toBuffer();
const m = await sharp(upright).metadata();
const cut = { left: Math.round(m.width * INSET), top: Math.round(m.height * INSET), width: Math.round(m.width * (1 - 2 * INSET)), height: Math.round(m.height * (1 - 2 * INSET)) };
mkdirSync('public/cover', { recursive: true });
const out = `public/cover/${KEY}.webp`;
await sharp(upright).extract(cut).flatten({ background: '#e9dfc4' }).resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: 70 }).toFile(out);
const done = await sharp(out).metadata();
console.log(`${out}: the sheet turned ${(-angle).toFixed(1)}°, ${done.width} × ${done.height}, ${(statSync(out).size / 1024).toFixed(0)} KB (from ${tiles.length} tiles)`);
