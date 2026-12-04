// Konzerthaus Freiburg — the concert hall by the main station, by Dietrich Bangert (Berlin), opened on 28 June 1996.
//
// How it is made: from OpenStreetMap, which maps it well.
//   - The low body: the building's outline (way 17062362, height=15), kept beside its parts (osm-ids.js,
//     KEEP_OUTLINE): its parts cover only the halls, and without it the foyers, the colonnade on the north and the
//     glass front on the west would be missing. Flat-roofed, in grey-pink granite, its windows painted by the viewer.
//   - The great hall (part 104720486, height=21) and the small drum (part 104720488, height=21), white.
//   - The large drum on the west (parts 104720487, 5 levels, and 542500772, height=18: OSM maps it as a ring 18 m
//     high round a lower middle, as the aerial photograph of 2007 shows it).
//   - The Stadtloggia: OSM's way 291536369 (building=roof, min_height=14.5, height=15), the canopy that reaches out
//     over the forecourt to a point in the north-west, in grey-white concrete, on a row of slender columns.
//   - The glass front between the north-west corner and the large drum, two storeys of it with a floor slab between.
// ASSUMED (and listed in PLACE.assumptions): the canopy's height — OSM's 14.5–15 m, where the German and English
// Wikipedia say «in etwa 20 m Höhe» / «approximately 20 m»; the columns (where they stand, how many, how thick); the
// middle of the large drum at 5 storeys of 3.1 m; the great hall's top flat at 21 m (the photographs show steps and
// a raised middle on it, no source gives their heights); the glass front's height; every colour. Not drawn: the
// hotel beside it (a building of its own, way 17062368), the sculptures in front, the flagpoles, the roof lights.

import { KIND } from '../kit.js';

