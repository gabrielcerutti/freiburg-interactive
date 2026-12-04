// Starts the viewer: the scene, the camera, the light, and then the ground, the city, the trees and the hand-made
// places; the switch between colour and ink, and picking a landmark (by its label or by clicking it).
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { buildGround } from './ground.js';
import { createTimeline, planLabel } from './timeline.js';
import { loadTileIndex, streamCity, lighten, TODAY, FUTURE } from './city.js';
import { createLoading, readCounted } from './loading.js';
import { FOG } from './geo.js';
import { AHEAD, aheadNote, buildOutline, buildStreets } from './future.js';
import { Mesher, addRuin } from './buildings.js';
import { buildTrees } from './trees.js';
import { buildArea } from './area.js';
import { groundFor, startPlace } from './kit.js';
import { PLACES } from './places/index.js';
import { createLabels, showCard } from './labels.js';
import { LOOK, STOP, INK, lookMaterial, riseDepthMaterial, riseLines, setLightFull } from './look.js';
import { loadTerrain } from './terrain.js';
import { buildSky, SKY } from './sky.js';
import { createSearch } from './search.js';
import { createLandmarkList } from './landmarks.js';
import { t, num, cap, translatePage, languageChoice, translatePlaces } from './i18n.js';

const app = document.getElementById('app'), status = document.getElementById('status');
translatePage(); // (the words of index.html, in the language shown: src/i18n.js)
languageChoice(document.getElementById('lang-button'), document.getElementById('languages'));
await translatePlaces(PLACES).catch((e) => console.warn("the landmarks' translations did not load:", e)); // (their names, cards and captions; English if they cannot)

