// The stop of the timeline that lies ahead: what the city's own plans say will stand in 2042, the year it gives for
// the last buildings of the new district of Dietenbach («2042 – Fertigstellung der letzten Gebäude des neuen
// Stadtteils», https://www.freiburg.de/pb/,Lde/2152314.html; Kleineschholz, in the Stühlinger, is to be finished
// in 2033: «2033 – Die Arbeiten am neuen Quartier sind abgeschlossen», https://www.freiburg.de/pb/,Lde/1417623.html).
//   node tools/future.mjs  -> sources/future/…             (what was downloaded, once; --refresh asks again)
//                             public/data/future.json      { year, blocks: [{ of, ring: [[x, z], …], height }],
//                                                            outline: [[x, z], …], streets: [{ width, pts }],
//                                                            counts, source }
// NOTHING HERE IS A BUILDING THAT EXISTS, and none is a design. What is drawn is planning law:
//   * Dietenbach, first phase («Am Frohnholz», development plan 6-175): the city's own 3D model of the largest
//     volumes that plan allows — 204 flat-roofed blocks, each with its height above the ground (`GBH_abs`). The city:
//     «Die maximalen Baukörper entsprechen nicht zwingend der später ausgeführten Bebauung, sondern stellen lediglich
//     das gültige Planungsrecht dar.» Catalogue record 78e9d799-6d12-45f7-9fc4-d8b6fa8859ca.
//   * Kleineschholz (development plan 5-121, in force since 3 February 2024): the 30 areas that may be built on
//     («überbaubare Grundstücksflächen»), each with its compulsory number of storeys and its height, from the city's
//     XPlanung service. A real house will be smaller than its area, or shaped differently.
//   * the rest of Dietenbach: no open geometry. Only the outline of the building site as OpenStreetMap maps it
//     (way 1415204558, landuse=construction, «Stadtteil Dietenbach») is kept, to draw on the ground.
// ASSUMED, and said to the reader: that each block fills its area up to the height the plan gives; flat roofs in
// Kleineschholz (its plan data names no roof form); for the one area of Kleineschholz without a height, 2.1 m plus
// 3.1 m a storey (what the plan's own pairs give: 4 storeys 14.5 m, 5 storeys 17.6 m, 6 storeys 20.7 m), and for one
// without a number of storeys, nothing: it is left out; that today's buildings still stand in 2042, but for those
// a planned block is drawn over (src/city.js).
// Licence of the city's data: Datenlizenz Deutschland – Namensnennung – Version 2.0, «Datengrundlage: Stadt
// Freiburg, www.freiburg.de». The outline: © OpenStreetMap contributors, ODbL.
// Three requests, one at a time, 2.6 s apart, with a generic User-Agent and no personal data.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { toWorld } from '../src/geo.js';

const USER_AGENT = 'historic-maps/1.0 (viewer of old city maps)', DIR = 'sources/future';
const SOURCES = {
  dietenbach: { file: 'dietenbach-first-phase.gml', url: 'https://geoportal.freiburg.de/stadtmodell/20260224_Dietenbach_3D_Modell.gml' },
  // (the buildable areas of every plan that touches this box; those of plan 5-121 are picked out below)
  kleineschholz: { file: 'kleineschholz-buildable.json', url: 'https://xplanung.freiburg.de/xplan-services-wfs-syn/services/xplansynwfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=xplan:BP_UeberbaubareGrundstuecksFlaeche&outputFormat=application/geo%2Bjson&bbox=48.0000,7.8250,48.0045,7.8335,urn:ogc:def:crs:EPSG::4326' },
  outline: { file: 'dietenbach-site.json', url: 'https://overpass-api.de/api/interpreter', body: 'data=' + encodeURIComponent('[out:json][timeout:60];way(1415204558);out geom;') },
};
mkdirSync(DIR, { recursive: true });
let last = 0;
for (const s of Object.values(SOURCES)) {
  const file = `${DIR}/${s.file}`;
  if (existsSync(file) && !process.argv.includes('--refresh')) continue;
  const wait = last + 2600 - Date.now(); if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const res = await fetch(s.url, { method: s.body ? 'POST' : 'GET', body: s.body, headers: { 'User-Agent': USER_AGENT, ...(s.body && { 'Content-Type': 'application/x-www-form-urlencoded' }) }, signal: AbortSignal.timeout(120_000) });
  last = Date.now();
  // (the outline is the one thing asked of the busy Overpass server: without it the blocks are still written, the
  //  outline left empty, and the next run asks again)
  if (!res.ok && s === SOURCES.outline) { console.warn(`${s.url}: HTTP ${res.status} — the outline of the site is missing for now: run this again later`); continue; }
  if (!res.ok) { console.error(`${s.url}: HTTP ${res.status} — nothing was changed`); process.exit(1); }
  writeFileSync(file, Buffer.from(await res.arrayBuffer())); console.log('downloaded', file);
}

