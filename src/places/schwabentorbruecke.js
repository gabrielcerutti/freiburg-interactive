// The Schwabentorbrücke: the bridge over the Dreisam on the road from the Schwabentor towards the Black Forest, with
// what was built on it in 1897–1898 after the flood of March 1896 — two towers, a fountain house on the river wall,
// a cast-iron railing with coats of arms, and two statues by Julius Seitz, Albertus Magnus and Martin Malterer.
//
// What the viewer draws without this file: the street over the river, painted on the ground like the river itself
// (src/places/bridge.js says why a bridge here is only what stands on its deck), and the two towers and the river
// wall as plain OSM buildings — they are this place's parts now (PLACE_OSM). The bridge's outline is its AREA
// (PLACE_AREAS: OSM relation 3271921, man_made=bridge), lit with it.
//
// How it is made, from OSM and the photographs:
//   - The deck: OSM's outline, about 25 m along the road and 20 m across. Its two long sides are the parapets over
//     the river: on the west the cast-iron railing of 1898 with its coats of arms; on the east the same until the
//     rebuilding of 1974, then a concrete parapet with planters (the photographs of 2012). German Wikipedia: the old
//     railing was probably on both sides at first and was likely gathered on the west side in 1974.
//   - The north tower (OSM way 103022168, at the north-west corner): white round shaft, a ring of corbelled arches
//     in red sandstone, an upper storey of red sandstone, a red tiled roof and a green copper lantern with a spire.
//   - The river wall west of it (OSM way 103022165, 14 m long), crenellated red sandstone, and at its far end the
//     fountain house: a small turret with a green scaled spire.
//   - The south tower (OSM way 759420332, at the south-east corner): round, red sandstone, crenellated, open on top.
//   - Albertus Magnus at the north-east end (OSM node 5853689700, a statue) and Martin Malterer at the south-west end
//     (not mapped: placed at the opposite corner, as the photographs show it), each on a tall octagonal pedestal of
//     red sandstone with a corbelled crown.
//
// ASSUMED: every height (from the photographs: the north tower about 15 m to its spire above the street, the south
// tower 6.5 m, the pedestals 4 m, the statues 2.4 m); the place of Malterer's statue; the railing's posts and
// panels; the colours. Before 1896 the stone bridge with three arches (German Wikipedia): its parapets are drawn
// as plain stone along OSM's outline — its width and its parapets are not known. Between the flood of March 1896 and
// the new bridge of 1898 nothing is drawn (no stop of the timeline falls there).

import { KIND } from '../kit.js';
import { toWorld } from '../geo.js';
import { open, sidesOf, lengthOf, railing, parapet, kerb } from './bridge.js';