// -------------------------------------------------------------------------------------------------------- the scene
// Without WebGL there is nothing to show. A browser turns it off when its graphics process has crashed a few times
// (or when hardware acceleration is switched off): say so, instead of "Loading…" for ever.
if (!document.createElement('canvas').getContext('webgl2')) {
  window.failed(t('fail.webgl'));
  throw new Error('WebGL 2 is not available');
}
// For measuring (tools/pace.mjs --without): the page can be opened without some of its parts — ?without=city,
// outlines,trees,shadows,sharp (the sharp tiles of ground near the camera) — to see what each costs in memory;
// memory given back later is not returned to the system, so a part has to be left out from the start.
const WITHOUT = new Set((new URLSearchParams(location.search).get('without') ?? '').split(',').filter(Boolean));
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.domElement.addEventListener('webglcontextlost', () => {
  status.hidden = false; status.classList.remove('failed');
  window.failed(t('fail.lost'));
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = !WITHOUT.has('shadows'); renderer.shadowMap.type = THREE.PCFShadowMap;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
// the sky (src/sky.js): blue overhead, haze at the horizon; the fog is that haze, so the far city fades into it
scene.background = SKY.haze.clone(); scene.fog = new THREE.Fog(SKY.haze.clone(), FOG.near, FOG.far); // (the map is 11.6 km wide: far enough to see most of it at once, not all)
const sky = buildSky(); scene.add(sky);

const camera = new THREE.PerspectiveCamera(40, 1, 2, 8000);
camera.position.set(-330, 260, 380);
const controls = new MapControls(camera, renderer.domElement);
controls.target.set(-20, 25, 0);
controls.enableDamping = true; controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.47; controls.minDistance = 25; controls.maxDistance = 3400;
controls.screenSpacePanning = false;

// The light is an illustration choice, not data: a late-morning sun from the south-south-east, fairly low, so the
// view from the south-west sees both lit and shaded faces and long shadows; and a soft sky.
const hemi = new THREE.HemisphereLight('#fbf6ea', '#8f8572', 1.0);
const sun = new THREE.DirectionalLight('#fff3dc', 3.0);
sun.position.set(300, 520, 700); sun.target.position.set(0, 0, 0);
Object.assign(sun.shadow.camera, { left: -950, right: 950, top: 950, bottom: -950, near: 10, far: 3200 });
sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
sun.castShadow = true;
scene.add(hemi, sun, sun.target);
// how bright a sunlit roof comes out (for the hatching in src/look.js): Lambert is irradiance × albedo / π
{
  const l = (c) => c.r * 0.299 + c.g * 0.587 + c.b * 0.114, up = sun.position.clone().normalize().y;
  setLightFull((sun.intensity * l(sun.color) * up + hemi.intensity * l(hemi.color)) / Math.PI);
}

// The shadows follow the view: the shadow map covers the part of the city in sight — a small area when the camera is
// near (crisp shadows), a wide one when it is far — and moves in whole texels, so the shadows do not crawl.
const sunDir = sun.position.clone().normalize(), sunRight = new THREE.Vector3(0, 1, 0).cross(sunDir).normalize(), sunUp = sunDir.clone().cross(sunRight);
let shadowHalf = 0;
function aimSun() {
  const want = THREE.MathUtils.clamp(camera.position.distanceTo(controls.target) * 1.15, 220, 1100);
  const half = 220 * 1.3 ** Math.round(Math.log(want / 220) / Math.log(1.3)); // (in steps, so it does not change with every bit of zoom)
  const cam = sun.shadow.camera;
  if (half !== shadowHalf) { shadowHalf = half; cam.left = cam.bottom = -half; cam.right = cam.top = half; cam.updateProjectionMatrix(); }
  const texel = (2 * half) / sun.shadow.mapSize.x, c = controls.target;
  const a = c.dot(sunRight), b = c.dot(sunUp);
  sun.target.position.copy(c).addScaledVector(sunRight, Math.round(a / texel) * texel - a).addScaledVector(sunUp, Math.round(b / texel) * texel - b);
  sun.position.copy(sun.target.position).addScaledVector(sunDir, 1500);
  sun.target.updateMatrixWorld();
}

// ink outlines on the edges of every solid, with a real width: fine in colour, firm in ink
const edgeMaterial = new LineMaterial({ color: INK.getHex(), linewidth: 1, transparent: true, opacity: 0.25, fog: true });
const outline = (mesh) => {
  const lines = new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(new THREE.EdgesGeometry(mesh.geometry, 28)), edgeMaterial);
  lines.raycast = () => {}; mesh.add(lines);
};
// the city's outlines rise and sink with its buildings as the timeline moves (src/look.js)
const cityEdgeMaterial = riseLines(new LineMaterial({ color: INK.getHex(), linewidth: 1, transparent: true, opacity: 0.25, fog: true }));
const outlineCity = (mesh) => {
  const { positions, whens } = mesh.userData.edges, geo = new LineSegmentsGeometry().setPositions(positions);
  geo.setAttribute('instanceWhen', new THREE.InstancedBufferAttribute(whens, 2));
  const lines = new LineSegments2(geo, cityEdgeMaterial);
  if (!whens.length) { delete mesh.userData.edges; return; }
  geo.boundingSphere = mesh.geometry.boundingSphere.clone(); geo.boundingBox = new THREE.Box3().setFromBufferAttribute(mesh.geometry.attributes.position); // (its building's: the lines never leave it)
  lighten(geo);
  lines.raycast = () => {}; mesh.add(lines); delete mesh.userData.edges;
};

// ----------------------------------------------------------------------------------------------- the card and labels
const card = document.getElementById('card');
const placeMeshes = []; let selected = null, flight = null;
let landmarkList = null; // (the «Landmarks» list: made once the places are built, see below)
const panelRects = { list: [], stale: true }; // (where the panels are on screen: see measurePanels)
/** a panel that scrolls fades out at its foot while there is more below (class `more`, src/style.css) */
function fadeWhenMore(el) {
  if (!el) return;
  const check = () => el.classList.toggle('more', el.scrollTop + el.clientHeight < el.scrollHeight - 4);
  el.addEventListener('scroll', check, { passive: true });
  el.addEventListener('load', check, true); // (a photo arrived: the text grew)
  new ResizeObserver(check).observe(el);
  check();
}
function select(entry) {
  for (const p of placeMeshes) p.target = p === entry ? 1 : 0;
  selected = entry;
  landmarkList?.mark(entry);
  if (!entry) { card.hidden = true; return; }
  showCard(card, entry.place);
  fadeWhenMore(card.querySelector('.body'));
  card.querySelector('.close').onclick = () => select(null);
  const [x, y, z] = entry.labelAt, g = terrain.heightAt(x, z);
  // (far enough to see all of it: a tower is tall, a stadium is wide)
  entry.mesh.geometry.boundingSphere ?? entry.mesh.geometry.computeBoundingSphere();
  // (a place that is mostly land, src/area.js: all of its ground in view, from the middle of it)
  const land = entry.area?.mesh.geometry.boundingSphere;
  if (land) { flyTo(land.center.x, land.center.y, land.center.z, Math.max(160, land.radius * 2.2)); return; }
  flyTo(x, g + Math.min((y - g) * 0.4, 45), z, Math.max(160, (y - g) * 2.4, entry.mesh.geometry.boundingSphere.radius * 2.2));
}
/** the camera goes to look at a point from `distance` metres, keeping the side it is looking from */
function flyTo(x, y, z, distance) {
  const target = new THREE.Vector3(x, y, z), offset = camera.position.clone().sub(controls.target).setLength(distance);
  flight = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: target.clone().add(offset), toT: target };
}
const labels = createLabels(document.getElementById('labels'), camera, { onPick: (entry, at) => (entry ? select(entry) : flyTo(at[0], at[1] - 8, at[2], 230)) });

