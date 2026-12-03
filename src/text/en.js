// The viewer's own words in English: the source of every translation (src/text/de.js, src/text/es.js), and what is
// shown when a translation lacks a key. `t(key, { name: … })` in src/i18n.js fills each {name}. Some texts carry HTML
// (<b>, <i>, <small>, links): a translation keeps the same tags. `node tools/check-text.mjs` checks the three files
// against each other and against the code. Not here: the landmarks' cards and the photos' captions (step 2 of the
// translation, CONTRIBUTING.md «Languages»), and names of places, which stay German.
export default {
  // the page
  'page.title': 'Freiburg im Breisgau — interactive',
  'status.loading': 'Loading…',
  'fail.webgl': 'This browser could not start 3D graphics (WebGL), so the city cannot be drawn. That usually happens after the browser’s graphics process has crashed: quit the browser completely and open it again. If it still fails, check that hardware acceleration is on in the browser’s settings.',
  'fail.lost': 'The browser took the 3D graphics away from this page (the graphics context was lost). Reload the page.',

  // while the page starts (src/main.js)
  'loading.map': 'Loading the map…',
  'loading.ground': 'Laying out the streets, the water and the woods…',
  'loading.landmarks': 'Building the landmarks…',
  'loading.buildings': 'Raising the buildings…',

  // the search (index.html, src/search.js)
  'search.placeholder': 'Find an address of today',
  'search.clear': 'Clear the search',
  'search.clearShort': 'Clear',
  'search.go': 'Search',
  'search.busy': 'Searching…',
  'search.unreachable': 'The address search could not be reached.<small>Try again in a moment.</small>',
  'search.none': 'Nothing found for «{text}».<small>Try a street and a number («Salzstraße 32»), a square or the name of a place.</small>',
  'search.outside': 'Outside the part of the city drawn so far: {distance} {direction} of the Münster.',
  'search.street': 'This is the street. With a house number, the search also says since when a building stands there.',
  'wind.n': 'north', 'wind.ne': 'north-east', 'wind.e': 'east', 'wind.se': 'south-east',
  'wind.s': 'south', 'wind.sw': 'south-west', 'wind.w': 'west', 'wind.nw': 'north-west',
  // what the search says about the spot it found (src/main.js)
  'spot.none': 'No building at this point today.',
  'spot.place': 'This is the {name}: its label opens its story.',
  'spot.newer': 'The building here is newer than the plan of {year}.',
  'spot.first': 'A building already stands on this spot on the oldest plan, of {year}.',
  'spot.from': 'A building stands on this spot from the plan of {year} on; the plan of {before} shows none.',
  'spot.damaged': 'The damage map of November 1944 marks it as heavily damaged or lost.',
  'spot.estimate': 'Read off the city’s old plans: an estimate, and of the spot, not of the house.',

  // the buttons (index.html)
  'today': 'Today',
  'yeartag.title': 'The year shown. Click (or H) to bring back the title, the search and the years',
  'tools.landmarks': 'Landmarks',
  'tools.landmarks.title': 'The landmarks, by district: pick one to fly to it (K)',
  'tools.panels': 'Panels',
  'tools.panels.title': 'Show or hide the title, the search, the years and the «?», for a clear view of the city (H)',
  'tools.names': 'Names',
  'tools.names.title': 'Show or hide the names of the landmarks (L). Hidden, a landmark shows its name under the pointer',
  'tools.ink': 'Ink',
  'tools.ink.title': 'Switch between colour and ink (C)',
  'tools.fullscreen': 'Full screen',
  'tools.fullscreen.title': 'Fill the whole screen, without the browser’s bars (F; Esc leaves it)',

  // the «?» (index.html)
  'about.button': 'About this map',
  'about.button.title': 'How to move, what you are looking at, and credits',
  'about.language': 'Language',
  'about.move': 'How to move',
  'about.move.text': 'Drag to move, scroll to zoom, right-drag (or two fingers) to turn. Click a label, or a building that lights up, for its story and photos. <b>C</b> switches between colour and ink, <b>L</b> shows or hides the names of the landmarks; with the names hidden, pointing at a landmark shows its name. <b>H</b> (or «Panels») puts away the title, the search and the years for a clear view, and brings them back; <b>F</b> fills the whole screen. <b>K</b> (or «Landmarks») lists the landmarks by district: pick one to fly to it.',
  'about.what': 'What you are looking at',
  'about.what.text': '«Today» is the city as OpenStreetMap maps it. Each year lays an old plan of the city on the ground and shows the buildings that stood then. Which ones stood is read off those plans: an estimate, not recorded dates. The buildings that are gone and the ruins of November 1944 are drawn where the plans show them; their shapes are assumed.',
  'about.credits': 'Credits',
  'about.credits.text': 'Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> (ODbL). Terrain: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a> (Copernicus EU-DEM, SRTM). Old plans and the plans for 2042: <a href="https://geoportal.freiburg.de/freigis/" target="_blank" rel="noopener">Datengrundlage: Stadt Freiburg, www.freiburg.de</a> (<a href="https://www.govdata.de/dl-de/by-2-0" target="_blank" rel="noopener">dl-de/by-2-0</a>). Address search: <a href="https://nominatim.org" target="_blank" rel="noopener">Nominatim</a>, with OpenStreetMap data; what you type in the search box is sent to it. Photos: credited under each one.',
  'about.made': 'Made by Gabriel Cerutti (<a href="https://github.com/gabrielcerutti" target="_blank" rel="noopener">github.com/gabrielcerutti</a>).',

  // the list of landmarks (src/landmarks.js)
  'landmarks.title': 'Landmarks',
  'landmarks.aria': 'The landmarks, by district',
  'landmarks.elsewhere': 'Elsewhere',
  'landmarks.absent': 'Not standing in {year}: a click goes to a year it stood in',
  'landmarks.absentToday': 'Not standing today: a click goes to a year it stood in',

  // a landmark's card (src/labels.js) and its photos (src/photos.js)
  'card.close': 'Close',
  'card.sources': 'Sources',
  'card.assumed': 'What is assumed',
  'card.ruin': 'At the years when it lay in ruins it is drawn as a roofless shell of its outline, like the other ruins: how much of each wall still stood is assumed.',
  'photos.open': 'Open photo {n} of {count}',
  'photos.cropped': 'cropped',
  'photos.of': 'Photos of {name}',
  'photos.prev': 'Previous photo',
  'photos.next': 'Next photo',
  'photos.one': 'Photo {n}',

  // the timeline (src/timeline.js)
  'timeline.years': 'The year: an old plan of the city, or today',
  'timeline.ahead': 'As planned: not built yet',
  'timeline.hide': 'hide the note ▴',
  'timeline.hide.title': 'Put the note of this year away',
  'timeline.show': 'what changed ▾',
  'timeline.show.title': 'What changed by this year, and which map it comes from',
  'timeline.map': 'The map',
  'timeline.sources': 'The sources',
  'timeline.record': 'The city’s record of it',
  'timeline.failed': 'This plan could not be loaded. Pick the year again to retry.',
  // the plans (their English notes are also in tools/plan.mjs: tools/check-text.mjs says when the two differ)
  'plan.label.bomben': 'Nov 1944',
  'plan.long.bomben': 'November 1944',
  'plan.note.1838': 'Black-and-white plan, 1:10,000. The sheet does not reach every corner of the area.',
  'plan.note.1875': 'Black-and-white plan, 1:6,000, lithographed by C. Bolia. The city had about 32,000 inhabitants.',
  'plan.note.1903': 'Colour plan, 1:6,500.',
  'plan.note.1920': 'Colour plan, 1:6,000.',
  'plan.note.1944': 'Colour plan, 1:10,000, with the street names of those years.',
  'plan.note.bomben': 'Damage map after the air raid of 27 November 1944, 1:10,000: black, heavy damage to total loss, not habitable; blue, light to medium damage, habitable.',
  'plan.note.1955': 'Official colour plan, 1:10,000.',
  'plan.note.1981': 'Official city map, 1:16,000.',

  // the note under the years (src/main.js): counts are rounded to the ten and given as {about}
  'note.about': 'about {n}',
  'note.today': '<b>Today.</b> The city as OpenStreetMap maps it: {total} buildings. Pick a year to see how much of it stood then.',
  'note.todayPlain': '<b>Today.</b> The city as OpenStreetMap maps it. Pick a year to see how much of it stood then.',
  'note.ruins': '<b>After the air raid of 27 November 1944.</b> {ruins} buildings lay in ruins or were too damaged to live in; {standing} still stood. How much of each ruin was left is assumed.',
  'note.first': '<b>{year}.</b> The oldest plan here. {count} of today’s {total} buildings already stood.',
  'note.more': '<b>{year}.</b> {more} of today’s buildings went up since {before}: {count} of {total} now stood.',
  'note.same': '<b>{year}.</b> {count} of {total} stood.',
  'note.gone': 'Another {n} stood that are gone today: they are drawn as plain houses, their shapes assumed.',
  'note.new': 'New among the landmarks: {list}.',
  'note.left': 'Gone since {before}: {list}.',
  'note.fates': 'Among the landmarks, {list}.',
  'note.ruin': 'in ruins: {list}',
  'note.damaged': 'damaged: {list}',
  'note.spared': 'spared: {list}',
  'note.stillRuins': 'Still in ruins among the landmarks: {list}.',
  'note.estimate': 'Read off the city’s old plans: an estimate, not recorded dates.',

  // the stop ahead, 2042 (src/future.js)
  'ahead.note': 'The city’s development plans «Dietenbach – Am Frohnholz» (6-175) and «Quartier Kleineschholz» (5-121) and its 3D model of Dietenbach’s first phase.',
  'ahead.link': 'The city’s pages on Dietenbach',
  'ahead.text': '<b>2042, as planned.</b> The year the city gives for the last buildings of Dietenbach, the new district in the west: about 6,900 dwellings for 16,000 people, begun in 2024. Kleineschholz, in the Stühlinger, about 500 dwellings, is to be finished in 2033.',
  'ahead.blocks': 'The pale blocks are not buildings and not designs: they are the largest volumes the city’s plans allow.',
  'ahead.blocksCounted': 'The pale blocks are not buildings and not designs: they are the largest volumes the city’s plans allow — {dietenbach} in Dietenbach’s first phase, {kleineschholz} in Kleineschholz.',
  'ahead.outline': 'Of the rest of Dietenbach only the outline of the building site is drawn;',
  'ahead.noOutline': 'Of the rest of Dietenbach nothing is drawn;',
  'ahead.streets': 'the streets drawn are the ones under construction today.',
  'ahead.noStreets': 'the new streets are not drawn either.',
  'ahead.rest': 'Everything else is shown as it stands today: an assumption.',
};