// ETRS89 / UTM zone 32N (EPSG:25832, what the 3D model is in) to latitude and longitude: the usual series
// (Karney / Krüger, to the third order — a millimetre at this size)
function fromUtm32(E, N) {
  const a = 6378137, f = 1 / 298.257222101, k0 = 0.9996, n = f / (2 - f), A = (a / (1 + n)) * (1 + n * n / 4 + n ** 4 / 64);
  const xi = N / (k0 * A), eta = (E - 500000) / (k0 * A);
  const b = [n / 2 - (2 / 3) * n * n + (37 / 96) * n ** 3, (1 / 48) * n * n + (1 / 15) * n ** 3, (17 / 480) * n ** 3];
  let x = xi, e = eta;
  b.forEach((bj, i) => { const j = i + 1; x -= bj * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta); e -= bj * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta); });
  const chi = Math.asin(Math.sin(x) / Math.cosh(e));
  const d = [2 * n - (2 / 3) * n * n - 2 * n ** 3, (7 / 3) * n * n - (8 / 5) * n ** 3, (56 / 15) * n ** 3];
  let lat = chi; d.forEach((dj, i) => { lat += dj * Math.sin(2 * (i + 1) * chi); });
  return [(lat * 180) / Math.PI, 9 + (Math.atan2(Math.sinh(e), Math.cos(x)) * 180) / Math.PI];
}
const cm = (v) => Math.round(v * 100) / 100;
const ringOf = (latlons) => { const r = latlons.map(([lat, lon]) => toWorld(lat, lon).map(cm)); if (r.length > 1 && r[0][0] === r.at(-1)[0] && r[0][1] === r.at(-1)[1]) r.pop(); return r; };

const blocks = [], left = [];
// Dietenbach: each building of the model has one flat roof; its outline and the height the model gives
const gml = readFileSync(`${DIR}/${SOURCES.dietenbach.file}`, 'utf8');
for (const b of gml.split('<bldg:Building ').slice(1)) {
  const height = Number(b.match(/name="GBH_abs">\s*<gen:value>([\d.]+)</)?.[1]), roof = b.match(/<bldg:RoofSurface[\s\S]*?<gml:posList[^>]*>([^<]+)</)?.[1];
  if (!(height > 0) || !roof) { left.push(`Dietenbach ${b.match(/^gml:id="([^"]+)"/)?.[1]}`); continue; }
  const v = roof.trim().split(/\s+/).map(Number), pts = [];
  for (let i = 0; i + 2 < v.length; i += 3) pts.push(fromUtm32(v[i], v[i + 1]));
  blocks.push({ of: 'dietenbach', ring: ringOf(pts), height });
}
// Kleineschholz: the buildable areas of plan 5-121
const areas = JSON.parse(readFileSync(`${DIR}/${SOURCES.kleineschholz.file}`, 'utf8')).features.filter((f) => f.properties.xpInternalId === '5-121');
for (const f of areas) {
  const p = f.properties, storeys = Number(p.Zzwingend ?? p.Z) || 0, name = `Kleineschholz ${p.gliederung2 ?? p.gliederung1 ?? '?'}`;
  const given = [...String(p.hoehenangabe ?? '').matchAll(/Höhe(?: Max)?: ([\d.]+)/g)].map((m) => Number(m[1]));
  const height = given.length ? Math.max(...given) : storeys ? 2.1 + 3.1 * storeys : 0;
  if (!height || f.geometry.type !== 'Polygon') { left.push(name); continue; }
  blocks.push({ of: 'kleineschholz', ring: ringOf(f.geometry.coordinates[0].map(([lon, lat]) => [lat, lon])), height: cm(height), ...(!given.length && { assumedHeight: true }) });
}
const site = existsSync(`${DIR}/${SOURCES.outline.file}`) ? JSON.parse(readFileSync(`${DIR}/${SOURCES.outline.file}`, 'utf8')).elements.find((e) => e.id === 1415204558) : null;
const outline = site?.geometry ? ringOf(site.geometry.map((p) => [p.lat, p.lon])) : [];

// The streets of the two districts: the ones OpenStreetMap maps as under construction (highway=construction, in the
// extract tools/osm.mjs keeps: sources/osm/streets.json) inside the outline of Dietenbach's site or within 80 m of
// a block of Kleineschholz. They are where the streets are being laid out today, not a plan of all of them.
const WIDTH = { residential: 7, living_street: 6, pedestrian: 6, footway: 2.5, path: 2.5, steps: 2 }; // (metres: ASSUMED, as for the city's streets)
const within = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
const near = blocks.filter((b) => b.of === 'kleineschholz').flatMap((b) => b.ring);
const streets = [];
if (existsSync('sources/osm/streets.json')) for (const e of JSON.parse(readFileSync('sources/osm/streets.json', 'utf8')).elements) {
  if (e.tags?.highway !== 'construction' || !e.geometry?.length) continue;
  const pts = e.geometry.map((p) => toWorld(p.lat, p.lon).map(cm)), [mx, mz] = pts[Math.floor(pts.length / 2)];
  if ((outline.length > 3 && within(outline, mx, mz)) || near.some(([x, z]) => Math.hypot(x - mx, z - mz) < 80)) streets.push({ width: WIDTH[e.tags.construction] ?? 6, pts });
}

const counts = { dietenbach: blocks.filter((b) => b.of === 'dietenbach').length, kleineschholz: blocks.filter((b) => b.of === 'kleineschholz').length };
if (counts.dietenbach < 100 || counts.kleineschholz < 20) { console.error('too little came out of the downloads — nothing was written', counts, outline.length); process.exit(1); }
writeFileSync('public/data/future.json', JSON.stringify({ year: 2042, source: 'Datengrundlage: Stadt Freiburg, www.freiburg.de (Datenlizenz Deutschland – Namensnennung – Version 2.0); outline © OpenStreetMap contributors, ODbL', counts: { ...counts, streets: streets.length }, blocks, outline, streets }));
const xs = blocks.flatMap((b) => b.ring.map((p) => p[0]));
console.log(`public/data/future.json: ${counts.dietenbach} blocks of Dietenbach's first phase, ${counts.kleineschholz} of Kleineschholz${left.length ? `; left out: ${left.join(', ')}` : ''}; heights ${Math.min(...blocks.map((b) => b.height))}–${Math.max(...blocks.map((b) => b.height))} m; x from ${Math.round(Math.min(...xs))} to ${Math.round(Math.max(...xs))} m; site outline ${outline.length} points; ${streets.length} streets under construction`);