// --------------------------------------------------------------------------------------------------------- the data
// What the page is doing while it starts, with a bar (src/loading.js); the controls and the labels wait for the end.
const loading = createLoading(status);
// (a step that keeps the page busy for a moment: the line is drawn before it starts — a timer too, as a tab in the
// background draws no frames)
const shown = () => new Promise((r) => { requestAnimationFrame(() => setTimeout(r, 0)); setTimeout(r, 60); });
// The first view: the plan of 1838 on paper (#cover in index.html, tools/cover.mjs) while the map's files arrive;
// then the ground, drawn as soon as it is laid (streets, water, woods), fading in over the sheet; the buildings and the
// landmarks wait under it and rise out of it together once all in sight are there — as when a year is picked, from a
// stop at which nothing stands (EMPTY). (Chosen on 2 December 2026 after a trial of each half on its own.)
const EMPTY = 15;
controls.enabled = false; // (nothing to move about yet; the loop wakes it, with the city)
/** a still frame of what is there so far: the loop only starts once everything is */
let previewed = 0;
function preview() {
  resize(); sky.position.copy(camera.position); aimSun();
  ground.update(controls.target, camera.position.distanceTo(controls.target)); // (its sharp tiles near the camera)
  renderer.render(scene, camera); previewed = performance.now();
  document.body.classList.add('drawn'); // (the view fades in over the sheet of 1838 from here: src/style.css)
}
loading.say(t('loading.map'), 0);
const tileIndex = await loadTileIndex(import.meta.env.BASE_URL).catch((e) => { window.failed(e.message); throw e; });
// The city's tiles in sight start coming at once (src/city.js), while the map's own files arrive and the ground is laid.
const cityLook = { solid: lookMaterial({ rise: true }), open: lookMaterial({ rise: true }), depth: riseDepthMaterial() };
cityLook.open.side = THREE.DoubleSide; // (the ruins: walls with no roof, seen from inside too)
cityLook.open.shadowSide = THREE.FrontSide; // (and a single skin must not shade its own sunlit inside: it came out speckled)
const city = streamCity(import.meta.env.BASE_URL, tileIndex, cityLook, { onMesh: WITHOUT.has('outlines') ? (mesh) => { delete mesh.userData.edges; } : outlineCity });
scene.add(city.group);
STOP.uStop.value.set(EMPTY, EMPTY, 1); city.showStops(EMPTY, EMPTY); // (under the ground until the end)
if (WITHOUT.has('city')) Object.assign(city, { update: () => {}, ready: async () => {}, busy: () => false });
city.update(camera.position);
// (the map's files, counted as they come: their sizes are in the tiles' index, tools/tiles.mjs)
const expected = (tileIndex.sizes?.['data/city.json'] ?? 0) + (tileIndex.sizes?.['data/terrain.bin'] ?? 0);
let arrived = 0;
const counted = (r) => readCounted(r, (n) => { arrived += n; if (expected) loading.say(t('loading.map'), arrived / expected); });
const [data, terrain, ages, future] = await Promise.all([
  fetch(`${import.meta.env.BASE_URL}data/city.json`).then(counted).then((b) => JSON.parse(new TextDecoder().decode(b))),
  loadTerrain(import.meta.env.BASE_URL, counted),
  // which buildings stood at each stop of the timeline (read off the old plans; without the file, all of them always)
  fetch(`${import.meta.env.BASE_URL}data/ages.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
  fetch(`${import.meta.env.BASE_URL}data/future.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null), // (the stop ahead: tools/future.mjs)
]);

loading.say(t('loading.ground')); await shown();
const ground = buildGround(data, terrain);
scene.add(ground.group, ground.lines);
// What the note under the years says: what changed by that year, in a visitor's words. The numbers are counts of
// public/data/ages.json (which buildings each plan shows: an estimate, and the note says so), rounded to the ten; the
// landmarks are the hand-made places with a year of their own (PLACE.since, sourced in each file).
function yearNote(plan) {
  if (plan?.ahead) return aheadNote(future);
  const about = (v) => t('note.about', { n: num(Math.round(v / 10) * 10) }), estimate = ` <i>${t('note.estimate')}</i>`;
  if (!plan || !ages) return ages ? t('note.today', { total: num(ages.buildings) }) : t('note.todayPlain');
  const i = ages.stops.indexOf(plan.key); if (i < 0) return '';
  const year = (k) => Number(ages.stops[k]) || 1944.9, label = (k) => (ages.stops[k] === 'bomben' ? t('plan.long.bomben') : ages.stops[k]);
  const lost = ages.lostCounts?.[i] ?? 0, ruins = ages.ruins?.[i] ?? 0, more = i ? ages.counts[i] - ages.counts[i - 1] : 0;
  const total = num(ages.buildings), text = [];
  if (ruins) text.push(t('note.ruins', { ruins: cap(about(ruins)), standing: about(ages.counts[i] + lost) }));
  else if (!i) text.push(t('note.first', { year: label(i), count: cap(about(ages.counts[i])), total }));
  else if (more > 0) text.push(t('note.more', { year: label(i), more: cap(about(more)), before: label(i - 1), count: about(ages.counts[i]), total }));
  else text.push(t('note.same', { year: label(i), count: cap(about(ages.counts[i])), total }));
  if (lost && !ruins) text.push(t('note.gone', { n: about(lost) }));
  const fresh = PLACES.map((p) => p.PLACE).filter((p) => p.since > (i ? year(i - 1) : -Infinity) && p.since <= year(i) && i).sort((a, b) => a.since - b.since);
  if (fresh.length) text.push(t('note.new', { list: fresh.map((p) => `${p.name} (${p.since})`).join(', ') }));
  const left = i ? PLACES.map((p) => p.PLACE).filter((p) => p.until > year(i - 1) && p.until <= year(i) && !(p.war?.state === 'ruin' && year(i - 1) >= 1944.9)) : [];
  if (left.length && !ruins) text.push(t('note.left', { before: label(i - 1), list: left.map((p) => `${p.name} (${p.until})`).join(', ') }));
  // (what the raid did to the landmarks: each place's file says, with its source)
  const fate = (state, at) => PLACES.map((p) => p.PLACE).filter((p) => p.war?.state === state && !(p.since > at) && !(p.until <= at) && (state !== 'ruin' || at < (p.war.rebuilt ?? 1945))).map((p) => p.name).join(', ');
  if (ruins) {
    const fates = [['ruin', 'note.ruin'], ['damaged', 'note.damaged'], ['spared', 'note.spared']].map(([state, key]) => fate(state, year(i)) && t(key, { list: fate(state, year(i)) })).filter(Boolean);
    if (fates.length) text.push(t('note.fates', { list: fates.join('; ') }));
  } else if (year(i) > 1945 && fate('ruin', year(i))) text.push(t('note.stillRuins', { list: fate('ruin', year(i)) }));
  return text.join(' ') + estimate;
}

