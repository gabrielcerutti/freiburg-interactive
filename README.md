# Freiburg im Breisgau — interactive

Freiburg im Breisgau in 3D, in the browser — the old town, the Wiehre south of the Dreisam, the
Stühlinger west of the railway and beyond it Haslach, Weingarten, Betzenhausen, the Rieselfeld and Sankt Georgen, Herdern, Zähringen and the Mooswald to the north, the Oberau, the Waldsee and Littenweiler to the east and the Lorettoberg to the south: every building from OpenStreetMap with its roof, the streets, the
Bächle, the tram and OSM's trees on the ground, and landmarks modelled by hand: the Münster, the Martinstor, the
Schwabentor and the Breisacher Tor, the Historisches Kaufhaus and the Kornhaus, the two town halls and Sankt Martin, the Haus zum Walfisch, the Adelhauser Kirche, the Augustinermuseum in its former monastery, the Basler Hof, the Augustinerplatz with the last of the town wall, the inn Zum Roten Bären on Oberlinden, the Schwabentorbrücke with its towers and the Kronenbrücke with the four bridges before today's, the Colombischlössle, the Theater, the university's
church and Alte Universität, its Kollegiengebäude I, II and III and its library, the Ganter brewery, the Hauptbahnhof (its three buildings, each at its
years) and the Konzerthaus beside it, the Herz-Jesu-Kirche across the railway and the Hauptfriedhof beyond it, the Stadtgarten and its music pavilion, the Alter Friedhof with its chapel, the Schlossbergbahn up the hill, on the Schlossberg the tower, the Kastaniengarten and the Bismarckturm, and in the Wiehre the Johanneskirche, the Christuskirche,
the Alter Wiehrebahnhof, the Wasserschlössle, the Hildaturm and the Lorettokapelle, and further out the Seeparkturm, the Gaskugel, the Dreisamstadion and the Europa-Park Stadion. Two looks — colour, and an ink engraving.

    npm install
    npm run dev          # http://localhost:5173
    npm run build        # dist/

Drag to move, scroll to zoom, right-drag to turn. Click a landmark or its label to highlight it and open its card;
the card's name stays on top while the rest scrolls: all the photos of the place, each with its caption and credit;
click any of them to open it large in the viewer (← → to move, Esc to close).
The years at the top put an old plan of the city on the ground and show the city of that year: the buildings that
stood then rise out of the ground and the others sink into it. It is an estimate read off the plans, and the line
under the years says how much of it is a guess: today's buildings appear in the shape they have today; buildings
that are gone are drawn as plain houses where the plan of 1920 shows one (where they stood is the plan's; their
height, roofs and colours are assumed); and in **Nov 1944** what the raid destroyed stands in ruins (how much of
each house was left is assumed). **Today** brings everything back.
**C** (or the button) switches between colour and ink; **Esc** closes the card.
The viewer speaks English, German and Spanish (the button beside the «?», showing EN, DE or ES; `?lang=de` in the address also works);
the landmarks' cards and the photos' captions are translated too.
**L** (or the «Names» button) shows or hides the landmarks' names. Shown, only those of the part of the city in view
appear, and of two that would overlap, the nearer one; hidden, a landmark shows its name under the pointer.
**H** (or the «Panels» button) puts away the title, the search, the years and the «?» for a clear view of the city;
a landmark's card still opens, and a small tag in the corner says which year is shown (a click on it brings the
panels back). It is not remembered: a reload brings the panels back. **F** (or «Full screen») fills the whole
screen, without the browser's bars; **Esc** leaves it. Where the browser cannot (the iPhone), the button is not shown,
nor on a phone's narrow screen (F still works). **K** (or «Landmarks») opens the list of landmarks on the left, by
district: a click flies to one and opens its card; one that does not stand in the year shown is dimmed, and a click on
it moves the timeline to a year it stood in.