export const PLACE = {
  key: 'konzerthaus',
  name: 'Konzerthaus Freiburg',
  localName: 'Freiburg Concert Hall',
  kind: 'building',
  built: { from: 1992, opened: 1996 }, // de.wikipedia: «Im Mai 1992 begannen die Aushubarbeiten»; «Am 28. Juni 1996 wurde das Konzerthaus feierlich eröffnet»
  since: 1996,
  coordinates: [47.995895, 7.84205], // de.wikipedia «Konzerthaus Freiburg»: 47° 59′ 45,2″ N, 7° 50′ 31,4″ O
  osm: 'w17062362',
  sources: [
    'German Wikipedia, «Konzerthaus Freiburg» (as last edited on 12 July 2026): a feasibility study in March 1984; on 12 November 1985 the council approved 70.5 million DM; «Zwischen 1986 und 1988 wurde ein zweistufiger Architektenwettbewerb durchgeführt»; the design «des Berliner Architekten Dietrich Bangert» accepted on 9 February 1988 at an estimated 90 million DM; a referendum on 26 June 1988 that failed for want of votes, and the council’s confirmation on 28 June 1988; «Im Mai 1992 begannen die Aushubarbeiten», «im Oktober 1992 die Grundsteinlegung», the topping-out «am 28. April 1994»; «Am 28. Juni 1996 wurde das Konzerthaus feierlich eröffnet»; «die endgültigen Baukosten von 148,1 Mio. DM (12. Mai 1998)»; «die Nordfassade in graurosa Granit mit einem Säulengang (Kolonnade)», «nach Westen eine breite Glasfront mit dem Haupteingang», «eine große, spitzwinklig zulaufenden und von Säulen getragenen Stadtloggia in grauweißem Sichtbeton», «In etwa 20 m Höhe»; the great hall «ein rechtwinkliger, 47 m langer und 19 m breiter und 17 m hoher Konzertsaal», «Mit Konzertbestuhlung fasst der Saal maximal 1744 Personen» (its table: 1776 (1774)); the Runder Saal «Als Amphitheater mit 27 m Durchmesser angelegt, fasst dieser Runde Saal bestuhlt bis zu 350 Personen» (its table: «Runder Saal (300 m²)», 436 (350), and a «Saal, Ø 27 m» of 372 as a row of its own); the Kleine Trommel «Ø 13,00 m»; 2001: further investment of 800,000 DM in the acoustics; «Von Sommer 2015 bis 2017 musste das undichte Flachdach saniert werden», a «Plexiglaskuppel von 2,50 Metern Durchmesser» blown off the roof in March 2016, and in 2017 «eine Photovoltaikanlage mit einer Leistung von 60 Kilowatt peak»; coordinates 47° 59′ 45,2″ N, 7° 50′ 31,4″ O',
    'English Wikipedia, «Konzerthaus Freiburg» (read 4 December 2026): opened 28 June 1996, «Built 1992–1996», architect Dietrich Bangert; final cost «148 M DM (roughly 76 M EUR)»; the great hall «47 m long, 19 m wide, and has an average height of 19 m», «1,744 people»; «a pink-gray granite colonnade», «a wide glass front and includes the main entrance», «sharp-cornered, grey concrete loggia» «at a height of approximately 20 m»; 2001: 30 round sound sails and 12 folding screens over the stage, 800,000 DM',
    'OpenStreetMap, way 17062362 (building=civic, «Konzerthaus Freiburg», height=15, architect «Dietrich Bangert, Berlin (1989 - 1996)», start_date=1996) and its building:parts 104720486 (height=21), 104720487 (building:levels=5), 542500772 (height=18) and 104720488 (height=21); way 291536369 (building=roof, min_height=14.5, height=15); way 17062368, the hotel beside it, also credited to Bangert',
    'Wikimedia Commons, «Freiburg Konzerthaus von oben» (Luftfahrer, 15 April 2007, CC BY 3.0): from the air — the low flat-roofed body, the great hall above it, the large drum as a ring round a lower middle, the small drum, the canopy on its columns over the forecourt',
    'Wikimedia Commons, «Konzerthaus - Westfront» and «Konzerthaus - Stadtloggia Überblick» (CC BY-SA 2.5): the glass front of two storeys with a floor between, the canopy’s thin edge and its slender round columns, the granite corner on the north',
    'Wikimedia Commons, «Konzerthaus - Kolonnadenbau (1)» (CC BY-SA 2.5): the north front — granite piers below, two rows of windows above, the canopy’s edge over it',
    'Wikimedia Commons, «Konzerthaus Freiburg» (Florian K, 22 July 2004, CC BY-SA 3.0): the west front from the station side — the large drum standing above the canopy, the glass front, the hotel behind',
  ],
  assumptions: [
    'the canopy (the Stadtloggia) at OpenStreetMap’s 14.5–15 m: both Wikipedias give «about 20 m»; in the photographs of the west front the large drum (18 m in OSM) stands a little above it',
    'the columns under the canopy: one row along its western edge, 0.7 m thick, about 8 m apart, 2.5 m in from the edge; the photographs show more of them, in places two rows',
    'the middle of the large drum: OSM’s 5 storeys taken as 15.5 m',
    'the great hall flat at OSM’s 21 m: the photographs show its top stepped, with a raised middle, whose heights no source gives',
    'the glass front: two storeys, 12 m high, on the north-west side between the corner and the large drum',
    'the colours of the granite, the concrete and the glass; not drawn: the hotel beside it, the sculptures and flagpoles on the forecourt, the roof lights and the solar panels',
  ],
  card: {
    title: 'Konzerthaus Freiburg',
    years: 'built 1992–1996 · opened 28 June 1996',
    text: [
      'The city’s earlier great hall, in the Stadtgarten, was destroyed in the raid of 27 November 1944. A study in 1984 looked for a new one on a plot the city owned beside the main station; in 1985 the council approved 70.5 million marks, and a competition in two stages, from 1986 to 1988, chose the design of the Berlin architect Dietrich Bangert. A referendum against it in June 1988 failed for want of votes. Digging began in May 1992, the foundation stone was laid that October, and the house opened on 28 June 1996. It cost, in the end, 148.1 million marks.',
      'On the north it shows a colonnade of grey-pink granite, on the west a wide front of glass with the main entrance. Over the forecourt reaches the Stadtloggia, a thin roof of grey-white concrete on slender columns that runs out to a sharp point. Two drums rise from the building: the large one holds the Runder Saal, an amphitheatre 27 metres across for up to 350 seated by the German Wikipedia — its own table gives the round hall 300 square metres and lists the 27-metre hall as another room — and the small one, 13 metres across, is one of its nine rooms for meetings.',
      'The great hall, named after the mayor Rolf Böhme, is a rectangle 47 metres long and 19 wide, 17 metres high by the German Wikipedia, 19 on average by the English; it seats up to 1,744 by both texts, 1,776 by both tables. In 2001 sound sails and screens were hung over its stage for 800,000 marks. The leaking flat roof was repaired from 2015 to 2017; in March 2016 the wind blew a Plexiglas dome 2.5 metres across off it, and in 2017 solar panels were laid on it.',
      'The outline and the heights are OpenStreetMap’s: the low body at 15 metres, the great hall and the small drum at 21, the large drum’s ring at 18. The canopy too is drawn at OpenStreetMap’s 15 metres, although both Wikipedias put the loggia «at about 20 metres». Its columns and the colours follow photographs; the great hall is drawn flat on top, where the photographs show it stepped. The hotel beside it, a building of its own, is not part of this model.',
    ],
  },
};

const OPENING = 'OPENING'; // (the kit's near-black for openings)
const GRANITE = '#b9a59d', CONCRETE = '#dad7cf', WHITE = '#ece8df', ROOF = '#8f8c86', GLASS = '#3e4a52';
const ID = { outline: 'w17062362', hall: 'w104720486', drum: 'w104720487', ring: 'w542500772', small: 'w104720488', canopy: 'w291536369' };
const STOREY = 3.1, CANOPY = { under: 14.5, top: 15 }, COLUMN = { r: 0.35, apart: 8, inset: 2.5 };