// the timeline: an old plan on the ground for each year (it has its own streams, and for long no tram: the ribbons go)
// and the buildings that stood then, as far as the plans tell — they rise and sink as the year changes (see the loop)
const timeline = createTimeline(document.getElementById('timeline'), ground, import.meta.env.BASE_URL, {
  onChange: (plan) => {
    ground.lines.visible = !plan || Boolean(plan.ahead);
    for (const o of [aheadOutline, aheadStreets]) if (o) o.visible = Boolean(plan?.ahead);
    const i = plan && ages ? ages.stops.indexOf(plan.key) : -1, to = plan?.ahead ? FUTURE : i < 0 ? TODAY : i, s = STOP.uStop.value;
    if (to !== s.y) s.set(s.z >= 0.5 ? s.y : s.x, to, 0); // (from where it is — or was, if it had barely started — to the new stop)
    city.showStops(s.x, s.y);
    // the hand-made places that say since when they stand (PLACE.since) are not there before
    const year = plan?.ahead ? plan.year : plan ? Number(plan.key) || 1944.9 : Number.MAX_VALUE; // (today: after any year, but before the «never» — Infinity — of a place that still stands)
    // (the damage map, "bomben", is of November 1944: 1944.9)
    for (const p of placeMeshes) { p.hidden = year < p.since || year >= p.until; // (not there yet, or gone by then)
      for (const q of p.periods ?? []) q.hidden = year < q.since || year >= q.until; // (and so each of its pieces of some years)
      if (p.ruin) p.ruined = year >= 1944.9 && year < p.ruinUntil; }
    if (selected?.hidden) select(null);
    document.getElementById('year-tag').textContent = plan ? planLabel(plan) : t('today'); // (what the panels, put away, leave in sight)
    landmarkList?.update(plan ? planLabel(plan) : null);
  },
  about: yearNote,
  ahead: future ? [AHEAD] : [],
});
const aheadOutline = buildOutline(future, terrain), aheadStreets = buildStreets(future, terrain);
for (const o of [aheadOutline, aheadStreets]) if (o) scene.add(o);
// the paper beyond the map, well below the lowest ground so the two never fight over the same pixels
const low = terrain.min;
const under = new THREE.Mesh(new THREE.PlaneGeometry(20000, 20000).rotateX(-Math.PI / 2).translate(0, low - 6, 0), lookMaterial({ vertexColors: false }));
under.material.color.set('#e3dccb'); scene.add(under);
preview(); // (the ground, as soon as it is laid)

// (the city comes in tiles prepared ahead, tools/tiles.mjs, the ones the camera can see: made above, src/city.js)
const trees = WITHOUT.has('trees') ? { group: new THREE.Group(), update: () => {}, count: 0, inWoods: 0 } : buildTrees(data, terrain); scene.add(trees.group);
trees.update(camera.position);
console.info('city', city.stats, 'trees', trees.count, 'of them in woods', trees.inWoods);