export const PLACE = {
  key: 'schwabentorbruecke',
  name: 'Schwabentorbrücke',
  localName: 'Swabian Gate Bridge',
  kind: 'group',
  built: { flood: 1896, bridge: 1898, rebuilt: 1974 },
  coordinates: [47.99097, 7.854549], // German Wikipedia, «Schwabentorbrücke» (47° 59′ 27″ N, 7° 51′ 16″ O)
  osm: 'r3271921',
  sources: [
    'German Wikipedia, «Schwabentorbrücke» (as of 5 December 2026): one of the two oldest bridges of the city, on the road from the Schwabentor over the Dreisam towards the Black Forest; over the centuries «mehrere Brücken in Holz- oder Steinbauweise»; the flood of 8/9 March 1896 «zwei der drei Bögen der Steinbrücke weggerissen»; 1897–1898 an iron bridge with architectural decoration, to plans by the Freiburg architect Friedrich Bauer, worked up by Hermann Billing, styled to match the Schwabentor; «zwei Türme und ein Brunnenhaus in neogotischer Bauweise» and two sculptures by Julius Seitz «in historisierender Weise», Albertus Magnus on the north side, Martin Malterer with Leopold III of Habsburg on the south; the north tower a flood watch («Hochwasserwache»), the south tower the switch house of the Kronenmühlenkanal; a plaque on the north tower for Karl Siegel and Leopold Sonntag, drowned in the night of 8/9 March 1896; a keystone of 1609 from the old stone bridge; the tram over it from 2 December 1901; large parts of today’s concrete bridge from 1974, when the iron one could no longer carry the traffic, keeping «das gusseiserne Geländer mit den Wappenfeldern», which was probably on both sides at first and likely gathered on the west side; a gnome by Friedrich Meinecke on the fountain inside the Brunnenhaus, now lost; in summer 2019 a tile fell from the «Brunnentürmchen»; the whole bridge a listed monument; the Greiffeneggbrücke a few metres west, of 1967, carries the traffic out of town',
    'OpenStreetMap: relation 3271921 («Schwabentorbrücke», man_made=bridge), the deck; way 103022168 (building, historic=building), the north tower; way 759420332 (building, historic), the south tower; way 103022165 (building), the river wall; node 5853689700 («Albertus Magnus», statue, sandstone, inscription «Albertus Magnus 1240 - 42»)',
    'Wikimedia Commons, photographs by joergens.mi, 20 May 2012, CC BY-SA 3.0: «Schwabentorbrücke (Freiburg im Breisgau) 7843» (the bridge towards the Schwabentor: Malterer’s statue, the fountain house, the railing with its coats of arms, the north tower, Albertus Magnus on the right), «… 7917» (the north tower and the fountain house on the crenellated river wall), «… 7804» (from the east: the south tower, the concrete side of 1974, both statues) and «… 7838» (Malterer’s statue: «Martin Malterer † 9. Juli 1386» on its pedestal)',
    'Wikimedia Commons, «Schwabentorbrücke 1899» (Hermann Dischler, 1899, public domain): Malterer’s statue before the north tower, and a horse tram; «Freiburg Bauten b 124» (from the book «Freiburg im Breisgau. Die Stadt und ihre Bauten», 1898, public domain): the new bridge with its railing on both sides, the two towers, the river wall with its turret and a statue',
  ],
  assumptions: [
    'the river: the viewer paints it on the ground, so the bridge is what stands on its deck at the height of the street; the arches, the river walls below the street and the towers’ feet in the water are not drawn',
    'every height, from the photographs: the north tower about 15 metres to its spire above the street, the south tower 6.5 metres, the river wall 1.3 metres above the street, the pedestals 4 metres and the statues 2.4 metres',
    'where Malterer’s statue stands (not mapped): at the south-west end, opposite Albertus Magnus, as the photographs show it',
    'the railing: its posts, bars and coats of arms, drawn evenly',
    'the stone bridge before 1896: drawn as plain stone parapets along today’s outline — its width and its parapets are not known',
    'the colours, from the photographs',
  ],
  card: {
    title: 'Schwabentorbrücke',
    years: 'Flood 1896 · bridge 1898 · rebuilt 1974',
    text: [
      'One of the two oldest crossings of the Dreisam in Freiburg, on the road from the Schwabentor towards the Black Forest. Over the centuries bridges of wood and of stone stood here; the flood of the night of 8 to 9 March 1896 tore away two of the three arches of the stone bridge, and two officials of Baden, Karl Siegel and Leopold Sonntag, drowned that night.',
      'In 1897–1898 an iron bridge took its place, to plans by the Freiburg architect Friedrich Bauer worked up by Hermann Billing, dressed to match the Schwabentor: two neo-Gothic towers — on the north a flood watch, on the south the switch house of the Kronenmühlenkanal —, a fountain house on the river wall, a cast-iron railing with coats of arms, and two statues by Julius Seitz, Albertus Magnus on the north side and Martin Malterer with Leopold III of Habsburg on the south. A keystone of 1609 recalls the old stone bridge. The tram has crossed it since December 1901.',
      'In 1974 the iron bridge could no longer carry the traffic and most of it was rebuilt in concrete; the towers, the statues and the railing with its coats of arms were kept, the railing probably gathered on the west side. Today only the traffic into town and the tram use it; the Greiffeneggbrücke of 1967, a few metres west, carries the traffic out. The whole bridge is a listed monument.',
      'In the viewer the river is painted on the ground: the bridge is drawn as what stands on it at the height of the street, and the heights of its towers and statues are read from photographs.',
    ],
  },
};

const RED = 'SANDSTONE', RED_DARK = 'SANDSTONE_DARK', WHITE = '#e9e3d6', TILE = 'TILE', COPPER = 'COPPER', IRON_CREAM = '#ddd6c6', ARMS = '#b0463a', ARMS_GOLD = '#c9a24a';
const CONCRETE = '#a9a7a0', PLANTS = '#6f8a4e', STONE = '#9d917e', STATUE = '#9b968b', OPENING = 'OPENING';
const IDS = { north: 'w103022168', south: 'w759420332', wall: 'w103022165' };
const ALBERTUS = [47.9910954, 7.8546598]; // (OSM node 5853689700)