export function build(kit, parts) {
  const by = Object.fromEntries(Object.entries(ID).map(([k, id]) => [k, parts.find((b) => b.id === id)]));
  const missing = Object.keys(by).filter((k) => !by[k]);
  if (missing.length) throw new Error(`Konzerthaus: OSM ways missing from city.json (${missing.join(', ')})`);
  const flat = (b, height, colour, minHeight = null) => ({ ...b, levels: null, minLevel: null, roofLevels: null, roofHeight: null, roofShape: 'flat', height, minHeight, colour, roofColour: ROOF });

  // 1. the low body: the whole outline at its 15 m, granite, with the viewer's windows
  kit.osm([flat(by.outline, by.outline.height ?? 15, GRANITE)]);
  // 2. the halls above it: white, plain
  kit.osm([flat(by.hall, by.hall.height, WHITE), flat(by.small, by.small.height, WHITE), flat(by.ring, by.ring.height, WHITE), flat(by.drum, by.drum.levels * STOREY, WHITE)], { walls: KIND.PLAIN });
  // 3. the canopy: OSM's roof, a thin slab
  kit.osm([{ ...flat(by.canopy, CANOPY.top, CONCRETE, CANOPY.under), roofColour: CONCRETE }], { walls: KIND.PLAIN });

  // a frame at the middle of the outline, as the world (x east, z south)
  const pts = by.outline.rings[0], O = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const F = kit.frame({ x: O[0], z: O[1], angle: 0, kind: KIND.PLAIN });
  const local = ([x, z]) => [x - O[0], z - O[1]];

  // 4. the columns: along the canopy's long western edge (from its point to its far south-west end), 2.5 m in from it;
  //    on the north its narrow overhang stands on the building's own granite piers
  const ring = by.canopy.rings[0];
  const inside = (x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
  const tip = ring.reduce((a, p) => (p[1] < a[1] ? p : a));                       // its point: the northernmost corner
  const ends = [ring.reduce((a, p) => (p[0] < a[0] ? p : a))];                    // its far west corner
  let columns = 0;
  for (const end of ends) {
    const d = [end[0] - tip[0], end[1] - tip[1]], l = Math.hypot(...d), u = [d[0] / l, d[1] / l];
    for (let s = COLUMN.apart / 2; s < l - COLUMN.inset; s += COLUMN.apart) {
      // step in from the edge, to whichever side lies under the canopy
      for (const side of [1, -1]) {
        const x = tip[0] + u[0] * s - side * u[1] * COLUMN.inset, z = tip[1] + u[1] * s + side * u[0] * COLUMN.inset;
        if (!inside(x, z)) continue;
        const [lx, lz] = local([x, z]);
        F.cylinder(COLUMN.r, CANOPY.under + 1.5, lx, -1.5, lz, CONCRETE, 10);
        F.cylinder(0.9, 0.15, lx, CANOPY.under - 0.6, lz, CONCRETE, 10);                // (the dish at its head, with the lamp)
        columns++;
        break;
      }
    }
  }
  if (columns < 4) throw new Error(`Konzerthaus: only ${columns} columns found under the canopy`);

  // 5. the glass front: on the outline's north-west side, from its corner to the large drum
  const corner = pts.reduce((a, p) => (p[1] < a[1] ? p : a));                     // the outline's northernmost corner
  const drum = by.drum.rings[0], toDrum = drum.reduce((a, p) => (Math.hypot(p[0] - corner[0], p[1] - corner[1]) < Math.hypot(a[0] - corner[0], a[1] - corner[1]) ? p : a));
  const [ax, az] = local(corner), [bx, bz] = local(toDrum);
  const len = Math.hypot(bx - ax, bz - az), along = Math.atan2(-(bz - az), bx - ax);
  let nx = (bz - az) / len, nz = -(bx - ax) / len;                                   // its outward side: away from the middle
  if (nx * (ax + bx) + nz * (az + bz) < 0) { nx = -nx; nz = -nz; }
  const g = (h, y, colour, out) => F.box(len - 1.5, h, 0.2, (ax + bx) / 2 + nx * out, y, (az + bz) / 2 + nz * out, colour, along);
  g(12, 0, GLASS, 0.15);
  g(0.6, 5.6, CONCRETE, 0.3);                                                        // the floor between its storeys
  // the main doors, darker, in the middle of its foot
  F.box(8, 3, 0.2, (ax + bx) / 2 + nx * 0.4, 0, (az + bz) / 2 + nz * 0.4, OPENING, along);

  const top = by.hall.height;
  return { anchor: [(pts.reduce((s, p) => s + p[0], 0)) / pts.length, (pts.reduce((s, p) => s + p[1], 0)) / pts.length], top };
}
