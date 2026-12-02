// The picture the page shows while it starts: the city's plan of 1838 — the oldest stop of the timeline — as the
// whole sheet, its title and its street index included, put together from that plan's tiles (public/plan/1838/,
// made by tools/plan.mjs from the city's scan; Datengrundlage: Stadt Freiburg, dl-de/by-2-0, credited on the page).
// Nothing is drawn: the tiles are laid side by side as they are, scaled down, and cut to the sheet.
//   node tools/cover.mjs  ->  public/cover/1838.webp   (with transparency where the sheet ends)
// Run it again only if the plan's tiles change (npm run plan).
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

const KEY = '1838', WIDTH = 1600;
const plan = JSON.parse(readFileSync('public/plan/plans.json', 'utf8')).plans.find((p) => p.key === KEY);
const tiles = plan.tiles.map(([c, r]) => [c, r]);
const c0 = Math.min(...tiles.map((t) => t[0])), r0 = Math.min(...tiles.map((t) => t[1]));
const cols = Math.max(...tiles.map((t) => t[0])) - c0 + 1, rows = Math.max(...tiles.map((t) => t[1])) - r0 + 1;
const { width: side } = await sharp(`public/plan/${KEY}/${tiles[0][0]}-${tiles[0][1]}.webp`).metadata();
const step = Math.round(WIDTH / cols * 1.5); // (a little larger than wanted: the empty margins are cut away below)
const parts = await Promise.all(tiles.map(async ([c, r]) => ({ input: await sharp(`public/plan/${KEY}/${c}-${r}.webp`).resize(step, step).toBuffer(), left: (c - c0) * step, top: (r - r0) * step })));
const whole = await sharp({ create: { width: cols * step, height: rows * step, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
mkdirSync('public/cover', { recursive: true });
const out = `public/cover/${KEY}.webp`;
await sharp(await sharp(whole).trim().toBuffer()).resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: 72, alphaQuality: 60 }).toFile(out);
const m = await sharp(out).metadata();
console.log(`${out}: ${m.width} × ${m.height}, ${(statSync(out).size / 1024).toFixed(0)} KB (from ${tiles.length} tiles of ${side} px)`);
