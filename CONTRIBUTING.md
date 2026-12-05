# Contributing

Thank you for wanting to help. This is a viewer of Freiburg im Breisgau through time: today's city from
OpenStreetMap, the city's own old plans under it, and landmarks made by hand. `README.md` explains how it is made;
this page is what you need to work on it.

## The rules that do not bend

1. **Nothing is invented.** Every year, architect, name and measure carries its source in the file: which page, and
   the words taken from it. What was filled in so a model closes (heights, the number of windows, the side no photo
   shows) is an **assumption**: it is listed in the file and told to the reader on the place's card. When two sources
   disagree, the card says so instead of choosing. When no source says, it is left out.
2. **Historically accurate at every year.** The timeline shows the city of each year, so a building appears from the
   year it stood (`since`), disappears from the year it was gone (`until`), and lies in ruins after the raid of
   27 November 1944 if a source says it did (`war`). A place that was rebuilt differently is several places, one per
   building (see the Hauptbahnhof: three files); a part of it that came or went (a tower, a spire) is drawn only in
   its years (`kit.during`, «Adding or changing a landmark»).
3. **Positions come from data**, never from memory: OpenStreetMap outlines, coordinates from a second source, or a
   footprint traced from one of the city's georeferenced plans (and the file says which plan and how exact it is).
4. **What the plans tell is an estimate.** Which ordinary buildings stood in which year, the buildings that are gone
   and the ruins are read off the old plans by `tools/ages.mjs`: an inference, not a record. Wherever it is shown,
   it says so. Keep it that way.
5. **Photos**: public domain or Creative Commons only, from Wikimedia Commons, each with its author, date and
   licence (`tools/photos.mjs` records them and refuses anything else). Look at a picture before writing its caption.
6. **Manners with other people's servers**: one request at a time, at least 2.5 seconds apart, as
   `historic-maps/1.0 (viewer of old city maps)`, with no personal data. No crawling.
7. **Nothing personal in the repository**: no real names, e-mail addresses or paths of your machine in files or
   commits. Contributors are credited by their GitHub user name.
8. Everything is in **English**: code, comments, texts, commit messages. Plain JavaScript, no framework.

## Setting up

    npm install          # Node 22 or newer
    npm run dev          # the viewer, http://localhost:5173
    npm run build        # must always pass

The viewer runs straight away: everything it shows is in `public/`. Two more things are only needed for some work:

- **Screenshots and the speed test** (`node tools/shot.mjs`, `node tools/pace.mjs`) use Chrome for Testing, never
  your everyday browser: `npx playwright-core install chromium`, once. They work on macOS, Linux and Windows
  (`tools/browser.mjs` holds what differs).
- **The downloads** (`sources/`: the OpenStreetMap extract, terrain tiles, plan scans, original photos) are not in
  the repository. Fetch them when you need to regenerate data — adding a landmark does:
  `node tools/osm.mjs --refresh`, `npm run terrain`, `npm run plan`, `npm run photos` (a few minutes).

## What is generated, and from what

Do not edit `public/data/` or `public/plan/` by hand.

