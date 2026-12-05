// Downloads today's city from OpenStreetMap (Overpass API) inside BOUNDS (src/geo.js):
// buildings, building parts, streets, railways/tram, lifts (funiculars, cable cars), water, green areas, vineyards,
// cemeteries mapped as relations, squares and steps mapped as relations, the outlines of bridges, and trees.
//   node tools/osm.mjs            -> sources/osm/<layer>.json   (raw Overpass answers)
// A layer that is already on disk is not downloaded again; `node tools/osm.mjs --refresh` downloads them all again
// (then: npm run city, npm run ages, and every npm run check — a mapper may have changed an outline).
// Data © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright).
//
// Manners: one request at a time, at least 2.5 s apart, with a generic User-Agent and no personal data.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { BOUNDS } from '../src/geo.js';

// (the main public server, and two public mirrors of it for when it is too busy to answer)
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
const USER_AGENT = 'historic-maps/1.0 (viewer of old city maps)';
const OUT = 'sources/osm';
// (each layer as it arrives, set aside until all of them are there: a refresh that gives up half way — the public
// servers often fail for an hour — keeps what it got, and the next run takes it from here for six hours)
const WAITING = `${OUT}/waiting`;
const bbox = `${BOUNDS.south},${BOUNDS.west},${BOUNDS.north},${BOUNDS.east}`;

const LAYERS = {
  buildings: '(way["building"];relation["building"];);',
  parts: '(way["building:part"];relation["building:part"];);',
  streets: 'way["highway"];',
  rail: 'way["railway"~"^(rail|tram|light_rail)$"];',
  // (what climbs the hills apart from roads and rails: the Schlossbergbahn, an inclined lift, and the Schauinsland's
  // gondolas; with the stations and anything named after it)
  lifts: '(way["railway"~"^(funicular|incline|inclined_lift)$"];way["aerialway"];way["name"~"Schlossbergbahn"];node["name"~"Schlossbergbahn"];);',
  water: '(way["waterway"];way["natural"="water"];relation["natural"="water"];);',
  trees: '(node["natural"="tree"];way["natural"="tree_row"];);',
  // (the vineyards apart: the big one on the Schlossberg is a relation, and the green layer only asks for ways)
  vineyards: '(way["landuse"="vineyard"];relation["landuse"="vineyard"];);',
  green: '(way["leisure"~"^(park|garden|playground)$"];way["landuse"~"^(grass|forest|meadow|cemetery|vineyard)$"];way["natural"~"^(wood|scrub)$"];relation["leisure"="park"];relation["landuse"~"^(grass|forest)$"];);',
  // (the cemeteries mapped as relations — the Hauptfriedhof is one —, which the green layer does not ask for)
  cemeteries: 'relation["landuse"="cemetery"];',
  // (the squares and flights of steps mapped as relations — the Augustinerplatz and its steps are —, which the
  // streets layer, ways only, does not have; added 4 December 2026, for PLACE_AREAS)
  squares: '(relation["highway"="pedestrian"]["area"="yes"];relation["area:highway"];);',
  // (the outlines of bridges, man_made=bridge — the streets layer has only the roads over them; added 5 December
  // 2026, for PLACE_AREAS: the Kronenbrücke and the Schwabentorbrücke)
  bridges: '(way["man_made"="bridge"];relation["man_made"="bridge"];);',
};

const REFRESH = process.argv.includes('--refresh'); // (download every layer again, over the one on disk)
mkdirSync(WAITING, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let first = true;
const fresh = []; // (written only when every layer asked for has arrived)
for (const [name, filter] of Object.entries(LAYERS)) {
  const file = `${OUT}/${name}.json`;
  if (existsSync(file) && !REFRESH) { console.log(`${name}: already on disk`); continue; }
  // (with --refresh, a layer of this very area fetched in the last six hours is kept: on disk, or set aside by a
  // refresh that gave up half way, which then does not start from nothing)
  if (existsSync(file)) {
    try {
      const had = JSON.parse(readFileSync(file, 'utf8'));
      if (had.bbox === bbox && Date.now() - Date.parse(had.osm3s?.timestamp_osm_base) < 6 * 3_600_000) { console.log(`${name}: fresh on disk`); continue; }
    } catch { /* not readable: fetch it */ }
  }
  const aside = `${WAITING}/${name}.json`;
  if (existsSync(aside)) {
    try {
      const text = readFileSync(aside, 'utf8'), had = JSON.parse(text);
      if (had.bbox === bbox && Date.now() - Date.parse(had.osm3s?.timestamp_osm_base) < 6 * 3_600_000) { fresh.push([file, text]); console.log(`${name}: set aside by the last try, ${had.elements?.length ?? 0} elements`); continue; }
    } catch { /* not readable: fetch it */ }
  }
  if (!first) await wait(2600);
  first = false;
  const query = `[out:json][timeout:120][bbox:${bbox}];${filter}out geom;`;
  let text;
  // The public servers are often busy (429/502/504) or drop the line: try each in turn, waiting longer each time.
  for (let attempt = 1; ; attempt++) {
    let why;
    try {
      const res = await fetch(ENDPOINTS[(attempt - 1) % ENDPOINTS.length], {
        method: 'POST', signal: AbortSignal.timeout(90_000),
        headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(query),
      });
      if (res.ok) {
        text = await res.text();
        // (an answer cut short is not JSON: try again. And a mirror may serve the map of months ago — one did, and a
        // landmark lost its parts: every answer says how old its data is, and one older than two days is refused.)
        const age = (Date.now() - Date.parse(JSON.parse(text).osm3s?.timestamp_osm_base)) / 86_400_000;
        if (age < 2) break;
        why = `data ${Math.round(age)} days old`; text = null;
      } else why = `HTTP ${res.status}`;
    } catch (e) { why = e.cause?.code ?? e.name; }
    if (attempt === 15) { console.error(`${name}: ${why}, giving up — nothing on disk was changed (the layers that did arrive are set aside in ${WAITING}/ for six hours: run it again)`); process.exit(1); }
    console.log(`${name}: ${why}, retrying in ${attempt * 10} s`);
    await wait(Math.min(attempt, 6) * 10_000);
  }
  const n = JSON.parse(text).elements?.length ?? 0;
  const kept = JSON.stringify({ bbox, ...JSON.parse(text) }); // (with the area it is of)
  writeFileSync(`${WAITING}/${name}.json`, kept); fresh.push([file, kept]);
  console.log(`${name}: ${n} elements, ${(text.length / 1e6).toFixed(1)} MB`);
}
for (const [file, text] of fresh) writeFileSync(file, text);
rmSync(WAITING, { recursive: true, force: true }); // (all there: nothing left waiting)