export function build(kit, parts, city, ground) {
  const area = (city.areas ?? []).find((a) => a.id === 'r3271921');
  if (!area) throw new Error('Schwabentorbrücke: the area r3271921 is missing from city.json (node tools/osm.mjs, npm run city)');
  const part = (id) => { const p = parts.find((b) => b.id === id); if (!p) throw new Error(`Schwabentorbrücke: the part ${id} is missing`); return open(p.rings[0]); };
  const centre = (r) => r.reduce((m, p) => [m[0] + p[0] / r.length, m[1] + p[1] / r.length], [0, 0]);
  const radius = (r) => { const c = centre(r); return r.reduce((s, p) => s + Math.hypot(p[0] - c[0], p[1] - c[1]), 0) / r.length; };

  // ------------------------------------------------------------------------------------------- the deck's two sides
  const deck = open(area.rings[0]), mid = centre(deck);
  const sides = sidesOf(deck).sort((a, b) => lengthOf(b) - lengthOf(a)).slice(0, 2);
  if (sides.length < 2 || !(lengthOf(sides[1]) > 18 && lengthOf(sides[0]) < 32)) throw new Error(`Schwabentorbrücke: the deck's sides are off (${sides.map(lengthOf)})`);
  const [west, east] = sides.sort((a, b) => centre(a)[0] - centre(b)[0]);
  // (the road runs along the sides: u from the south end to the north end)
  const ends = [west[0], west.at(-1)].sort((a, b) => b[1] - a[1]), u = [(ends[1][0] - ends[0][0]) / lengthOf([ends[0], ends[1]]), (ends[1][1] - ends[0][1]) / lengthOf([ends[0], ends[1]])];

  const old = kit.during({ until: 1897 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.STONE });
  const since = kit.during({ since: 1898 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.STONE });
  const iron = kit.during({ since: 1898, until: 1974 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });
  const concrete = kit.during({ since: 1974 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });

  // the stone bridge, before 1896: plain parapets (ASSUMED)
  for (const s of [west, east]) parapet(old, ground, s, { h: 1.0, t: 0.55, colour: STONE, cap: STONE });

  // the cast-iron railing with its coats of arms: on the west from 1898 to today, on the east until 1974
  const arms = (Fr, s) => {
    const l = lengthOf(s), a = s[0], b = s.at(-1), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, normal = Math.atan2(-ux, -uz);
    for (let k = 1; k < 8; k++) { const t = (k / 8) * l, x = a[0] + ux * t, z = a[1] + uz * t; for (const side of [1, -1]) Fr.panel(0.5, 0.55, x - uz * 0.04 * side, ground(x, z) + 0.4, z + ux * 0.04 * side, normal + (side < 0 ? Math.PI : 0), k % 2 ? ARMS : ARMS_GOLD); }
  };
  for (const [Fr, s] of [[since, west], [iron, east]]) { kerb(Fr, ground, s, { w: 0.6, colour: CONCRETE }); railing(Fr, ground, s, { h: 1.15, colour: IRON_CREAM, every: 2.2, bars: 0.16 }); arms(Fr, s); }
  // the east side since 1974: a concrete parapet with planters (the photographs of 2012)
  parapet(concrete, ground, east, { h: 0.95, t: 0.6, colour: CONCRETE });
  for (let i = 1; i < east.length; i++) { const a = east[i - 1], b = east[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 1) concrete.box(l - 0.6, 0.35, 0.45, (a[0] + b[0]) / 2, Math.min(ground(...a), ground(...b)) + 1.1, (a[1] + b[1]) / 2, PLANTS, Math.atan2(-(b[1] - a[1]) / l, (b[0] - a[0]) / l)); }

  // ------------------------------------------------------------------------------------------------- the north tower
  const nr = part(IDS.north), [nx, nz] = centre(nr), R = radius(nr), gy = ground(nx, nz);
  if (!(R > 1.5 && R < 3.5)) throw new Error(`Schwabentorbrücke: the north tower's radius is off (${R})`);
  since.cylinder(R, 5.6 + 0.3, nx, gy - 0.3, nz, WHITE, 16);
  since.cylinder(R + 0.28, 0.45, nx, gy + 5.55, nz, RED, 16, R + 0.32); // (the ring of corbelled arches)
  since.cylinder(R + 0.3, 2.6, nx, gy + 6.0, nz, RED, 16);
  since.cylinder(R + 0.7, 3.0, nx, gy + 8.6, nz, TILE, 16, 0.85); // (the roof, flared at the eaves)
  since.cylinder(0.8, 1.9, nx, gy + 11.6, nz, COPPER, 8);
  since.cylinder(0.85, 2.3, nx, gy + 13.5, nz, COPPER, 8, 0); // (the lantern's spire)
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; since.panel(0.3, 0.9, nx + Math.cos(a) * 0.81, gy + 12.0, nz - Math.sin(a) * 0.81, a, OPENING); }
  for (const [a, y, w, h] of [[Math.PI * 0.75, 6.7, 0.7, 0.9], [Math.PI * 1.25, 6.7, 0.7, 0.9], [Math.PI, 2.8, 0.5, 0.9], [Math.PI * 0.5, 3.8, 0.5, 0.9], [Math.PI * 1.5, 1.2, 0.9, 2.1]]) {
    const r = y > 6 ? R + 0.31 : R + 0.01; since.panel(w, h, nx + Math.cos(a) * r, gy + y, nz - Math.sin(a) * r, a, OPENING);
  }

  // -------------------------------------------------------------------------------- the river wall and the fountain house
  const wr = part(IDS.wall), wy = Math.min(...wr.map((p) => ground(...p)));
  since.prism(wr, wy - 0.3, wy + 1.3, RED);
  // (its long axis; the fountain house at the end farther from the tower)
  const wsides = sidesOf(wr).sort((a, b) => lengthOf(b) - lengthOf(a)), wl = wsides[0], wlen = lengthOf(wl);
  const [w0, w1] = Math.hypot(wl[0][0] - nx, wl[0][1] - nz) > Math.hypot(wl.at(-1)[0] - nx, wl.at(-1)[1] - nz) ? [wl[0], wl.at(-1)] : [wl.at(-1), wl[0]];
  const wu = [(w1[0] - w0[0]) / wlen, (w1[1] - w0[1]) / wlen], wc = centre(wr), wn = [wc[0] - (w0[0] + w1[0]) / 2, wc[1] - (w0[1] + w1[1]) / 2], wrot = Math.atan2(-wu[1], wu[0]);
  for (let s = 2.6; s < wlen - 0.6; s += 1.1) since.box(0.55, 0.45, 1.2, w0[0] + wu[0] * s + wn[0], wy + 1.3, w0[1] + wu[1] * s + wn[1], RED, wrot);
  const fx = w0[0] + wu[0] * 0.95 + wn[0], fz = w0[1] + wu[1] * 0.95 + wn[1];
  since.box(1.9, 3.9, 1.9, fx, wy - 0.3, fz, RED, wrot);
  since.cylinder(1.3, 3.4, fx, wy + 3.6, fz, COPPER, 8, 0, wrot + Math.PI / 8);
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) since.panel(0.28, 0.8, fx + Math.cos(a + wrot) * 0.96, wy + 2.2, fz - Math.sin(a + wrot) * 0.96, a + wrot, OPENING);

  // ------------------------------------------------------------------------------------------------- the south tower
  const sr = part(IDS.south), [sx, sz] = centre(sr), Rs = radius(sr), sy = ground(sx, sz);
  if (!(Rs > 1.2 && Rs < 3)) throw new Error(`Schwabentorbrücke: the south tower's radius is off (${Rs})`);
  since.cylinder(Rs, 6.3, sx, sy - 0.3, sz, RED, 16);
  since.cylinder(Rs + 0.22, 0.4, sx, sy + 5.6, sz, RED_DARK, 16, Rs + 0.25);
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; since.box(0.6, 0.6, 0.45, sx + Math.cos(a) * (Rs + 0.05), sy + 6.0, sz - Math.sin(a) * (Rs + 0.05), RED, a + Math.PI / 2); }
  for (const a of [Math.PI * 0.25, Math.PI * 1.1]) since.panel(0.25, 0.8, sx + Math.cos(a) * (Rs + 0.01), sy + 3.2, sz - Math.sin(a) * (Rs + 0.01), a, OPENING);

  // ------------------------------------------------------------------------------------------------------ the statues
  const statue = ([x, z], face) => {
    const y = ground(x, z) - 0.2;
    since.cylinder(1.15, 0.8, x, y, z, RED_DARK, 8, 1.0, Math.PI / 8);
    since.cylinder(0.85, 2.3, x, y + 0.8, z, RED, 8, 0.85, Math.PI / 8);
    since.cylinder(0.9, 0.95, x, y + 3.1, z, RED, 8, 1.25, Math.PI / 8); // (the corbelled crown)
    since.cylinder(1.25, 0.2, x, y + 4.05, z, RED_DARK, 8, 1.25, Math.PI / 8);
    since.cylinder(0.5, 1.6, x, y + 4.25, z, STATUE, 7, 0.36, face);
    since.cylinder(0.2, 0.4, x, y + 5.85, z, STATUE, 6, 0.17);
    since.box(0.12, 2.2, 0.12, x + Math.cos(face) * 0.45, y + 4.25, z - Math.sin(face) * 0.45, STATUE); // (a banner pole, a staff)
  };
  statue(toWorld(...ALBERTUS), Math.atan2(-u[1], u[0]));
  // Malterer: at the south-west end, as far beyond the deck's south-west corner as Albertus is beyond its north-east one
  const ne = east.reduce((b, p) => (p[1] < b[1] ? p : b)), sw = west.reduce((b, p) => (p[1] > b[1] ? p : b)), [ax, az] = toWorld(...ALBERTUS);
  statue([sw[0] - (ax - ne[0]), sw[1] - (az - ne[1])], Math.atan2(u[1], -u[0]));

  return { anchor: mid, top: 16 };
}