// (a ruin's walls are a single skin: drawn from both sides, and not shading their own sunlit inside)
const ruinLook = () => { const m = lookMaterial(); m.side = THREE.DoubleSide; m.shadowSide = THREE.FrontSide; return m; };
preview(); // (and the trees on it)
loading.say(t('loading.landmarks')); await shown();
for (const place of PLACES) {
  const kit = startPlace();
  try {
    const parts = data.buildings.filter((b) => b.place === place.PLACE.key);
    // the whole place stands on the lowest ground under it (one lift for all its pieces, so they stay together)
    // (a place that is gone stands on the footprint it gives; a square with no building, on its ground, PLACE_AREAS;
    // one with none of these, at its anchor)
    const under = (parts.length ? parts : place.PLACE.footprint ?? data.areas?.filter((a) => a.place === place.PLACE.key) ?? []).flatMap((b) => b.rings[0]);
    const ground = groundFor(terrain, under);
    const { anchor, top } = place.build(kit, parts, data, ground);
    const mesh = new THREE.Mesh(kit.mesher.toGeometry(), lookMaterial());
    mesh.castShadow = mesh.receiveShadow = true; mesh.name = place.PLACE.key;
    const lift = (under.length ? ground.lift : terrain.heightAt(anchor[0], anchor[1]) - 0.3);
    mesh.position.y = lift;
    outline(mesh); scene.add(mesh);
    mesh.visible = false; // (it rises with the city, at the end: the loop)
    const entry = { place: place.PLACE, mesh, labelAt: [anchor[0], lift + top + 6, anchor[1]], target: 0, since: place.PLACE.since ?? -Infinity, until: place.PLACE.until ?? Infinity, hidden: place.PLACE.until != null, rise: 0 }; // (all rise at the end, with the city; one gone by today stays down)
    mesh.userData.entry = entry; placeMeshes.push(entry);
    // the pieces that stood only in some years (kit.during): inside the place, sharing its lift and its look, each
    // coming and going with the year as a whole place does (at first: today)
    entry.periods = kit.periods.map(({ since, until, mesher }) => {
      const m = new THREE.Mesh(mesher.toGeometry(), mesh.material); m.castShadow = m.receiveShadow = true;
      outline(m); m.userData.entry = entry; mesh.add(m);
      const hidden = Number.MAX_VALUE >= until; return { since, until, mesh: m, hidden, rise: 0 };
    });
    // A place the raid of 27 November 1944 left in ruins (PLACE.war, sourced in its file) has a second shape: the
    // shell of its outline, made like the city's ruins. It takes the place's place from that stop until the year it
    // stood again (`rebuilt`; where no source gives one, only at the stop of November 1944).
    const war = place.PLACE.war;
    // (a place that is gone has no outline in OSM: it gives the shell's footprint itself, PLACE.footprint)
    const shell = parts.length ? parts : place.PLACE.footprint ?? [];
    if (war?.state === 'ruin' && shell.length) {
      const m = new Mesher(); for (const b of shell) addRuin(m, b, { lift: 0 });
      const ruin = new THREE.Mesh(m.toGeometry(), ruinLook()); ruin.position.y = lift; ruin.castShadow = ruin.receiveShadow = true; ruin.visible = false;
      const lines = new LineSegments2(new LineSegmentsGeometry().setPositions(m.seg), edgeMaterial); lines.raycast = () => {}; ruin.add(lines);
      ruin.userData.entry = entry; scene.add(ruin);
      Object.assign(entry, { ruin, ruinRise: 0, ruined: false, ruinUntil: war.rebuilt ?? 1945 });
    }
    // the ground it covers, if it is mostly land (a cemetery, a park, a square: src/area.js)
    const area = buildArea((data.areas ?? []).filter((a) => a.place === place.PLACE.key), terrain);
    if (area) { area.mesh.userData.entry = entry; scene.add(area.mesh); entry.area = area; }
    labels.add(place.PLACE.name, entry.labelAt, entry);
    console.info(place.PLACE.key, kit.mesher.vertices + kit.periods.reduce((n, p) => n + p.mesher.vertices, 0), 'vertices');
  } catch (e) { console.warn(`could not build ${place.PLACE.key}:`, e); }
}
// Everything is built: what was only needed for building is let go. Of the buildings, the search still needs
// where each one stands (its outline) and which it is; the ground keeps the streets, the green and the water for
// its tiles.
data.buildings = data.buildings.map((b) => ({ id: b.id, group: b.group, place: b.place, type: b.type, rings: [b.rings[0]] }));
data.trees = null; if (ages) ages.lost = null;
// (nothing is shown before every tile in sight is there; the line goes with the first frame drawn: see the loop)
await city.ready(camera.position, (done, of) => {
  loading.say(t('loading.buildings'), of ? done / of : 1);
  if (performance.now() - previewed > 500) preview(); // (the ground's sharp tiles near the camera, as they come)
});
// (from the stop at which nothing stands to today — the loop moves it, and the city rises out of the ground)
STOP.uStop.value.set(EMPTY, TODAY, 0); city.showStops(EMPTY, TODAY);

