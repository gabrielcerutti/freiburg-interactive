// Coordinates: latitude/longitude <-> local metres. Shared by the browser and the tools in tools/.
//
// The world is in metres with its origin at the Münster (the coordinates on the English Wikipedia page
// "Freiburg Minster": 47.99556 N, 7.85306 E). Axes follow three.js conventions:
//   x  grows to the east
//   y  grows upwards
//   z  grows to the south (so north is -z)
// Over a couple of kilometres a flat (equirectangular) projection is accurate to a few centimetres, which is far
// better than the data we put on it.

export const ORIGIN = { lat: 47.99556, lon: 7.85306 };

const M_PER_DEG_LAT = 111_132; // metres per degree of latitude (mean value near 48°)
const M_PER_DEG_LON = 111_320 * Math.cos((ORIGIN.lat * Math.PI) / 180);

/** lat/lon -> [x, z] in metres */
export function toWorld(lat, lon) {
  return [(lon - ORIGIN.lon) * M_PER_DEG_LON, -(lat - ORIGIN.lat) * M_PER_DEG_LAT];
}

/** [x, z] in metres -> [lat, lon] */
export function toLatLon(x, z) {
  return [ORIGIN.lat - z / M_PER_DEG_LAT, ORIGIN.lon + x / M_PER_DEG_LON];
}

/**
 * The area the city covers: the old town inside the former ring of walls with a margin, and south of the Dreisam the
 * Wiehre, as far as the plans of 1875 and 1903 reach (about 47.979), and west of the railway the Stühlinger, as far
 * as the plan of 1920 — the one the buildings' years are read from — covers whole (7.830; that of 1875 ends at 7.832),
 * and to the north Herdern with its old village, as far as the plan of 1903 reaches (48.011; that of 1875 goes on to
 * 48.013, and that of 1920 misses the two northern corners, its sheet lying askew).
 * To the east the Oberau, as far as the plan of 1903 reaches (7.880; that of 1920 goes on whole to 7.883, that of 1875
 * ends at 7.8765).
 * Beyond those lines only the plan of 1920 and the later ones tell anything, and the map follows that of 1920 as far
 * as it still covers most of the ground: north to 48.017 (the rest of Herdern; there it covers two thirds of the
 * northernmost strip) and south to 47.971 (the Lorettoberg; nine tenths of the southernmost strip). In those two
 * strips nothing is known before 1920.
 * West to 7.820 (the west of the Stühlinger, the north of Haslach): the plan of 1903 covers 71 % of that strip (all
 * of it between 47.979 and 48.012) and that of 1920, 58 %. East to 7.890 (the east of the Oberau, towards the
 * Waldsee): the plan of 1920 covers 64 % of the strip and nothing older reaches it. Further out the plan of 1920
 * covers a quarter (west) or a third (east) and less. Measured on 30 November 2026.
 * West again to 7.790 (Haslach, Weingarten, Betzenhausen): past 7.820 the plans of 1903 and 1920 cover a fifth and
 * a quarter of the first kilometre and then nothing; the sheets of 1944, of the damage map and of 1955 reach 7.787,
 * so those districts are on the timeline from 1944 on and nothing is known of them before.
 * North to 48.029 (the rest of the Mooswald, Zähringen, the airfield) and east to 7.911 (the Waldsee, Littenweiler):
 * as far as the sheets of 1944, of the damage map and of 1955 go (48.030 and 7.912). The plan of 1920 reaches
 * 48.026 and 7.904 with its corners only: here too the timeline begins in 1944 for nearly everything.
 * West to 7.755 and south to 47.964 (the rest of Sankt Georgen and of the Rieselfeld, and the ground of Dietenbach,
 * the district planned there: the timeline's stop of 2042): where OpenStreetMap's outlines of those districts end.
 * The sheet of 1955 reaches 7.769 and 47.954, those of 1944 and of the damage map 7.787: west of 7.769 only the plan
 * of 1981 tells anything. About 700 buildings stand west of 7.770 (counted on 30 November 2026).
 */
// How far one sees: the haze begins at FOG.near metres from the camera and closes at FOG.far. The city's tiles and the
// trees are loaded as far as it closes and no further (src/city.js, src/trees.js).
export const FOG = { near: 1900, far: 5600 };

export const BOUNDS = { south: 47.964, west: 7.755, north: 48.029, east: 7.911 };
