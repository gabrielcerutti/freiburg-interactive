// The hand-made places. Each file in this folder exports PLACE (what it is, its sources and assumptions, its info
// card) and build(kit, parts, city), which draws it from its OSM parts (and the rest of city.json if it needs it). To add one: write the file, add it here, and if it replaces OSM
// buildings, list their outline in osm-ids.js and run `npm run city`. Then `npm run check -- <key>`.
// A place that was not always there says since when in PLACE.since (a year, with its source): at the stops of the
// timeline before that year it is put away, with its label. Without it, a place stands at every stop.
// A place that is gone says until when in PLACE.until (a year, with its source): it is shown from `since` to the
// last stop before that year, and not today. OSM has no outline for it: it places itself (as the Schlossbergturm
// does) on a footprint read off an old plan, and if the raid left it in ruins it gives the shell's footprint in
// PLACE.footprint ([{ id, rings: [[[x, z], …]], levels }], world metres).
// A place that stood in 1944 says what the air raid of 27 November 1944 did to it in PLACE.war ({ state: 'ruin' |
// 'damaged' | 'spared', rebuilt: year | null, source }): a 'ruin' is drawn as a roofless shell from that stop until
// `rebuilt` (src/main.js). Where no source says, the field is left out.
// A piece of a place that stood only in some years (a tower added later, a spire lost in 1944) is drawn with
// kit.during({ since, until }), a builder like kit whose pieces come and go with the year inside the place.
import * as muenster from './muenster.js';
import * as martinstor from './martinstor.js';
import * as schwabentor from './schwabentor.js';
import * as kaufhaus from './kaufhaus.js';
import * as altesRathaus from './altes-rathaus.js';
import * as neuesRathaus from './neues-rathaus.js';
import * as schlossbergturm from './schlossbergturm.js';
import * as colombischloessle from './colombischloessle.js';
import * as universitaetsbibliothek from './universitaetsbibliothek.js';
import * as kollegiengebaeude1 from './kollegiengebaeude-1.js';
import * as theater from './theater.js';
import * as kollegiengebaeude2 from './kollegiengebaeude-2.js';
import * as alteUniversitaet from './alte-universitaet.js';
import * as kollegiengebaeude3 from './kollegiengebaeude-3.js';
import * as brauereiGanter from './brauerei-ganter.js';
import * as kastaniengarten from './kastaniengarten.js';
import * as alterHauptbahnhof from './alter-hauptbahnhof.js';
import * as hauptbahnhof1949 from './hauptbahnhof-1949.js';
import * as hauptbahnhof from './hauptbahnhof.js';
import * as johanneskirche from './johanneskirche.js';
import * as wasserschloessle from './wasserschloessle.js';
import * as alterWiehrebahnhof from './alter-wiehrebahnhof.js';
import * as christuskirche from './christuskirche.js';
import * as bismarckturm from './bismarckturm.js';
import * as breisacherTor from './breisacher-tor.js';
import * as seeparkturm from './seeparkturm.js';
import * as europaParkStadion from './europa-park-stadion.js';
import * as dreisamstadion from './dreisamstadion.js';
import * as gaskugel from './gaskugel.js';
import * as hildaturm from './hildaturm.js';
import * as kornhaus from './kornhaus.js';
import * as lorettokapelle from './lorettokapelle.js';
import * as sanktMartin from './sankt-martin.js';
import * as universitaetskirche from './universitaetskirche.js';
import * as adelhauserKirche from './adelhauser-kirche.js';
import * as hausZumWalfisch from './haus-zum-walfisch.js';
import * as stadtgarten from './stadtgarten.js';
import * as schlossbergbahn from './schlossbergbahn.js';
import * as augustinermuseum from './augustinermuseum.js';
import * as konzerthaus from './konzerthaus.js';
import * as baslerHof from './basler-hof.js';
import * as herzJesuKirche from './herz-jesu-kirche.js';
import * as hauptfriedhof from './hauptfriedhof.js';
import * as alterFriedhof from './alter-friedhof.js';
import * as augustinerplatz from './augustinerplatz.js';
import * as kronenbruecke from './kronenbruecke.js';
import * as schwabentorbruecke from './schwabentorbruecke.js';
import * as zumRotenBaeren from './zum-roten-baeren.js';
export const PLACES = [muenster, martinstor, schwabentor, kaufhaus, altesRathaus, neuesRathaus, schlossbergturm, colombischloessle, universitaetsbibliothek, kollegiengebaeude1, theater, kollegiengebaeude2, alteUniversitaet, kollegiengebaeude3, brauereiGanter, kastaniengarten, alterHauptbahnhof, hauptbahnhof1949, hauptbahnhof, johanneskirche, wasserschloessle, alterWiehrebahnhof, christuskirche, bismarckturm, breisacherTor, seeparkturm, europaParkStadion, dreisamstadion, gaskugel, hildaturm, kornhaus, lorettokapelle, sanktMartin, universitaetskirche, adelhauserKirche, hausZumWalfisch, stadtgarten, schlossbergbahn, augustinermuseum, konzerthaus, baslerHof, herzJesuKirche, hauptfriedhof, alterFriedhof, augustinerplatz, kronenbruecke, schwabentorbruecke, zumRotenBaeren];