// ------------------------------------------------------------------------------------- the list of landmarks
// Every place built, by district (public/data/districts.json: tools/landmark-candidates.mjs). A place that does not
// stand in the year shown takes the timeline to a year it did: today if it stands today, otherwise the latest stop it
// stands at whole (not in ruins), otherwise the latest at all.
const districts = await fetch(`${import.meta.env.BASE_URL}data/districts.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
async function goToPlace(entry) {
  const t = await timeline;
  if (entry.hidden && t) {
    const stops = [...t.plans.map((p) => ({ key: p.key, year: Number(p.key) || 1944.9 })), ...(future ? [{ key: AHEAD.key, year: AHEAD.year }] : [])];
    const stands = (y) => y >= entry.since && y < entry.until, whole = (y) => !(entry.ruin && y >= 1944.9 && y < entry.ruinUntil);
    const ok = stops.filter((s) => stands(s.year)).sort((a, b) => b.year - a.year);
    const stop = stands(Number.MAX_VALUE) ? { key: '' } : ok.find((s) => whole(s.year)) ?? ok[0];
    if (stop) t.show(stop.key); // (the places rise and sink as it changes: src/main.js, onChange)
  }
  select(entry);
  if (matchMedia('(max-width: 700px)').matches) landmarkList.open(false); // (on a phone the list covers the map)
}
landmarkList = createLandmarkList(document.getElementById('places'), document.getElementById('places-button'), placeMeshes, districts, {
  onPick: goToPlace,
  onOpen: () => { if (!panelsOn) setPanels(true); }, // (the list is one of the panels)
});
landmarkList.update('today'); landmarkList.mark(selected);
fadeWhenMore(document.querySelector('#places .list'));
// (the row of years, where it is wider than the screen — a phone: it scrolls sideways, and fades out at the edge where
// there are more years to swipe to — src/style.css)
timeline.then(() => {
  const row = document.querySelector('#timeline .years'); if (!row) return;
  const check = () => { row.classList.toggle('more-left', row.scrollLeft > 4); row.classList.toggle('more-right', row.scrollLeft + row.clientWidth < row.scrollWidth - 4); };
  row.addEventListener('scroll', check, { passive: true }); new ResizeObserver(check).observe(row); check();
});
// (how tall the years are, note and all: where they sit at the bottom, the left column ends above them — src/style.css)
const timelineEl = document.getElementById('timeline');
new ResizeObserver(() => document.documentElement.style.setProperty('--timeline-h', `${Math.ceil(timelineEl.getBoundingClientRect().height)}px`)).observe(timelineEl);
// (and how tall the title over the search is, and the year tag that stands in its place with «Panels» off: on a phone
// the card opens under them — src/style.css)
for (const [q, v] of [['.head', '--head-h'], ['#year-tag', '--tag-h']]) { const el = document.querySelector(q); new ResizeObserver(() => document.documentElement.style.setProperty(v, `${Math.ceil(el.getBoundingClientRect().height)}px`)).observe(el); }
// (where the panels are on screen, for the labels to keep out from under them: measured again only when one moves,
// opens or closes — not every frame)
const PANELS = ['.head', '#search-note', '#places', '#timeline', '#card', '#about', '#about-button', '#lang-button', '#languages', '#year-tag', '.tools'].map((q) => document.querySelector(q)).filter(Boolean);
function measurePanels() {
  panelRects.stale = false;
  panelRects.list = PANELS.filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden') // (shown: offsetParent will not do, they are fixed)
    .map((el) => el.getBoundingClientRect()).filter((r) => r.width && r.height);
}
const stalePanels = () => { panelRects.stale = true; };
const panelWatch = new ResizeObserver(stalePanels); for (const el of PANELS) panelWatch.observe(el);
const panelFlags = new MutationObserver(stalePanels); // (a panel shown or hidden; the body's looks: «Panels», the list)
for (const el of [document.body, ...PANELS]) panelFlags.observe(el, { attributes: true, attributeFilter: ['hidden', 'class'] });
addEventListener('resize', stalePanels);
document.body.addEventListener('transitionend', stalePanels); // (the panels fade away: «Panels»)
// (and how wide the buttons are: where the years share their row, they stop short of them — src/style.css)
const toolsEl = document.querySelector('.tools');
new ResizeObserver(() => document.documentElement.style.setProperty('--tools-w', `${Math.ceil(toolsEl.getBoundingClientRect().width)}px`)).observe(toolsEl);

// --------------------------------------------------------------------------------------- clicking on a landmark
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
const pickAt = (ev) => {
  const r = renderer.domElement.getBoundingClientRect();
  mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const hit = ray.intersectObjects(placeMeshes.filter((p) => !p.hidden).flatMap((p) => [...(p.ruined ? [p.ruin] : [p.mesh, ...(p.periods ?? []).filter((q) => q.mesh.visible).map((q) => q.mesh)]), ...(p.area ? [p.area.mesh] : [])]), false)[0];
  return hit?.object.userData.entry ?? null;
};
let down = null;
renderer.domElement.addEventListener('pointerdown', (ev) => { down = [ev.clientX, ev.clientY]; });
// (on the click, not on pointerup: a phone sends its tap as a click after the finger lifts, to whatever is under it by
// then — a card opened on pointerup lay there, and its first photo opened at once)
renderer.domElement.addEventListener('click', (ev) => {
  if (!down || Math.hypot(ev.clientX - down[0], ev.clientY - down[1]) > 5) return; // (a drag, not a click)
  const hit = pickAt(ev); if (hit) select(hit);
});
renderer.domElement.addEventListener('pointermove', (ev) => {
  if (ev.buttons) return;
  const hit = pickAt(ev);
  renderer.domElement.style.cursor = hit ? 'pointer' : '';
  for (const p of placeMeshes) p.hover = p === hit;
});

// ------------------------------------------------------------------------------------------- the address search
// A found address gets a red tag and the camera goes there. What is said about it comes from the same estimate as the
// timeline: since which plan a building shows on that spot (the spot, not necessarily the same house).
const insideRing = (ring, x, z) => { let inside = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside; } return inside; };
const toRing = (ring, x, z) => { let best = Infinity; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, az] = ring[j], [bx, bz] = ring[i], l = (bx - ax) ** 2 + (bz - az) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l)); best = Math.min(best, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az))); } return best; };
function buildingAt(x, z) {
  let near = null, d = 8; // (an address is often a point at the door: the nearest wall within 8 m counts)
  for (const b of data.buildings) {
    if (b.type === 'part' && !b.place) continue;
    if (insideRing(b.rings[0], x, z)) return b;
    const k = toRing(b.rings[0], x, z); if (k < d) { d = k; near = b; }
  }
  return near;
}
function spotNote(x, z) {
  const b = buildingAt(x, z);
  if (!b) return `<br>${t('spot.none')}`;
  const place = b.place && placeMeshes.find((p) => p.place.key === b.place);
  if (place) return `<br>${t('spot.place', { name: place.place.name })}`;
  if (!ages) return '';
  const when = ages.standing[b.group ?? b.id] ?? '1'.repeat(ages.stops.length); // (the file leaves out those standing at every stop)
  const label = (k) => (ages.stops[k] === 'bomben' ? t('plan.long.bomben') : ages.stops[k]), first = when.search(/[12]/);
  const text = first < 0 ? t('spot.newer', { year: label(when.length - 1) })
    : first === 0 ? t('spot.first', { year: label(0) })
    : t('spot.from', { year: label(first), before: label(first - 1) });
  return `<br>${text}${when.includes('2') ? ` ${t('spot.damaged')}` : ''}<small>${t('spot.estimate')}</small>`;
}
let foundLabel = null;
const dropFound = () => { if (foundLabel) labels.remove(foundLabel); foundLabel = null; };
const search = createSearch(document.getElementById('search'), document.getElementById('search-note'), {
  onFound: ({ name, x, z, exact }) => {
    dropFound(); select(null);
    const g = terrain.heightAt(x, z);
    foundLabel = labels.add(name, [x, g + 16, z], null, 'found');
    flyTo(x, g + 8, z, 230);
    return exact ? spotNote(x, z) : `<small>${t('search.street')}</small>`;
  },
  onClear: dropFound,
});

// ------------------------------------------------------------------------------------------- the «?»
const aboutButton = document.getElementById('about-button'), aboutBox = document.getElementById('about');
const showAbout = (on) => { aboutBox.hidden = !on; aboutButton.setAttribute('aria-expanded', String(on)); };
aboutButton.addEventListener('click', () => showAbout(aboutBox.hidden));
addEventListener('pointerdown', (ev) => { if (!aboutBox.hidden && !aboutBox.contains(ev.target) && ev.target !== aboutButton) showAbout(false); });

// ------------------------------------------------------------------------------------------- colour ⇄ ink
const lookButton = document.getElementById('look');
let inkTarget = 0;
function setLook(ink) {
  inkTarget = ink ? 1 : 0;
  // (its name stays: dark when on, like the other buttons)
  lookButton.setAttribute('aria-pressed', String(ink));
  document.body.classList.toggle('ink', ink);
}
lookButton.addEventListener('click', () => setLook(!inkTarget));
// the landmarks' names: on (those of the part of the city in view: src/labels.js) or off (only the one pointed at)
const namesButton = document.getElementById('names');
let namesOn = true;
try { namesOn = localStorage.getItem('names') !== '0'; } catch { /* no storage: on */ }
function setNames(on) { namesOn = on; namesButton.setAttribute('aria-pressed', String(on)); try { localStorage.setItem('names', on ? '1' : '0'); } catch { /* never mind */ } }
namesButton.addEventListener('click', () => setNames(!namesOn));
setNames(namesOn);
// the panels (the title and the search, the years, the «?»): shown, or put away for a clear view. Not remembered:
// whoever comes back finds the years where they were
const panelsButton = document.getElementById('panels');
let panelsOn = true;
function setPanels(on) {
  panelsOn = on;
  panelsButton.setAttribute('aria-pressed', String(on));
  document.body.classList.toggle('clean', !on);
  if (on) return;
  showAbout(false);
  if (document.activeElement?.closest('.left, #timeline')) document.activeElement.blur(); // (no typing into a hidden search)
}
panelsButton.addEventListener('click', () => setPanels(!panelsOn));
document.getElementById('year-tag').addEventListener('click', () => setPanels(true));
// the whole screen, without the browser's bars (where the browser allows it: not on the iPhone, so no button there)
const fullButton = document.getElementById('fullscreen');
const fullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen().catch(() => {}); // (refused, say in a frame: nothing happens)
};
fullButton.hidden = !document.fullscreenEnabled;
fullButton.addEventListener('click', fullscreen);
document.addEventListener('fullscreenchange', () => fullButton.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement))));
addEventListener('keydown', (ev) => {
  if (ev.target instanceof HTMLInputElement) return;
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return; // (the browser's own shortcuts: Ctrl+L, Ctrl+F…)
  if (ev.key === 'c' || ev.key === 'C') setLook(!inkTarget);
  if (ev.key === 'l' || ev.key === 'L') setNames(!namesOn);
  if (ev.key === 'h' || ev.key === 'H') setPanels(!panelsOn);
  if (ev.key === 'k' || ev.key === 'K') landmarkList.toggle();
  if ((ev.key === 'f' || ev.key === 'F') && document.fullscreenEnabled) fullscreen();
  if (ev.key === 'Escape') { select(null); showAbout(false); }
});
setLook(false);

window.lab = { panels: () => panelRects.list, busy: () => city.busy(camera.position), tiles: () => city.loaded(), setNames, setPanels, search: (text) => search.search(text), scene, camera, controls, renderer, city: city.stats, setLook, plan: (key) => timeline.then((t) => t?.show(key)), select: (key) => select(placeMeshes.find((p) => p.place.key === key) ?? null) };

// ---------------------------------------------------------------------------------------------------- the main loop
function resize() {
  const w = app.clientWidth, h = app.clientHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

const timer = new THREE.Timer();
let frame = 0;
renderer.setAnimationLoop((time) => {
  timer.update(time); const dt = Math.min(timer.getDelta(), 0.05); // (a slow frame — the first, sending the city to the graphics card — does not swallow what is moving)
  LOOK.uTime.value += dt;
  // the look eases from one to the other
  const ink = (LOOK.uInk.value += Math.sign(inkTarget - LOOK.uInk.value) * Math.min(Math.abs(inkTarget - LOOK.uInk.value), dt / 0.6));
  scene.background.lerpColors(SKY.haze, SKY.paper, ink); scene.fog.color.copy(scene.background);
  // The outlines are drawn with a pen that thins as one steps back: from near, a firm line; from far, where every
  // house is a few pixels, a hair — and paler — or the town turns into a black thicket.
  const away = camera.position.distanceTo(controls.target), fine = THREE.MathUtils.clamp(320 / away, 0.3, 1);
  for (const m of [edgeMaterial, cityEdgeMaterial]) {
    m.linewidth = Math.max((0.9 + 0.7 * ink) * fine, 0.55) * renderer.getPixelRatio();
    m.opacity = (0.3 + 0.65 * ink) * (0.55 + 0.45 * fine);
  }
  STOP.uStop.value.z = Math.min(1, STOP.uStop.value.z + dt / 1.8); // (the timeline: the buildings that come and go)
  if (STOP.uStop.value.z === 1) city.showStops(STOP.uStop.value.y, STOP.uStop.value.y); // (arrived: what is left of the stop before is put away)
  for (const p of placeMeshes) {
    const h = p.mesh.material.userData.highlight, to = Math.max(p.target, p.hover ? 0.45 : 0); h.value += (to - h.value) * Math.min(1, dt * 6);
    p.area?.set(p.hidden ? 0 : h.value, renderer.getPixelRatio()); // (its ground, lit with it)
    // (a place that is not there yet at this year sinks into the ground, like the city's buildings, and rises back)
    const ease = (v) => Math.max(v * v * (3 - 2 * v), 0.002), towards = (v, want) => v + Math.sign(want - v) * Math.min(Math.abs(want - v), dt / 1.2);
    p.rise = towards(p.rise, p.hidden || p.ruined ? 0 : 1);
    p.mesh.visible = p.rise > 0.002; p.mesh.scale.y = ease(p.rise);
    for (const q of p.periods ?? []) { q.rise = towards(q.rise, q.hidden ? 0 : 1); q.mesh.visible = q.rise > 0.002; q.mesh.scale.y = ease(q.rise); }
    if (p.ruin) { // (its ruin comes up as the place goes down, and the other way round)
      p.ruinRise = towards(p.ruinRise, p.ruined && !p.hidden ? 1 : 0);
      p.ruin.visible = p.ruinRise > 0.002; p.ruin.scale.y = ease(p.ruinRise); p.ruin.material.userData.highlight.value = h.value;
    }
  }
  if (flight) {
    flight.t = Math.min(1, flight.t + dt / 1.4);
    const e = flight.t < 0.5 ? 2 * flight.t * flight.t : 1 - (-2 * flight.t + 2) ** 2 / 2;
    camera.position.lerpVectors(flight.fromP, flight.toP, e); controls.target.lerpVectors(flight.fromT, flight.toT, e);
    if (flight.t === 1) flight = null;
  }
  controls.update();
  if (frame % 10 === 0) { city.update(camera.position, flight?.toP); trees.update(camera.position); } // (which tiles of the city are in memory)
  if (frame++ % 10 === 0 && !WITHOUT.has('sharp')) ground.update(controls.target, camera.position.distanceTo(controls.target)); // (which tiles of ground are sharp)
  sky.position.copy(camera.position);
  aimSun();
  renderer.render(scene, camera);
  if (panelRects.stale) measurePanels();
  labels.update(app.clientWidth, app.clientHeight, { all: namesOn, focus: controls.target, reach: 150 + 0.6 * camera.position.distanceTo(controls.target), panels: panelRects.list });
  if (frame === 1) { loading.done(); controls.enabled = true; } // (the city drawn once and the labels in their places: the page is open)
});