Inspired by [«Buenos Aires, de 1867 a 1950»](https://github.com/mormonnegro/baires-interactivo) by @mormonnegro
(<https://baires.mormon.garden>). The code here is new, written from scratch in English, but the ideas are theirs:
a city drawn on its own map, hand-made landmarks built from simple solids, and every fact with its source.

To work on it, read [`CONTRIBUTING.md`](CONTRIBUTING.md): the rules (nothing invented, every year historically
accurate), the setup, what is generated from what, and what to run before sending a change.

## How it is made

| Step | File | What it does |
|---|---|---|
| 1 | `tools/osm.mjs` | Downloads buildings, building parts, streets, rail/tram, lifts (funiculars and cable cars: the Schlossbergbahn), water, green areas, vineyards, the cemeteries and the squares and steps mapped as relations, the outlines of bridges for the old town from OpenStreetMap (Overpass) into `sources/osm/`. A layer added later is fetched by a plain run, which downloads only what is missing. |
| 1b | `tools/terrain.mjs` | Downloads the open Terrain Tiles (zoom 15) over the area and writes an elevation grid every 4 m, relative to the ground at the Münster: `public/data/terrain.bin` and `.json`. The Schlossberg rises 175 m above the old town. |
| 1c | `tools/plan.mjs` | Fetches eight of the city's georeferenced historical town plans (1838 to 1981) over the same area, two requests each, and writes them as scanned, see-through where a sheet ends: `public/plan/<year>.webp` and `plans.json`. |
| 2 | `tools/city.mjs` | Converts that to local metres and writes `public/data/city.json` (1.9 MB). Buildings claimed by a hand-made place (`src/places/osm-ids.js`) are tagged with its key; the ground a place covers (`PLACE_AREAS`) goes into `areas`. |
| 3 | `src/buildings.js` | Turns each footprint into walls and a roof (gabled, hipped, pyramidal, skillion, flat) from its OSM tags. What OSM does not say is filled in and **counted as assumed**. |
| 4 | `src/ground.js` | The ground, in tiles of 768 m: two small maps of what each point is (street, green, water, and which kind), which the shader turns into crisp, painted surfaces at any zoom — coarse ones of the whole city always, sharp ones of its own for a tile looked at from near; a vineyard gets its rows of vines, run across the slope (assumed); the terrain's shape; the old plan of the year picked, as a small picture of the whole and each near tile's piece as scanned; and the Bächle and the rails as ribbons on it. |
| 1d | `tools/ages.mjs` | Works out which buildings stood at each stop of the timeline, and which lay in ruins, by reading the old plans under every footprint (built-up tint, the houses the plan of 1920 draws one by one, the black of the 1944 damage map, the hatched “destroyed blocks” of 1955), plus the few construction years OpenStreetMap has. Also cuts the buildings that are gone today out of the plan of 1920: `public/data/ages.json`. An estimate, not recorded dates; the rules are at the top of the file. |
| 1e | `tools/future.mjs`, `src/future.js` | The one stop that lies ahead, **2042**: the year the city gives for the last buildings of Dietenbach, the district planned in the west. The tool fetches the city's own open plan data — its 3D model of the largest volumes the first phase's development plan allows, and the buildable areas of Kleineschholz with their heights — and writes `public/data/future.json`. The viewer draws them as pale, bare blocks and says they are planning law, not buildings; everything else stands as today, which is an assumption. |
| 3b | `tools/tiles.mjs`, `src/city.js` | The generic city as three sets of meshes (today's buildings, the lost ones, the ruins), cut into tiles of 384 m and **prepared ahead** by `tools/tiles.mjs` (`public/tiles/`, not in git: made by itself when the viewer is served or built). The page loads the tiles within the fog's reach of the camera and lets go of the others, so its memory does not grow with the map; only the part in view is drawn, with its shadows. |
| 4b | `src/timeline.js` | The timeline: picking a year lays that year's plan on the ground (in colour as scanned; in ink redrawn with the viewer's ink and paper) and the city follows (`src/city.js`): the buildings that stood then, the lost ones and the ruins rise, the rest sink, each a moment apart (the shader in `src/look.js` does it); “Today” brings the OpenStreetMap ground and every building back. |
| 4b | `src/trees.js` | OSM's trees and tree rows, and trees filling OSM's woods (none within 4 m of a building, so no crown grows through a wall), as instanced lumpy crowns and trunks, in tiles made and let go as the camera moves, drawn more plainly the further away they are. |
| 4c | `src/look.js` | The shader: façades (windows, frames, shutters, doors), roof tiles and ridges, stone, cobbles, grass, water, foliage; the ink look (sepia paper, ink, hatching laid on the surfaces) and the highlight of a selected landmark. |
| 4d | `tools/photos.mjs`, `src/places/photos.js`, `src/photos.js` | The photos: the list with captions, the tool that fetches them from Wikimedia Commons with author, date and licence (public domain or Creative Commons only), and the viewer. |
| 5 | `src/places/` | The hand-made landmarks. Each file exports `PLACE` (facts, sources, assumptions, card) and `build()`. |
| 6 | `src/main.js` | The scene, light, camera (three.js `MapControls`) and labels. |
| 6b | `src/sky.js` | The sky: a dome around the camera, pale blue overhead and haze at the horizon (the fog's colour); all paper in the ink look. An illustration choice. |
| 6c | `src/search.js` | The address search: an address of today, turned into coordinates by Nominatim only when the form is sent. The viewer flies there, marks it, and says since which plan a building stands on that spot (the same estimate as the timeline); outside the area drawn, how far from the Münster it lies. |

The page (`index.html`, `src/style.css`): the title, the search and the list of landmarks on the left, the years
with their note (what changed by then, in a visitor's words; it can be put away, and starts put away on a screen
1000 px wide or less) in the middle, a landmark's card on the right, and a «?» in the bottom corner that opens how to
move, what is shown and the credits. Below 1440 px the years move down beside the buttons, below 1000 px into a row
of their own above them; the panels end above them. No label sits half under a panel: it is left out, or, if it is
the selected one, moved out from under it (`src/labels.js`, with the panels' places measured in `src/main.js` only
when one changes). A panel that scrolls fades out at its foot while there is more below.

While the page starts (`src/loading.js`), a line in the middle says what it is doing, with a bar: the map's files as
they arrive (their sizes are written into the tiles' index), then the ground, the landmarks and the buildings in
sight; in a step that cannot say how far along it is (the page is too busy), a piece of bar goes to and fro. The
city's tiles start coming at once, alongside the map's files. Until the city stands only the plan and that line are
shown: the controls marked `inert data-wait` in `index.html` take no click or key and, with the title, the years and the «?»,
are hidden (`body.loading`, `src/style.css`; a new control that needs the city gets the same two attributes and a
place in that rule), and the labels stay hidden; they all come in with the first frame drawn.

The first view: while the map's files arrive, the city's plan of 1838 — the whole sheet, its title centred over the map and its street
index, the oldest stop of the timeline — fills the screen behind the loading line, turned upright (`public/cover/1838.webp`, put
together from that plan's tiles by `node tools/cover.mjs`, credited under it). As soon as the ground is laid
(streets, water, woods) it is drawn and fades in over the sheet; the buildings and the landmarks, held under it
meanwhile, rise out of it together once all in sight have arrived — the timeline's own rise, from a stop at which
nothing stands (`EMPTY` in `src/main.js`).

Coordinates (`src/geo.js`): metres from the Münster; x east, y up, z south.

### Tools

| Command | What it does |
|---|---|
| `npm run osm`, `npm run terrain`, `npm run city` | Download OSM and the terrain, and build `public/data/`. |
| `npm run plan` | Download the old plans and build `public/plan/`. |
| `npm run ages` | Read the plans under every building and write `public/data/ages.json` (`-- --debug` also writes pictures of what was read into `shots/`). |
| `npm run tiles` | Prepare the city's tiles in `public/tiles/` (gzipped, about 45 MB; 15 s). Runs by itself when they are missing or out of date. |
| `node tools/cover.mjs` | Put the plan of 1838 together, the whole sheet turned upright, as the picture that fills the screen while the page starts (`public/cover/1838.webp`, about 410 KB). Again only if that plan's tiles change. |
| `npm run future` | Fetch the city's plans for the new districts and write `public/data/future.json` (the stop of 2042). |
| `node tools/photo-search.mjs "words"` | Lists candidate photos on Wikimedia Commons with licence, author and date. |
| `npm run photos` | Fetches the photos listed in `src/places/photos.js` into `public/photos/`. |
| `npm run check -- <key>` | Checks a place against its own sources. |
| `npm run check-text` | Checks the viewer's words and the landmarks' cards in English, German and Spanish (`src/text/`) against each other and the code; `node tools/check-text.mjs --stamp <lang> [keys]` marks a landmark's translation as up to date. |
| `node tools/shot.mjs out.png [--view …] [--ink] [--select key] [--viewer] [--lang de] [--about]` | A headless screenshot. |
| `node tools/pace.mjs [--hide a,b]` | Frame time, triangles and the browser's memory, with a watchdog. |

The screenshot and pace tools always kill their test browser at the end and stop themselves after a time limit.
They run on macOS, Linux and Windows; `tools/browser.mjs` holds what differs (where Chrome for Testing is, which
GPU it uses, how it is killed and how its memory is read).

### Stack

Plain JavaScript, no framework. [three.js](https://threejs.org) for 3D, [Vite](https://vite.dev) for the dev server
and the build, Node for the tools, and [playwright-core](https://playwright.dev) with Chrome for Testing for
screenshots (`node tools/shot.mjs`).

## Adding a landmark

1. Find its OSM outline. If OSM already has `building:part`s for it, start from those (as the Münster does).
2. Add `src/places/<key>.js` with `PLACE` and `build(kit, parts, city, ground)` (the last two only when needed: the
   city's data, and the ground's height at a point, for pieces spread over uneven ground). The kit (`src/kit.js`) has `box`, `cylinder`,
   `pyramid`, `prism`, `beam` and `put` (any three.js geometry), all in the place's own metres.
3. List its outline in `src/places/osm-ids.js` and its module in `src/places/index.js`, then `npm run city`
   (and `npm run ages`, so the timeline knows the ground is taken). A landmark OSM maps as a point and not as a
   building (the Schlossbergturm) lists nothing and places itself at its coordinates. An outline with building:parts
   inside reaches the place only as its parts; if they cover just some of the building (the Konzerthaus: the halls,
   not the foyers), name the outline in `KEEP_OUTLINE` in the same file and it comes along as well. A place that is
   more land than building (a cemetery, a park) names its ground in `PLACE_AREAS` there: the viewer lights all of it
   with the place, and a click on it picks the place (`src/area.js`).
   If it was not always there, give `PLACE.since` (the year, with its source): the timeline puts it away before.
   If it stood in 1944, say what the air raid of 27 November 1944 did to it, with the source:
   `PLACE.war = { state: 'ruin' | 'damaged' | 'spared', rebuilt: year | null, source }`. A `'ruin'` is drawn as a
   roofless shell of its outline (assumed, like the other ruins) from the stop of November 1944 until `rebuilt`
   (without a year: only at that stop); the note of that stop lists the landmarks by what happened to them. Where
   no source says, leave it out.
4. `npm run check -- <key>`: it must build, stay under budget (25,000 vertices for a building, 90,000 for a group),
   fall where its coordinates say, and match its sourced height and length.

**Facts need sources; guesses are called guesses.** Every year, height and measurement in a place comes from a
source you can reopen (a page, a photo, OSM), and the file says which. What had to be made up for the model to close
(the pattern of the tracery, a hidden side) goes under `assumptions`, and the card says so to the reader too.

## Publishing

The site is a static build (`npm run build` → `dist/`, about 460 MB in 1,600 files), published on
Cloudflare as a [Worker that only serves static files](https://developers.cloudflare.com/workers/static-assets/):
Cloudflare builds it from this repository on every push to `main`. Serving files that way is free with no traffic
limit, which matters here: one visit that moves through the city and the years can download a good part of those
460 MB.

Set up once, in the Cloudflare dashboard (Workers & Pages → Create → Import a repository → this repository):

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

- `wrangler.jsonc` says what is published: the Worker's name and the folder it serves (`dist/`); no code runs on
  Cloudflare. `npx wrangler deploy --dry-run` after a build checks it without publishing.
- Node comes from `.node-version` (22). The build needs nothing outside the repository: the tiles are made from
  `public/data/` during the build (`vite.config.mjs`), and `sources/` is never needed.
- Cloudflare compresses the JSON files, but not a file of a kind it does not know: the tiles are gzipped by
  `tools/tiles.mjs` (271 MB down to 44 in December 2026) and unpacked in the page (`src/loading.js`). Their names
  have no comma (`<column>_<row>.bin.gz`): Cloudflare answers a name with one with a redirect first.
  `public/data/terrain.bin` (12 MB) goes as it is: gzip saves little on it (to 9.9 MB).
- `public/_headers` (copied to `dist/`) lets browsers keep the scripts for a year (their names change with their
  contents); data, tiles, plans and photos are asked for again, so a regenerated city reaches visitors at once.
- Cloudflare's free plan takes at most 20,000 files and 25 MiB per file; the build warns when a file comes near
  (`public/data/city.json`, 22 MiB in December 2026, grows with the map) — `CONTRIBUTING.md`, «Known limits».
- A push that changes nothing a visitor sees still rebuilds and redeploys (the free plan's build allowance is shown
  in the dashboard).
- Cloudflare Pages would do as well (same limits, an address on `pages.dev`, no `wrangler.jsonc`); the Worker was
  chosen in December 2026 because Cloudflare now builds new projects that way.

## Data and licences

- Code: MIT (`LICENSE`).
- Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. `public/data/city.json`
  is derived from it and keeps that licence; the viewer shows the credit (under the «?»).
- Address search: [Nominatim](https://nominatim.org), with OpenStreetMap data. What is typed in the search box is
  sent to it, once, when the form is sent; nothing else leaves the page.
- The old plans of the timeline (1838, 1875, 1903, 1920, 1944, the damage map of November 1944, 1955, 1981): the
  city's «Historische Stadtpläne», scanned and georeferenced by its survey office.
  [Datengrundlage: Stadt Freiburg, www.freiburg.de](https://geoportal.freiburg.de/freigis/),
  [Datenlizenz Deutschland – Namensnennung – Version 2.0](https://www.govdata.de/dl-de/by-2-0). Changed here: cut to
  the area and compressed. Each plan's record in the city's catalogue is linked from the timeline.
- Terrain: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, on AWS Open Data), built in Europe
  mostly from Copernicus EU-DEM and SRTM ([attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)).
  Everything stands on the lowest ground under it; the woods are OSM's, the trees inside them are placed by the viewer.
- Facts about the Münster: English and German Wikipedia (CC BY-SA), cited in `src/places/muenster.js`.