| File | Made by | From |
|---|---|---|
| `public/data/terrain.*` | `npm run terrain` | open terrain tiles, over `BOUNDS` (`src/geo.js`) |
| `public/plan/<year>/` (a small picture and tiles), `plans.json` | `npm run plan` | the city's historical plans (its map service), over the same area |
| `public/cover/1838.webp` (the plan of 1838, the whole sheet upright, filling the screen while the page starts) | `node tools/cover.mjs` | the tiles of `public/plan/1838/`: run it again after `npm run plan` |
| `public/data/city.json` | `npm run city` | `sources/osm/` and `src/places/osm-ids.js` |
| `public/data/future.json` | `npm run future` | the city's open plan data for Dietenbach's first phase and Kleineschholz (`tools/future.mjs` names each source); `sources/future/` holds the downloads |
| `public/data/ages.json` | `npm run ages` | `city.json`, the plans, and the places' `since` / `until` / `footprint` |
| `public/tiles/` (**not in git**: about 45 MB, gzipped) | `npm run tiles` — or nothing: `vite.config.mjs` runs it whenever the viewer is served or built (the tools' own servers too) and it only works when its sources changed | `city.json`, `ages.json`, the terrain, and the code that shapes a building (`src/city.js`, `src/buildings.js`) |
| `public/photos/` | `npm run photos` | `src/places/photos.js` and Wikimedia Commons |
| `public/data/districts.json` (the district of each landmark, for the «Landmarks» list) and `LANDMARKS.md` | `node tools/landmark-candidates.mjs` | OpenStreetMap's district boundaries (`sources/osm/candidates-*.json`) at each place's `coordinates` |

After `npm run city`, run `npm run ages`. After either, run the checks below and look at what changed.

## Adding or changing a landmark

Each landmark is one file in `src/places/` exporting `PLACE` (facts, sources, assumptions, the card) and `build()`
(its shape, out of simple solids from `src/kit.js`). The steps are in `README.md` («Adding a landmark») and, in
full, in `.claude/skills/add-landmark/SKILL.md` — written for Claude Code, but it is the checklist for a person too.
In short: find it in the data, research with sources, write the file, register it last in `src/places/index.js`,
add its outline to `osm-ids.js` and its photos to `photos.js`, regenerate, check, look at it from several sides.

What a place can say about time (all optional, all sourced; the comment at the top of `src/places/index.js` has
the details):

| Field | Meaning |
|---|---|
| `since` | the year it stood; hidden at the stops before |
| `until` | the year it was gone; hidden from then on, and today |
| `war` | what the raid of 27 November 1944 did: `'ruin'`, `'damaged'` or `'spared'`, the year it stood again, the source |
| `footprint` | for a place that is gone and has no outline in OpenStreetMap: its outline, traced from an old plan |

When only part of a building changed — a tower added later, a spire lost in 1944, a roof rebuilt otherwise — the
place stays one place, with one label: in `build()`, `kit.during({ since, until })` gives a builder like `kit`
(`frame`, `osm`) for the pieces that stood only in those years, read as `since` and `until` are for a whole place.
They come and go with the timeline inside the place (Sankt Martin: no tower before 1893, the spire of 1893 until
1944, today's tower after). A building rebuilt as a different building is still several places (the Hauptbahnhof).
`npm run check` counts every period in the budget and takes the tallest for the height.

A place stands as a whole on the lowest ground under its OSM outlines. A place spread over uneven ground — a garden,
whose rose bushes and fountain rims are far from the outline it hangs on — reads the ground itself: `build(kit,
parts, city, ground)`, where `ground(x, z)` is the height of the viewer's terrain at a point in world metres, in the
place's own metres (0 is where the place stands; `groundFor` in `src/kit.js`). The Stadtgarten uses it; the
Hauptfriedhof gives each of its buildings, up to 300 m apart, its own foot (`kit.osm(…, { lift })`, and `y` in a frame).

A place that is more land than building — a cemetery, a park, a square — names its ground in `PLACE_AREAS`
(`src/places/osm-ids.js`): OSM areas (landuse, leisure, a pedestrian area…) from any layer `tools/osm.mjs` fetches.
`tools/city.mjs` copies them into `city.json`'s `areas`, and the viewer lays them on the terrain under the place
(`src/area.js`): unseen at rest, lit with the place when it is hovered or picked (a glow in colour, red in ink, with
the edge drawn), a click anywhere on it picks the place, and the camera frames all of it. The ground map still draws
it as it always does. A building of another place standing on it is picked first (the Schlossbergbahn's station in
the Stadtgarten). The outline is today's at every year: if the place grew or shrank, say so in its `assumptions`.
`npm run check` fails if an area named is not in `city.json` (the Hauptfriedhof is a relation, `landuse=cemetery`:
the layer `cemeteries` brings those; the Augustinerplatz and its steps are relations too, `highway=pedestrian` with
`area=yes` and `area:highway=steps`: the layer `squares` brings those; the outlines of bridges, `man_made=bridge`,
come in the layer `bridges`).

A square may have no building of its own (the Augustinerplatz): then the place stands on its ground — `ground()` and
the place's lift come from its `PLACE_AREAS` rings, as they would from its OSM outlines (`src/main.js`,
`tools/check-place.mjs`), its `PLACE.coordinates` are checked against that ground, and `build()` reads the rings from
`city.areas` (the fourth argument's `city` is the whole `city.json`) to set its pieces on: a wall taken from the
square's edge, steps cut into their outline, monuments at OSM's points. Where the viewer's terrain (a 4 m grid) is
smoother than the square — the Augustinerplatz has a step of 2.5–3 m that the terrain does not — follow the terrain
and say so on the card.

A bridge is a place of the same kind: its OSM outline (`man_made=bridge`) is its ground, and its towers or houses, if
it has any, are its parts (the Schwabentorbrücke; the Kronenbrücke has none). The viewer's rivers are painted on the
ground, not cut into it, so there is no bed under the deck: draw what stands on the deck at the height of the street —
kerbs, railings, parapets, lamps, towers, statues — and leave the arches and piers out, saying so on the card.
`src/places/bridge.js` has what bridges share: the straight sides of an outline, the river bed across a line (read
off the viewer's water and green in `city.json`), railings, parapets, kerbs and lamps. A crossing rebuilt over the
years is one place with each bridge in `kit.during()` (the Kronenbrücke has five).

What OSM maps that is neither a building nor ground can still reach a place through `city.json`: the track of the
Schlossbergbahn comes as `lifts` (the OSM layer `lifts`, `tools/osm.mjs`; `tools/city.mjs` keeps funicular tracks,
station areas and stops), and `src/places/schlossbergbahn.js` draws it on `ground()`. A layer added like this one is
fetched on another machine by a plain `node tools/osm.mjs` (no `--refresh`): it downloads only the layers it lacks.
`npm run city` stops with that advice if the layer is missing (for `cemeteries` and `squares`, both added on 4
December 2026, and `bridges`, 5 December, it goes on without them and says so).

Budget: a single building under 25,000 vertices, a group under 90,000. Model what a draughtsman would draw from a
distance — volumes, roofs, towers, rows of openings — not interiors or mouldings.

Which landmark to make next: [`LANDMARKS.md`](LANDMARKS.md) lists the candidates district by district — what is made,
what is on the map and waiting, what waits for the map to reach it. `node tools/landmark-candidates.mjs` writes it
from OpenStreetMap (run it again after making one or moving the map's edge: it also writes the district each landmark
is listed under in the viewer, `public/data/districts.json`; a new landmark not run through it is listed under
«Elsewhere»); add by hand, between its two marks,
the places people ask for that it cannot know. The map grows first; landmarks follow little by little.

## Keeping the map data fresh, and growing the map

- **Fresh OpenStreetMap data**: `node tools/osm.mjs --refresh`, then `npm run city && npm run ages`, every check, and
  a look at the difference in `public/data/city.json` (a mapper may have moved an outline a landmark stands on).
  Commit the regenerated data with the refresh. `city.json` says in `osmDate` how recent the OpenStreetMap data
  it was made from is (the download's date, not the day it was made): mappers edit every day, so two machines with
  downloads a few days apart make slightly different cities — `git pull` before regenerating, and the newer download
  wins. A refresh that gives up half way (the public servers often do) keeps what arrived for six hours: run it again.
- **A larger area**: move `BOUNDS` in `src/geo.js`, then `npm run terrain`, `node tools/osm.mjs --refresh`,
  `npm run plan`, `npm run city`, `npm run ages`. Before that, check how far each old plan reaches over the new
  area: where a sheet does not reach, nothing is shown standing at that year, and the viewer says so. The city is
  drawn in tiles (`src/city.js`), and so are the ground and the plans (`src/ground.js`, `tools/plan.mjs`): a coarse
  picture of the whole is always there, and only the tiles looked at from near are held sharp. So what a larger
  map costs is the buildings (memory and download of `city.json`), not the pictures.
- `tools/osm.mjs` asks the public Overpass server and two public mirrors in turn, refuses an answer whose data is
  more than two days old (a mirror once served the map of four months before), and writes nothing unless every
  layer arrived; when all are busy, try again later.

## Where to grow next

The old plans decide. From the measurements made while growing (how much of an area each sheet covers):

| Area | What the plans cover |
|---|---|
| Oberau | Done: the east edge is 7.880, where the plan of 1903 ends (1920 goes on whole to 7.883; 1875 ends at 7.8765). Further east only the plans from 1920 on reach. |
| More of Herdern | Done to 48.017. Between 48.011 and 48.017 only the plan of 1920 reaches (91 % of the first 200 m, 67 % at the edge): nothing is known there before 1920. North of 48.017 it covers about half and less: about 1,000 buildings to 48.021 with no reading before 1944. |
| The south of the Wiehre (Lorettoberg) | Done to 47.971. Only the plan of 1920 reaches (whole to 47.975, 91 % at the edge): nothing is known there before 1920. South of 47.971 it covers 78 % and less. |
| West of the Stühlinger, north of Haslach | Done to 7.820 (30 November): in the strip 7.820–7.830 the plan of 1903 covers 71 % (all of it between 47.979 and 48.012) and that of 1920, 58 %; 1875 does not reach. West of 7.820 the plan of 1903 covers 20 % and that of 1920 25 %: mostly no reading before 1944. |
| East of the Oberau, towards the Waldsee | Done to 7.890 (30 November): in the strip 7.880–7.890 the plan of 1920 covers 64 % and nothing older reaches. East of 7.890 it covers 32 %, east of 7.900 4 %. |
| Haslach, Weingarten, Betzenhausen | Done to 7.790 (30 November): past 7.820 the plans of 1903 and 1920 cover a fifth and a quarter of the first kilometre, then nothing; the sheets of 1944, of the damage map and of 1955 reach 7.787. These districts are on the timeline from 1944 on: in 1944 mostly fields. |
| The Mooswald, Zähringen, the Waldsee, Littenweiler | Done to 48.029 north and 7.911 east (30 November): as far as the sheets of 1944, of the damage map and of 1955 go (48.030, 7.912). The plan of 1920 reaches there with its corners only. Littenweiler's southernmost streets lie below the south edge (47.971): the owner's choice. At the east edge the hills are cut off where the terrain ends. |
| The rest of Sankt Georgen and of the Rieselfeld, the ground of Dietenbach | Done to 7.755 west and 47.964 south (30 November – 1 December): where OpenStreetMap's outlines of those districts end, and the last growth the owner asked for. The sheets of 1944 and of the damage map cover about three quarters of the area now, that of 1955 84 %, that of 1981 all of it: the far west is on the timeline from 1981. West of the frame of the 1955 sheet its margin — the index of streets — lies on the ground: the sheet as it is. |
| Anything further | Every edge now sits where the plan of 1920 gives out. The plans of 1944, 1955 and 1981 cover all of 7.787–7.913 and 47.945–48.031: growing further means districts that appear on the timeline in 1944 at the earliest. |

### Every plan of the city's series, and how far each reaches

The service offers 20 plans (`stadtplan_<year>`; the viewer uses eight). Measured on 30 November 2026 on small
pictures of each sheet (1 pixel about 23 m), so the figures are rough; a sheet's margin and title count as covered
(on the plan of 1914 the lettering «STADT FREIBURG» lies over the north of Herdern, from about 48.014). Today's map
is 27 km².

| Plan | Longitude | Latitude | Area | Of today's map | Used |
|---|---|---|---|---|---|
| 1838 | 7.833–7.867 | 47.985–48.008 | 3 km² | 13 % | yes |
| 1875 | 7.830–7.877 | 47.979–48.014 | 13 km² | 50 % | yes |
| 1903 | 7.817–7.881 | 47.979–48.012 | 17 km² | 62 % | yes |
| 1914 | 7.818–7.892 | 47.975–48.017 | 26 km² | 91 % (margin included) | no |
| 1920 | 7.807–7.904 | 47.959–48.026 | 29 km² | 86 % | yes |
| 1937 | 7.785–7.915 | 47.946–48.030 | 89 km² | 100 % | no |
| 1944 | 7.787–7.913 | 47.945–48.031 | 90 km² | 100 % | yes |
| Nov 1944 (damage) | 7.787–7.912 | 47.955–48.030 | 75 km² | 100 % | yes |
| 1953 (field names) | 7.768–7.912 | 47.954–48.030 | 89 km² | 100 % | no |
| 1955 | 7.769–7.912 | 47.954–48.030 | 88 km² | 100 % | yes |
| 1965 | 7.747–7.926 | 47.954–48.048 | 140 km² | 100 % | no |
| 1973 | 7.746–7.927 | 47.953–48.042 | 132 km² | 100 % | no |
| 1981 | 7.676–7.956 | 47.929–48.068 | 317 km² | 100 % | yes |
| 1984 | 7.786–7.899 | 47.954–48.031 | 71 km² | 100 % | no |
| 1989, 1992, 2000, 2010, 2015 | not measured | | | | no |
| 2020 | 7.645–7.947 | 47.895–48.078 | 445 km² | 100 % | no |

What the unused ones could give (seen on one sample of each in Herdern, not yet read by `tools/ages.mjs`):
the plan of 1937 is the same drawing as that of 1944 in an earlier state — the same blocks tinted tan, the same
public buildings in red, a few blocks fewer — and reaches as far, so it would add little: only what was built
between 1937 and 1944. The plan of 1914 draws buildings in olive on a plain sheet and would give a stop between
1903 and 1920. Those of 1965 and 1973 would fill the gap between 1955 and 1981. A new stop needs its own reading
rule in `tools/ages.mjs`, set by eye on the `--debug` pictures, its record in `tools/plan.mjs`, and a note for the
timeline.

The sources, to look at a plan before deciding: the city's viewer with the historical plans switched on,
<https://geoportal.freiburg.de/freigis/> (layers «hist_1838», «hist_1875», «hist_1903», «hist_1944», «hist_1981»
and the others of the series), and the city's catalogue of geodata, <https://geodaten.freiburg.de/geonetwork/>
(each plan's record is linked from `tools/plan.mjs`; the record
<https://geodaten.freiburg.de/geonetwork/srv/api/records/ad1ae3cc-535a-414e-94d5-c80817500497> was noted by the
owner and has not been read yet). The pictures come from the map service
`https://geoportal.freiburg.de/wms/verma_stadtplan_hist/verma_stadtplan_hist`. These sites may be unreachable from
some networks.

## The stop that lies ahead (2042)

The timeline has one stop after «Today», and the rule «nothing invented» holds there too — only more strictly,
because nothing at that stop exists.

- **The year is the city's**: 2042, «Fertigstellung der letzten Gebäude des neuen Stadtteils» Dietenbach. One
  stop only (the owner's choice: the timeline is to stay short), so Kleineschholz, due in 2033, shows there too.
  The sentences and their pages are quoted in `src/future.js`.
- **What is drawn is planning law**, from the city's open data (Datenlizenz Deutschland – Namensnennung 2.0): the
  largest volumes the development plan of Dietenbach's first phase allows (the city's own 3D model, 204 blocks)
  and the areas of Kleineschholz that may be built on, at the plan's heights (30). They are drawn pale and bare,
  like an architect's model, so nobody takes them for houses, and the note says in the same breath that they are
  neither buildings nor designs.
- **What is not drawn**: the later phases of Dietenbach (the city publishes them as pictures under terms that ask
  for its consent before anything is traced: only OpenStreetMap's outline of the building site is drawn, dashed),
  the new streets, any façade or roof form.
- **Assumed, and said**: everything else stands as today; a building of today under a planned block is gone
  (an inference: `src/city.js`).
- **Its streets** are the ones OpenStreetMap maps as under construction today inside the two districts (54 on 1
  December 2026), as plain ribbons: where streets are being laid out, not a plan of all of them.
- To add a district: its geometry must be open and official, its year published by the city, and `tools/future.mjs`
  must say where each comes from. No tracing from pictures, no blocks placed by eye.

## Languages

The viewer speaks English, German and Spanish. English is the source; the other two are translations, each read by
a native speaker before it is published (the owner reads the Spanish, a German speaker the German).

- **Which one is shown** is decided before anything is drawn, by the small script at the top of `index.html`:
  `?lang=de` in the address, else the visitor's last choice (kept in the browser), else the browser's languages,
  else English. The choice is the button beside the «?» (it shows EN, DE or ES; on a phone it stands under the title), which opens the three, each named in itself; picking one reloads the page with `?lang=`.
- **The viewer's own words** (buttons, notes, messages) are in `src/text/en.js`, `de.js` and `es.js`, key for key.
  The code asks for them with `t('key', { name: … })` (`src/i18n.js`); the words written in `index.html` carry
  `data-t…="key"` attributes and are replaced at start (the English stays in the file as the fallback). A text
  with HTML keeps the same tags in every language. Numbers go through `num()` (6,900 · 6.900 · 6900).
- **`npm run check-text`** must pass: every key translated, no key left over, the same `{names}` and tags, every
  key used, and the plans' English notes the same as `public/plan/plans.json` (written by `tools/plan.mjs`: change a
  note there and its translations are out of date).
- **A new text**: add it to all three files in the same change. If you cannot write one of the languages, say so in
  the pull request rather than leaving a machine guess unmarked.
- **The landmarks** (name, subtitle, years, card, assumptions, photo captions) are translated in
  `src/text/de-places.js` and `es-places.js`, one entry per place, loaded only for the language shown. The English in
  `src/places/<key>.js` and the captions in `src/places/photos.js` stay the source. Each entry carries two
  fingerprints of the English it was made from (`from` for the card, `captionsFrom` for the captions, in order,
  `src/text/fingerprint.js`): when the English changes, the page shows the English card or captions for that place
  (and says why in the console) until the translation is brought up to date. Then
  `node tools/check-text.mjs --stamp de <key>` (and `es`) writes the new fingerprints: stamp only after the
  translation really says what the new English says.
- **How the landmarks are translated**: in German the place keeps its own German name («Freiburger Münster») and the
  subtitle is left empty unless it says more than the name; in Spanish the name is translated only where the English
  translates it («Catedral de Friburgo»), otherwise it stays German, and the subtitle is always in Spanish. A quote
  the English gives in translation from a German source is given in the German file in the source's own words,
  never translated back; if the original is not at hand, it is said without quotation marks. The same number of
  paragraphs, assumptions and captions as the English (`check-text` counts them), and no HTML.
- **Not translated**: names of places and streets (they stay German, as on the city's own plans), titles of books and
  pictures, code, comments and documentation.
- Screenshots in a language: `node tools/shot.mjs out.png --lang de [--about]`.

## Before you send a change

    npm run build
    npm run check-text          # the viewer's words and the landmarks in its three languages
    npm run check -- <key>      # for every place you touched (all of them after regenerating data): it builds, every
                                # vertex is a number (one NaN blanks the screen when the place is picked), the budget,
                                # the coordinates, the sources
    node tools/pace.mjs         # frame time and memory; prints a shader error if there is one
    node tools/shot.mjs out.png --view x,y,z,tx,ty,tz [--plan 1920] [--ink] [--select <key>]

Look at the screenshots in both looks (colour and ink) and at the years your change affects. `tools/pace.mjs` is a
must after touching `src/look.js`: a shader that does not compile takes the whole picture with it.

Then open a pull request against `main`: one subject per request, with a title that says what changed for someone
looking at the viewer («The Hauptbahnhof, a building for each period»), and in the description what is assumed,
where sources disagreed and what could not be found. If you worked with an AI assistant, leave its
`Co-Authored-By` line in the commit.

## Working with Claude Code

`CLAUDE.md` is read by Claude Code at the start of a session: the rules above in short, the commands, the working
habits. The skill `add-landmark` is the brief for building a place; several can be built side by side by subagents,
which then share the network, the city data and the test browser through `node tools/run-locked.mjs` (the skill
says how). Whatever an assistant writes is held to the same rules: sources opened, not remembered.

## Known limits (good places to help)

- A present-day building counts as old when an old plan shows something built on its ground, so some modern blocks
  stand at early years (visibly so around the station).
- Buildings that are gone are only known from the plan of 1920; their height, roofs and colours are assumed.
- The plan of 1838 does not reach the Wiehre, and that of 1875 is badly registered at the west edge.
- Landmarks that were only partly destroyed in 1944 are drawn whole; a ruin is always the whole building.
- The windows the shader paints may sit wrong on a landmark that stands on a slope (drawn openings do not).
- The Wiehre has no hand-made landmarks yet.
- Not tested on phones since the map grew.
- **The haze, and what it costs.** How far one sees is `FOG` in `src/geo.js`: the haze begins at `near` metres from
  the camera and closes at `far`. Since 1 December 2026 it is 1,900 and 5,600 m (1,500 and 4,600 before), so that
  more of the larger map shows at once: from the south-west one now sees past the station to the Seepark. The
  same number decides how much of the city and of the trees is loaded (`src/city.js`, `src/trees.js`), so a wider
  haze means more to draw and more in memory. Measured back to back on a machine whose readings were uneven that
  day: 35 ms a frame with the wider haze, 22 ms with the old one. If the viewer feels slow, put `FOG` back to
  `{ near: 1500, far: 4600 }` — nothing else has to change — and measure with `node tools/pace.mjs`.
- **Woods.** The viewer fills OSM's woods with trees (`src/trees.js`): about 290 thousand on today's map. They
  are made tile by tile as the camera comes within the fog's reach and let go as it leaves, like the city's
  tiles, so the hills do not cost memory from the other end of the map. A ceiling of a million (`MAX_WOOD_TREES`)
  only guards against a mistake in the data; past it the console says so. After growing the map towards the
  hills, look at the Schlossberg. No tree of a wood stands within 4 m of a building's footprint (`CLEAR`), so none
  grows through a wall; a landmark drawn wider than its OSM outline (the Bismarckturm) can still have a crown at
  its foot.
- **The size of one file, for publishing.** Cloudflare, where the site is published (`README.md`,
  «Publishing»), takes no file over 25 MiB. `public/data/city.json` was 22 MiB in December 2026 and grows with the
  map and with every landmark's tags; the build warns from 23 MiB (`vite.config.mjs`). When it gets there: split
  the file (by district, or the outlines apart from the rest), or let the viewer load only the tiles it already
  streams and drop what it no longer needs from `city.json`.
- **Phones.** The page lays itself out for a phone (the buttons, the years, the list and the card fit a screen 360 px
  wide), but the viewer itself has not been tried on one. With the map at full size it peaks at about 3.5–4 GB in
  the desktop test browser, more than a phone's browser gives a page (often 1–2 GB; on an iPhone the page is closed
  when it asks for too much): expect it to reload or stop there. What would help: fewer tiles and trees and no
  shadows on a small screen, measured on a real phone. Later, if phones matter: the card as a sheet that slides up
  from the bottom, half the screen tall, instead of a panel over the whole map.
- **Memory.** About 2.3 GB in the test browser with 11,000 buildings (`node tools/pace.mjs`, and `--plan 1920` for
  a year; a run varies by about 0.2 GB). Measured on 27 November 2026 by loading the viewer and giving parts of the
  scene back one by one: an empty browser 0.19 GB; the viewer 2.27; without the shadow map 2.07; also without the
  trees 2.07; the outlines 2.06; the ruins and lost houses 2.02; the whole city 2.00. So what is on screen is
  little — the shadow map 0.2 GB, all the rest under 0.1 — and about 2 GB stays with the city gone. The reading
  (an inference, not measured): it is taken while the scene is built at load, when memory peaks near 3 GB, and the
  browser keeps it; the page's own heap is about 0.5 GB of it. Agreed steps, losing nothing on screen:
  1. build the city tile by tile into compact arrays and let the raw data go afterwards; measure;
  2. then decide whether to prepare the geometry ahead of time, per tile, and load only the tiles near the camera
     (moves the work from the visitor's browser to the tools; larger).
  Halving the shadow map would save 0.1 GB but soften the shadows from far: that one loses something.
  **Step 1 is done** (`src/city.js` builds one tile at a time; `src/main.js` lets the raw data go once everything
  is built): five runs gave 1.53–1.79 GB where the same machine gave 2.24–2.28 just before, and the peak while
  loading fell from about 3.0 to about 1.8–2.0 GB. Frame time unchanged. Step 2 is still to be decided.
  On 30 November 2026, with the map from 7.820 to 7.890 (23,577 buildings, a city file of 11.7 MB): 2.2–2.3 GB
  and about 12 ms a frame on the same machine. Memory grows with the map: step 2 is what would stop that.
  **Where it sits** (`node tools/pace.mjs --where`, 30 November 2026, 23,577 buildings): the graphics process about
  1.1 GB, the page 0.7–0.8 GB, everything else 0.15. What the page itself keeps alive is small (35 MB of objects
  in a snapshot); the rest is geometry — the city 207 MB, its outlines 56, the ground 84, the street lines 16 —
  held about three times over (in the page until a tile is first drawn, and it seems twice by the graphics
  process: an inference from the totals), plus what building it leaves behind. From the readings as the map grew,
  each thousand buildings costs about 40 MB.
  **The city's geometry is now stored compactly** (`compact` in `src/city.js`: shared corners kept once, colours in
  16 bits): about 60 % of the bytes, the picture the same to the pixel (compared before and after, in colour and
  in ink). Back to back on the same machine: 1.8 GB where the old version gave 1.9–2.15.
  **Step 2 is done** (30 November 2026): the city's tiles are prepared ahead (`tools/tiles.mjs` -> `public/tiles/`)
  and the page loads the ones within the fog's reach of the camera (`FOG.far` in `src/geo.js`: 5,600 m since 1 December 2026, 4,600 m before; plus a margin) and lets go of the
  others (`streamCity` in `src/city.js`). Nothing past the fog is ever seen, so nothing on screen is lost, and the
  page never holds more of the city than the fog's circle, however large the map. What it gave, measured:
  the city is there in about 4.7 s instead of 7.5 s; **memory at today's size is unchanged** (1.9–2.0 GB; the
  map still fits inside the fog's circle almost whole); close up the picture is the same to the pixel, and in the
  far distance one pixel value in a thousand differs (the tool and the browser do not round a number alike).
  **What each part costs** (`node tools/pace.mjs --without …`, which opens the page without a part — memory
  given back later is not returned, so a part has to be left out from the start): the page with its 3D surface
  and nothing drawn 0.8 GB; the ground, the landmarks and the sky +0.2; the shadows +0.1; the sharp ground near
  the camera +0.2; the trees +0.2; the city with its outlines +0.5 to 0.6. A reading of the graphics process
  jumps by 0.3 GB from one run to the next: compare several.
  Tried and dropped: sending every tile to the graphics card the moment it arrives (the page's copy goes, but
  the graphics process takes about three times the bytes: 2.2 GB); a copy of each array instead of a view on
  the file (the file lingers as garbage). A tile's file is cut in two — today's buildings, and the ruins and lost
  houses — so that what is never drawn at «Today» does not keep the rest in memory.
  **The first growth after it** (west to 7.790, 30 November 2026): 36,225 buildings where there were 23,577, and
  2.05 GB where there were 1.9–2.0; the city is there in 6–7 s. The tiles are 216 MB, the city file 17 MB.
  **The second growth** (north to 48.029, east to 7.911, the same day): 44,864 buildings, 60 km². About 2.5 GB,
  10–14 s until the city is there, and about 40 ms a frame in the default view where the map of the morning gave
  12 to 27 (the machine's readings were uneven all day). The reason loading by distance does not help yet: from
  the middle of the map nearly everything is still within the fog's reach (323 of 338 tiles loaded). What the
  page holds then, not yet drawn: the city 144 MB and its outlines 80, the ground 109, the trees 40.
  **What made the frames slow was the trees, not the city** (`node tools/pace.mjs --without trees`, and the others):
  of 21.5 million triangles a frame, 16 were trees — above all the 31 thousand mapped ones, each a crown of 320
  faces, all drawn wherever the camera looked — and 2.5 the city. The mapped trees now go in tiles like the woods
  (those out of view are skipped), and every tree is drawn more plainly with the distance (`src/trees.js`: 320
  faces to 1,000 m, 80 to 2,600 m, 20 beyond; the woods lose their trunks beyond 2,600 m). 9.3 million triangles
  and about 24 ms where it was 36–41, measured back to back; side by side, pictures from near, mid and far show
  no difference to the eye (about 2 % of pixel values change). **Not done**: a ground mesh that is coarser where
  the land is flat (the ground is 109 MB).
  **The third growth** (west to 7.755, south to 47.964): 48,547 buildings on 84 km². 2.3–2.6 GB, 11–12 s until the
  city is there, about 11 ms a frame in the default view (9.4 million triangles). The piece of a plan over the
  whole map is now 320 million pixels: `tools/plan.mjs` and `tools/ages.mjs` lift sharp's limit for it, and
  `npm run ages` takes 4 GB of memory.
  Known cost: the page fetches every tile in reach before it shows anything — about 160 MB with the map of that morning
  (the single city file was 11.7 MB). Nothing on a machine that serves itself; on a public site it would need
  compression on the server and showing the near tiles first. `city.json` is still fetched whole (the ground,
  the trees, the landmarks and the address search read it).
  **Since 2 December 2026** the tiles are gzipped (271 MB down to 44), have no comma in their names (each one cost a
  redirect on Cloudflare), and start coming at once, alongside `city.json`; the page says how far it is
  (`src/loading.js`). Measured with the test browser held to 50 Mbit/s: 30 s and 61 MB until the city stands. What
  would still help: the near tiles first, shown as they come (today nothing shows until all 393 in the fog's reach
  are there, from the default view nearly the whole map), and the 11 s in which the page builds the ground, the
  trees and the landmarks after `city.json` has arrived.
- Where the plan of 1920 does not reach (the two northern corners of the map) the years of the buildings are read
  from the other plans only.
