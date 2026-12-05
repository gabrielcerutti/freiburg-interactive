// The photos of each place: which files on Wikimedia Commons, and what the caption says. tools/photos.mjs reads this
// list, downloads each file once, and writes public/photos/ (the pictures and photos.json with their author, date,
// licence and source). Only public-domain and Creative Commons files: the tool refuses anything else.
// A caption says what is in the picture and nothing the picture or its Commons page does not show.
// `crop`: [left, top, width, height] as fractions of the picture, for a stereo card or a mount to trim.
// `author`, `date`: only for a file whose page names them in plain text, outside Commons' information template (which
// is where the tool reads them): copied from that page (a date as YYYY-MM-DD, as Commons gives it). Commons' own metadata wins where it has any.
export const PHOTOS = {
  muenster: [
    { file: 'File:The cathedral, Freiburg, Baden, Germany, ca. 1895.jpg', caption: 'The Münster above the roofs of the old town, with the plain behind. Photochrom print, about 1895–1900.' },
    { file: 'File:0722 Westturm des Freiburger Münsters.jpg', caption: 'The openwork spire of the west tower, 2019.' },
  ],
  martinstor: [
    { file: 'File:Martinstor ak160z.jpg', caption: 'The gate before 1901: a low tower with a tented roof and a small bell turret. Postcard, sent in 1900.' },
    { file: 'File:Freiburg I B, Martinstor (NBY 443670).jpg', caption: 'After the rebuilding: the raised tower with its corner turrets, the second gateway beside it and a tram in the street. Painted postcard, 1903 or later.' },
    { file: 'File:Freiburg im Breisgau, Martinstor -- 2025 -- 8005.jpg', caption: 'The top of the tower in 2025: the clock, the corner turrets and the green roofs, over white plaster and sandstone.' },
  ],
  schwabentor: [
    { file: "File:Het 'Schwabentor', gezien vanuit de Salzstrasse, Freiburg, RP-F-00-6462.jpg", crop: [0.275, 0.22, 0.4, 0.55], caption: 'The gate before it was raised, seen from Salzstraße. Photograph, about 1880–1900 (shown without its mount).' },
    { file: 'File:Freiburg i. Br., Baden-Württemberg - Schwabentor und Schönberg (Zeno Ansichtskarten).jpg', caption: 'On the right, the tower with the stepped gable it had from 1901 to 1954, above the town; the Schönberg behind. Postcard, 1916.' },
    { file: 'File:Freiburg im Breisgau, Schwabentor -- 2025 -- 8031.jpg', caption: 'The tower from below in 2025: white plaster, sandstone corners and the clock under the tented roof.' },
  ],
  kaufhaus: [
    { file: 'File:The market hall, Freiburg, Baden, Germany, ca. 1895.jpg', caption: 'Market day in front of the Kaufhaus: the four arcades, the balcony, the two oriels and a stepped gable. Photochrom print, 1890s.' },
    { file: 'File:Historisches Kaufhaus Freiburg im Breisgau (2025).jpg', caption: 'The front in 2025: the red façade, the statues under their canopies and the coloured tiles of the oriels.' },
  ],
  'altes-rathaus': [
    { file: 'File:Freiburg Altes Rathaus 01.jpg', caption: 'The arch of the former passage to the courtyard, today the main entrance, 2015.' },
    { file: 'File:Freiburg im Breisgau, Turmstraße -- 2025 -- 7957.jpg', caption: 'Turmstraße in 2025, with the bridge from the Altes Rathaus (right) to the Neues Rathaus (left).' },
    { file: 'File:Altes Rathaus (Freiburg im Breisgau) 4610.jpg', caption: 'The front on Rathausplatz in 2011: on the left the gable with the clock, the eagle and two bells, over the green arch of the main entrance; along the wing a small doorway and, behind a palm, a second portal; a stepped gable at each end of the long roof.' },
  ],
  'neues-rathaus': [
    { file: 'File:Voorgevel van het Neues Rathaus te Freiburg im Breisgau Freiburg I. B. Neues Rathaus (titel op object), RP-F-00-9055.jpg', crop: [0.09, 0.12, 0.4, 0.75], caption: 'The front on Rathausplatz, five years after the conversion: a gabled house on the left and the middle wing with its three arches, balcony, clock and bell turret. One half of a stereo photograph, 1906.' },
    { file: 'File:Freiburg im Breisgau, Neues Rathaus -- 2025 -- 7964.jpg', caption: 'The clock and the green bell turret over the middle wing, from below, 2025.' },
    { file: 'File:2017-05-02 Neues Rathaus (Freiburg im Breisgau).jpg', caption: 'The courtyard, 2017.' },
    { file: 'File:Neues Rathaus (Freiburg) 4029.jpg', caption: 'The front on Rathausplatz in 2011: two gabled houses, each with an oriel on its outer corner, and between them the three arches, the balcony, the clock and the copper bell turret. On the right, the red Altes Rathaus.' },
  ],
  schlossbergturm: [
    { file: 'File:Schlossbergturm in Freiburg 7.jpg', caption: 'The tower with its tree trunks, seen from the steps below it, October 2011.' },
    { file: 'File:Schlossbergturm in Freiburg ohne Stützen 3.jpg', caption: 'July 2015, without its trunks: the stair cage and the decks stand alone, held by cables, behind a site fence.' },
    { file: 'File:Schlossbergturm (Freiburg).jpg', caption: 'The tower on its steel posts, January 2020: the stair in its round cage, a ring low down, two decks close under the top and the small pulpit above them.' },
  ],
  colombischloessle: [
    { file: 'File:Colombischlößle, Blick von der Eisenbahnstraße - Gottlieb Theodor Hase - Augustiner M Freiburg.png', crop: [0.02, 0.17, 0.96, 0.7], caption: 'The villa seen from Eisenbahnstraße, above a railing and a planted slope, with children standing in the street: a turret on the left, the porch and its balcony on the right, the lantern and its weathervane on the low roof. Photograph by Gottlieb Theodor Hase, after 1861 (shown without its edges).' },
    { file: 'File:Colombischlößchen (Freiburg) 3348.jpg', caption: 'The front in 2011, across the fountain of the park: the porch of three arches with a balcony on it, and the taller middle part between sandstone pilasters.' },
    { file: 'File:Colombischlößle (Freiburg im Breisgau) jm90430.jpg', caption: 'The south-west side in 2019: brick walls, pilasters and a plinth of red sandstone, a pierced parapet, and a turret at the back.' },
  ],
  'kollegiengebaeude-1': [
    { file: 'File:Freiburg - Synagoge - Universität - Theater - AK 1912.jpg', caption: 'The tower of the «Neue Universität» (left) and the dome of the «Neues Theater» (right) over the roofs of the town, as the card labels them. Postcard, dated 1912.' },
    { file: 'File:Kolleggebäude I Uni.Fr.jpg', caption: 'The south front in July 2009: the portal at the top of its steps between the two seated figures, and five dormers on the slate roof.' },
    { file: 'File:Uni Freiburg - KGI.jpg', caption: 'The round wing under its copper dome and the tower with its clocks behind it, January 2007.' },
  ],
  universitaetsbibliothek: [
    { file: 'File:Freiburg im Breisgau, Universitätsbibliothek -- 2025 -- 8092.jpg', caption: 'June 2025, across the tram tracks: the lower storeys lean out and mirror the square and the buildings opposite, the upper ones lean back and mirror the sky.' },
    { file: 'File:Universitätsbibliothek Freiburg.jpg', caption: 'Under a twilight sky in February 2017, with the lights on inside: the long front folded into slanted faces, and the entrance marked «UB».' },
    { file: 'File:2008-08 ehemaliger Bau der Freiburger Universitätsbibliothek von 1978, vorne der frühere Zweiradparkplatz.jpg', caption: 'The library of 1978, which stood here before: storeys clad in red-brown panels behind the trees, seen from Platz der Alten Synagoge across a parking place for bicycles and scooters. August 2008.' },
  ],
  theater: [
    { file: 'File:Hoffmann theater 01.jpg', caption: 'The theatre with strollers in front of it: the show gable over the curved front on the right, the long flank, and a dome with a lantern over the stage. Colour postcard, about 1910.' },
    { file: 'File:Stadttheater freiburg 1960.jpg', caption: 'The front in September 1960, still with its show gable: the doors, the tall windows with their balconies, the statues in front of the piers, and the pillars with figures by the steps.' },
    { file: 'File:Theater Freiburg i. Br. (2025).jpg', caption: 'June 2025, from the tram crossing: the curved front with the lettering «THEATER FREIBURG» under the cone roof, the north flank, and the stage tower behind.' },
  ],
  'kollegiengebaeude-2': [
    { file: 'File:Freiburg i. Br.- Blick vom Hochhaus des Regierungspräsidiums auf neues Kollegiengebäude der Universität - LABW - Staatsarchiv Freiburg W 134 Nr. 068816b.jpeg', caption: 'The new building from a high-rise across the square, 7 May 1962: stone piers the full height of the long front, a canopy over the ground floor, people on the roof terrace, and a lawn in front. Behind it, the tower of the Kollegiengebäude I (right). Photograph by Willy Pragher.' },
    { file: 'File:Kollegiengebäude II (Freiburg im Breisgau) jm59866.jpg', caption: 'The side on Bertoldstraße in January 2018: the two end walls of red sandstone without windows, a lower front of white fins between them, and the canopy over the ground floor.' },
    { file: 'File:Kollegiengebäude II der Freiburger Uni 7.jpg', caption: 'The back, seen from the Kollegiengebäude III in June 2015: sandstone piers, and between them pale walls with rows of windows over a canopy.' },
  ],
  'kollegiengebaeude-3': [
    { file: 'File:Freiburg- Kollegiengebäude III vom Hof aus - LABW - Staatsarchiv Freiburg W 134 Nr. 112206a.jpeg', caption: 'The north end of the building across a cobbled yard, 12 March 1980: four upper floors, each a band of concrete under a ribbon of windows, over a ground floor set back behind columns; plants on the roof. On the left, a spire with corner turrets, the one the third photo’s title names as the Martinstor. Photograph by Willy Pragher.' },
    { file: 'File:Kollegiengebäude III der Uni Freiburg, im Hintergrund das KG I.jpg', caption: 'The north end in June 2015, from the lawn: bare concrete, balconies with railings at the corner, a railing around the roof, and café chairs under the building. Behind it on the right, the red Kollegiengebäude I, as the photo’s title says.' },
    { file: 'File:Kollegiengebäude III der Uni Freiburg mit Martinstor.jpg', caption: 'June 2015: the north end on the right; on the left the low wing with glass walls and a green roof, a concrete deck leading to it, and above the roofs the spire of the Martinstor.' },
  ],
  'alte-universitaet': [
    { file: 'File:Jesuitenkolleg Bertoldstraße.jpg', caption: 'The former Jesuit college seen from the east, with tram tracks in the street: the tall hipped roof, the stepped fire wall half way along it, the low gatehouse with its round archway in front, and the church at the far end. Photograph by Georg Röbcke, dated «after 1901» on Wikimedia Commons.' },
    { file: 'File:Bertoldstraße 17 (Freiburg im Breisgau) jm61169.jpg', caption: 'The same view in February 2018: pink plaster, three rows of windows, dormers on the tiled roof, the stepped fire wall, and the gatehouse on the right.' },
    { file: 'File:University College Freiburg & Uniseum (2025).jpg', caption: 'The street front in June 2025: the arched portal at the east end, the lettering «Uniseum Freiburg», a statue in a niche between the windows, and the front of the Universitätskirche at the far end.' },
  ],
  kastaniengarten: [
    { file: 'File:Freiburger Schlossberg, Kastaniengarten mit Blick auf Schwaben- und Martinstor.jpg', caption: 'In the garden in October 2005: guests at beer tables between the trunks, a price board on one of them, lamps with a brewery’s name, and over the fence the tower of the Schwabentor and the town in the haze.' },
    { file: 'File:Greiffeneggschlössle (Freiburg) 3239.jpg', caption: 'The Schlössle from below in January 2011: white walls, dark roofs with white dormers and a flag, people at the railing, and on the left the round rubble wall at the corner, overgrown with ivy.' },
    { file: 'File:Greiffeneggschlösschen (1897).jpg', caption: 'A New Year’s card, «Gruss vom Rommel’s Schlösschen»: the house on its walled spur under a flag with that name, behind it a long hall and a pavilion with two turrets, on the right the Schwabentor with its low roof, and in the oval the Münster. Lithograph by Michael Wachter, dated 1897 on Wikimedia Commons.' },
  ],
  'brauerei-ganter': [
    { file: 'File:Freiburg- Vom Schlossberg auf Ganter Brauerei - LABW - Staatsarchiv Freiburg W 134 Nr. 106457a.jpeg', caption: 'The brewery from the Schlossberg on 14 July 1976, above a row of trees: on the left the square tower lettered «Ganter Bier», then a flat roof with steel stacks, the round chimney, a stepped gable below it and a tower with a stepped roof and a pointed cap; behind them a long building with bands of windows and the sign «Ganter Bier». Photograph by Willy Pragher.' },
    { file: 'File:Brauerei Ganter.jpg', caption: 'Much the same view in May 2007, in colour: yellow walls, the tower lettered «Ganter» with glazed storeys on top, steel stacks on a flat roof, the brick chimney, the stepped slate roof with its pointed cap, and a large flat-roofed building behind.' },
    { file: 'File:Brauerei Ganter in Freiburg 2.jpg', caption: 'In the yard, April 2015: a front lettered «Brauerei Ganter» with a coat of arms between tall windows, a low white pavilion before it, the tower and steel stacks behind, the brick chimney on the left and a house with a mural on its gable on the right.' },
  ],
  'alter-hauptbahnhof': [
    { file: 'File:Freiburger Bahnhof Kolorierte Lithographie nach 1845 Augustinermuseum Freiburg Denkmaelerarchiv.jpg', caption: 'The station from the town side: the two-storey middle block with its row of arches, a slender spire on the clock turret, low wings and the long roof of the train shed behind; strollers, riders and carriages in front. Coloured lithograph, dated about 1845 on Wikimedia Commons.' },
    { file: 'File:Freiburger Hbf 1910.jpg', caption: 'The middle block with a tram before it: seven arches between pilaster strips, seven round-headed windows above, a balcony on each projecting end, chimneys on the low hipped roof and the clock turret, now without a spire. Photograph, dated 1910 on Wikimedia Commons.' },
    { file: 'File:Eisenlohr Hochbauten der badischen Bahn Freiburg 00004.jpg', caption: 'Friedrich Eisenlohr’s ground plan, «Bahnhof bei Freiburg»: the long train shed with its tracks across the top, the open court with a fountain (20) between two ranges of waiting rooms, the entrance hall behind its row of piers at the bottom, a low wing on each side, and a scale bar in Baden feet and metres.' },
  ],
  'hauptbahnhof-1949': [
    { file: 'File:Freiburg Hauptbahnhof mit Vorplatz.jpg', caption: 'The front on 30 April 1981, under a tree: tall windows between piers above a canopy, three tall windows in the plain wall beside them, a square clock turret on the tiled roof, a lower wing beyond; taxis and people in the street. Photograph by Willy Pragher.' },
    { file: 'File:Freiburg- Hauptbahnhof, Bismarckallee, von Norden - LABW - Staatsarchiv Freiburg W 134 Nr. 106747.jpg', caption: 'From the air on 8 September 1976, looking south: right of the wide street the station’s hipped roofs around a yard full of parked cars, a glazed pyramid behind the largest roof, and the long roofs over the platforms; beyond it buses on their stands, and a bridge across the tracks. Photograph by Willy Pragher.' },
    { file: 'File:Bahnhof Freiburg 27.jpg', caption: 'In 1990, across the cobbled street: pale yellow walls under red-brown tiled roofs, a two-storey part on the left with a sign for an airport bus, a lower wing to the right, flags at its far end. The photo’s description on Wikimedia Commons calls it the old station building, «inzwischen komplett abgerissen».' },
  ],
  hauptbahnhof: [
    { file: 'File:Freiburg Bahnhof-3.jpg', caption: 'From the air on 15 April 2007: the long six-storey range beside the tracks, the two towers and the lower block before it on the street side, the platform roofs, and a bridge crossing the tracks on the right.' },
    { file: 'File:Gare de Fribourg IMG 4390 retouched.jpg', caption: 'The entrance on 24 May 2009: a flat canopy on slender columns before a glass front lettered «Hauptbahnhof», bands of glass on the range behind it, and the foot of a glass tower on the right.' },
    { file: 'File:FR-HBF 011 retouched.jpg', caption: 'From the bridge south of the station on 30 July 2008: in front the hotel, brick-red and glass, with a frame of panels on its roof; behind it the taller tower, its narrow south face dark blue; Bismarckallee on the right.' },
  ],
  johanneskirche: [
    { file: 'File:Aerial View - Freiburg im Breisgau-Johanneskirche1.jpg', caption: 'From the air on 21 October 2012: red sandstone under slate roofs — the porch between the two towers in front, the nave, the transept with a large round window, a slender turret over the crossing.' },
    { file: 'File:JohanniskircheFR 001.jpg', caption: 'The front and one side from the street on 25 January 2009: the porch with two doorways under round windows, the towers with their clocks, and gables and pinnacles at the foot of the spires.' },
    { file: 'File:Freiburg, Wiehre- Johanneskirche - LABW - Staatsarchiv Freiburg W 134 Nr. 106739.jpg', caption: 'From the air on 8 September 1976: the church among trees, its round choir end in front and the two towers at the far end, by a wide street crossing.' },
  ],
  'alter-wiehrebahnhof': [
    { file: 'File:Alter Wiehrebahnhof.jpg', caption: 'The street front on 30 August 2005, in grey plaster: five round arches on the ground floor, three of them doors, five upright windows above, strips of red sandstone between them, the lettering «Alter Wiehrebahnhof», and four brick chimneys on the tiled roof.' },
    { file: 'File:Alter Wiehre Bahnhof 2.jpg', caption: 'The side where the tracks ran, in August 2013: yellow plaster, round arches framed in red sandstone, the two-storey middle block with its gable over the roof of the low wing, and café tables at the far end.' },
    { file: 'File:Kommunales Kino Freiburg - Der Alte Wiehrebahnhof in Freiburg.jpg', caption: 'The street front in December 2019, now yellow: the two-storey middle block between its two low wings, bare trees on the square, and Christmas trees for sale on the left.' },
  ],
  wasserschloessle: [
    { file: 'File:Wasserschlösschen (Freiburg) 8971.jpg', caption: 'The front on 1 November 2011: pale and grey stone, two iron doors, two round windows, and in the middle arch the city’s arms over the words «Wasserwerk Freiburg», the years 1895 and 1896 and a fountain; above the battlements a tall round tower between two small ones.' },
    { file: 'File:Wasserschlösschen (Freiburg) 8981.jpg', caption: 'From the side on the same day: the front stands against the wooded slope, with a planted bank beside it and a gravel forecourt in front; two people on the left give the scale.' },
    { file: 'File:Wasserschlössle oben.jpg', caption: 'From the hill side on 25 March 2009: the three towers stand on the lawn that covers the reservoir, the middle one with a door; red sandstone vents in the grass, and the roofs of the town beyond.' },
  ],
  christuskirche: [
    { file: 'File:Freiburg Bauten b 404.jpg', caption: 'The church a few years after it was finished, from one side: two rows of windows, a many-sided arm under its own roof, and the tower with its gallery, belfry and spire at the far end. Plate from the book «Freiburg im Breisgau. Die Stadt und ihre Bauten», 1898.' },
    { file: 'File:Christuskirche (Freiburg im Breisgau) jm26448.jpg', caption: 'The entrance front in February 2017, after the renovation: steps up to the arched door, the statue of Christ in its niche, the gallery, the blue clock, the open belfry and the green spire.' },
    { file: 'File:Freiburg- Christuskirche - LABW - Staatsarchiv Freiburg W 134 Nr. 118372.jpg', caption: 'From the air on 3 June 1982: the church among the houses of the Wiehre, with trees around it — the tower with its green spire at one end, the grey roof of the many-sided choir at the other.' },
  ],
  bismarckturm: [
    { file: 'File:Panorama Bismarckturm Schlossberg Freiburg Breisgau.jpg', caption: 'The front in April 2010, from below: the eagle relief in the recessed face under the cornice, the rough-faced corner piers, the plinth, and the narrower top. Stitched from several frames, which bends the lines.' },
    { file: 'File:Panorama Bismarckturm Schlossberg Freiburg Breisgau Rückseite.jpg', caption: 'The back in April 2010: three steps up to the iron door, the plaque with two coats of arms over it, a pair of narrow slits in the shaft and another in the top, and the granite step round the foot. Stitched from several frames.' },
    { file: 'File:Landappbw 911797 1824 Bismarckturm Freiburg - Schloßberg.jpg', caption: 'Among the trees in December 2023: the doorway stands open, and the top steps back in stages above the cornice.' },
  ],
  'breisacher-tor': [
    { file: 'File:Rempartstraße 4 (Freiburg im Breisgau) jm61076.jpg', caption: 'The front on Rempartstraße in February 2018: on the left the part with the triangular gable and round window, grey corner pilasters and three rusticated arches on the ground floor; on the right the wing of four bays, its windows with grey shutters.' },
    { file: 'File:Freiburg i. Br.- Ehemaliges Breisacher Tor mit Basler Versicherungsgesellschaft - LABW - Staatsarchiv Freiburg W 134 Nr. 074309b.jpeg', caption: 'From the corner on 22 July 1965, when an insurance company had its offices here: the gable over three arches on the front, two more arches on the side, and the block’s own hipped roof.' },
    { file: 'File:Breisacher Tor in Freiburg.JPG', caption: 'The old gateway at the back in March 2016: a rusticated round arch with a keystone, glazed as the door of the restaurant, with benches on the square in front of it.' },
  ],
  seeparkturm: [
    { file: 'File:Seeparkturm vom Forsthaus.jpg', caption: 'Across the lake in June 2013: the tower on its grassy mound, with steps leading up to it and vines on the slope. The boarded foot winds inwards; above it a slender shaft carries the roofed platform, where two people stand.' },
    { file: 'File:Seeparkturm (Freiburg) 1.jpg', caption: 'From below in May 2009: three stepped tiers of upright boards with graffiti, the open shaft with its posts and the boarded parapet of the stair winding up, struts under the many-sided platform, and the roof.' },
    { file: 'File:Seeparkturm (Freiburg) 2.jpg', caption: 'On the platform in May 2009: the timber roof on its posts, the plank floor, a steel railing where the stair arrives, and the lake and the city’s tall blocks beyond.' },
  ],
  'europa-park-stadion': [
    { file: 'File:Aerial image of the Freiburg airfield.jpg', caption: 'From the air on 3 September 2021, a month before the opening: the stadium on the left, its white roof with a rectangular opening over the pitch and red seats inside, training pitches in front of it, and the runway of the airfield running past.' },
    { file: 'File:Europa Park Stadion in Freiburg mit Fußgängerboulevard.jpg', caption: 'One end of the stadium on 17 October 2021: the roof reaches out over the forecourt on white struts set in V shapes, with the lettering «EUROPA PARK Stadion» on its edge; under it the sloping underside of the stand and a low ticket booth.' },
    { file: 'File:SC-Stadion Südtribüne (enhanced).jpg', caption: 'Inside on 6 October 2021, the day before the opening, from the south stand: the pitch, two tiers of red seats along the sides with «SC FREIBURG» spelt out in white, the club’s crest on the pale stand at the far end, and the steel trusses of the roof. A wide panorama, which bends the lines.' },
  ],
  dreisamstadion: [
    { file: 'File:Badenova-Stadion innen.jpg', caption: 'The empty ground on 18 October 2011, from the south-west corner: on the left the grey seats of the main stand behind a glass end wall; at the far end the north stand under a low roof with a scoreboard; on the right the east stand, one bank of seats with «SC FREIBURG» set into it, under a higher roof on slender columns; two floodlight masts, and wooded hills behind. A panorama stitched from several frames.' },
    { file: 'File:Freiburg im Breisgau- Flutlichtmast im Stadion des SC Freiburg - LABW - Staatsarchiv Freiburg W 140 Nr. 00943.jpeg', caption: 'On 26 July 1993, across the pitch: a single bank of seats under a flat roof with lamps along its edge, a tall floodlight mast with rows of lamps beside it, and two men putting up a fence in front; on the right a column of another roof. Photograph by Marlis Decker.' },
    { file: 'File:Freiburg- Schwarzwaldstraße, Hansjakobstraße mit Strandbad (und Dreisamstadion) und Jugendherberge - LABW - Staatsarchiv Freiburg W 134 Nr. 118363a.jpg', crop: [0.01, 0.327, 0.34, 0.289], caption: 'From the air on 3 June 1982 (a detail of a wider view): one roofed stand along the west side of the pitch, a pale open bank along the east side, clay tennis courts beyond the north end, and a row of trees between the ground and the houses on the road. Photograph by Willy Pragher.' },
  ],
  gaskugel: [
    { file: 'File:Gaskugel Freiburg-Betzenhausen, Ansicht von Südwest.jpg', caption: 'From the south-west on 2 July 2019, the month it was emptied: the grey steel ball with a walkway round its middle, the letters W, SW and S painted on it, and under it the struts set in V shapes, each pair on a concrete footing, inside a fence on the grass.' },
    { file: 'File:Gaskugel Freiburg-Betzenhausen, Ansicht von Südost 2.jpg', caption: 'From the south-east the same day, over the trees and a tennis court: the letters SO and O — «Ost», east — the seams of the steel plates, and the small railed platform on the top.' },
    { file: 'File:Freiburg- Gaskugel, Vordergrund alte Eisenbahnbrücke mit Fuhrwerk - LABW - Staatsarchiv Freiburg W 134 Nr. 095976.jpg', caption: 'On 12 November 1972, seven years after it was built: the ball behind bare trees, an old iron truss bridge in front with a horse and cart crossing it. Photograph by Willy Pragher.' },
  ],
  hildaturm: [
    { file: 'File:Hildaturm (Freiburg).jpg', caption: 'From the north in June 2009: in front the curved building, with a door, windows with brown shutters and battlements, and a glazed veranda on its roof; behind it the tower of red sandstone, a wooden balcony on its east side, a triple window under a frieze of small arches, battlements with pinnacles at the corners, and on the right the stair turret’s lantern.' },
    { file: 'File:Freiburg Bauten b 496 2.jpg', caption: '«Hildathurm auf dem Lorettoberg», the plate in the book on Freiburg’s buildings of 1898: the stair turret still carries a tall pointed spire, the balcony is already there, and the curved building in front has an open terrace behind its battlements.' },
    { file: 'File:PK1 1667.jpg', caption: 'A postcard of 1906 (so dated on Commons, the photographer unknown): the tower over the vineyards and trees on the Lorettoberg, its stair turret with a pointed spire, houses on the slope below and the city beyond.' },
  ],
  kornhaus: [
    { file: 'File:Freiburg Kornhaus 20230106.jpg', caption: 'The front on the Münsterplatz in January 2023: three pointed arches with a café, three cross-mullioned windows under the sign «Kornhaus», and the stepped gable with its windows, trimmed in pink sandstone, the pinnacle on top. On the left the west side: plain white walls over a ground floor of piers, and the roof windows under green copper.' },
    { file: 'File:Kornhaus Freiburg.jpg', caption: 'From the tower of the Minster in 2015, through its tracery: the front gable and its steps, and along the roof the bands of windows up both slopes under green copper, a metal strip on the ridge and, at the far end, the pinnacle of the back gable.' },
    { file: 'File:Freiburg Bauten b 438.jpg', caption: '«Kornhaus», the plate in the book on Freiburg’s buildings of 1898: the gable before the war, its plaster flaking, a wide door between two narrower pointed arches; along the side a plain tiled roof with chimneys, and windows over narrow arched openings.' },
  ],
  lorettokapelle: [
    { file: 'File:Lorettokapelle (Freiburg) 1.jpg', caption: 'The north side in June 2009: on the left the Marienkapelle, its door in a red sandstone frame with a round window over it, a pair of arched windows, and on its roof the open six-sided turret with a copper spire; on the right the lower Josephskapelle, with an oval window and its pointed door up a few steps. Behind, the Schloss-Café.' },
    { file: 'File:Lorettokapelle (Freiburg) 5.jpg', caption: 'From the south-west the same day: the Josephskapelle’s door up its steps and its hipped roof against the gable of the Marienkapelle, the turret beyond; on the right the Schloss-Café of 1903–05, joined to the chapel by a covered wooden passage.' },
    { file: 'File:Lorettokapelle 1850.jpg', caption: '«Die Loretto-Kapelle bei Freiburg», a steel engraving by J. Umbach after R. Höfle, about 1850: the chapels among trees on the hill, the turret with its pointed spire, a wayside cross, and the Minster in the distance.' },
  ],
  'sankt-martin': [
    { file: 'File:St. Martin am Rathausplatz Freiburg 04.jpg', caption: 'The west front on the Rathausplatz in September 2023: the two heavy sandstone buttresses of 1717–19, the baroque portal with its statues, the tall tracery window over it and two small lancets in the gable; on the right the south aisle’s front with a pointed window and a round one, and the windows along its side.' },
    { file: 'File:Freiburg Bauten b 345.jpg', caption: '«St. Martins-Kirche», the plate in the book on Freiburg’s buildings of 1898: the church from the south-west a few years after its tower was built — the tower with its twin belfry openings, its four gables and the tall eight-sided spire broken by a lantern, all lost in 1944.' },
    { file: 'File:Freiburg- Martinskirche und Rathaus, von der Kreuzblume - LABW - Staatsarchiv Freiburg W 134 Nr. 049961.jpg', caption: 'From the top of the Minster’s spire on 10 August 1963: the rebuilt church with its long roof and its choir, the tower with the flat pyramid roof it had from the rebuilding until 1975, and beyond it the Rathausplatz and the town halls. Photograph by Willy Pragher.' },
  ],
  universitaetskirche: [
    { file: 'File:Jesuitenkirche (Freiburg).jpg', caption: 'The front on Bertoldstraße in August 2009: red and buff sandstone and yellow plaster, four great pilasters below, the door with an oval window over it and the tall window above; in the side niches the Jesuit saints Aloysius Gonzaga and Stanislaus Kostka; above the cornice the gable storey with its curved sides, two urns and a pediment.' },
    { file: 'File:Universitätskirche (Freiburg) 26674.jpg', caption: 'The tower behind the choir in October 2014: the plastered stone shaft with sandstone corners, and on it the eight-sided timber belfry of 1725–27, clad in green copper with tall louvred openings, under its onion dome and cross.' },
    { file: 'File:Bertoldstraße mit Universitätskirche von Westen - Gottlieb Theodor Hase - Augustiner M Freiburg.png', caption: 'Bertoldstraße from the west, about 1860, in a photograph by Gottlieb Theodor Hase: on the left the front of the church with its gable storey, the street then narrow, and the Minster’s spire at the end.' },
  ],
  'adelhauser-kirche': [
    { file: 'File:Adelhauser Kirche in Freiburg.jpg', caption: 'The west front on the Adelhauser Klosterplatz in March 2013, behind the Gänsemännle fountain: red plaster and sandstone, the door under its pediment, the tall round-headed window, the statues in their niches and the plain steep gable over the cornice; on the left the convent building and its gateway.' },
    { file: 'File:Adelhauser Kirche (Freiburg) 3985.jpg', caption: 'The front head-on in January 2011: in the niches the angel of the Annunciation (left) and Mary (right), the door with its pediment and barred fanlight, the window of the gallery over it, and the gable with a single small window.' },
    { file: 'File:Adelhauser Straße mit Konventsgebäude des früheren Klosters Adelhausen.jpg', caption: 'Adelhauser Straße in October 2013 with the red building of the former convent, today the seat of the Stiftungsverwaltung; behind it, the green onion turret of the church.' },
  ],
  'haus-zum-walfisch': [
    { file: 'File:Haus zum Walfisch Franziskanerstraße 3 Freiburg 07.jpg', caption: 'The front on the Franziskanerstraße in September 2023: three storeys of red plaster, the windows in their frames with gilt mullions, the corner stones, the dormers and a stepped gable; a little left of the middle the late-Gothic oriel of yellow sandstone over the entrance, its balcony at the top.' },
    { file: 'File:Freiburg Bauten b 054.jpg', caption: 'The oriel and the entrance under it, drawn by C. Schuster for the book «Freiburg im Breisgau. Die Stadt und ihre Bauten» of 1898: the canopy of twisted ribs over the door, the coats of arms, the windows of the oriel, the pierced parapet of its balcony and a gargoyle.' },
    { file: 'File:Haus zum Walfisch (Freiburg) 02.jpg', caption: 'An elevation of the front with a scale in metres, from the drawings for the «Städtische Sparkasse zu Freiburg im Breisgau»: the Haus zum Walfisch marked in red, three rows of windows, the oriel and the tall roof with its dormers; on the left the bank’s other building.' },
    { file: 'File:Haus zum Walfisch 2.jpg', caption: 'The back from above in 2009: the stair tower under its copper dome, the dark tiled roof with its dormers, and in front the lower rear buildings round the courtyard and its gate.' },
  ],
  'stadtgarten': [
    { file: 'File:Stadtgarten Freiburg - DSC06709.jpg', caption: 'The music pavilion of 1969 in April 2011, from the side: the shell of the roof rising from its low back corner to the high corner over the seats, the coffers of its underside painted blue, the walls behind the stage covered in paint, a concrete abutment running down into the lawn, and in front the sunken rows of benches.' },
    { file: 'File:Stadtgarten (Freiburg im Breisgau) 13786.jpg', caption: 'The pavilion from the front in January 2014: its saddle-shaped roof seen as a triangle, the coffers under it, the stage walls covered in graffiti, and the two abutments running down into the ground to the left and the right.' },
    { file: 'File:Stadtgarten (Freiburg) 6233.jpg', caption: 'Looking across the park towards the Schlossberg in May 2012: lawns and old trees, a steel sculpture of wind wheels on poles on the left, the kiosk on the right, and the rails of the Schlossbergbahn climbing through the wood.' },
    { file: 'File:Entendenkmal im Freiburger Stadtgarten, nach der Ursprungskeramik von Richard Bampi erneuerte Kopie 9.jpg', caption: 'The Erpel on its pond in August 2021: the copy in limestone set up that year after Richard Bampi’s ceramic of 1953, with real ducks round it; beyond the reeds and the lawn, the open front of the pavilion.' },
    { file: 'File:Stadtgarten (Freiburg im Breisgau) um 1900.jpg', caption: 'The Stadtgarten in about 1900: a fountain with jets in a stone basin, garden statues and vases, palms, a music pavilion with a domed roof behind, and at the back the gable of the Kunst- und Festhalle, which the raid of 1944 destroyed.' },
  ],
  'schlossbergbahn': [
    { file: 'File:Schlossbergbahn.jpg', caption: 'The upper station in July 2012: bare concrete, its roof slanting up towards the valley, the glazed end where the track runs in; the car on its way up the steel track on its posts, and below, the lawns of the Stadtgarten.' },
    { file: 'File:Schloßbergbahn (Freiburg im Breisgau) jm2509.jpg', caption: 'Looking down the track in March 2014: the steel lattice girder with its two rails on angled steel posts, the blue car halfway, and the girder carried high over the road below.' },
    { file: 'File:Talstation der Schlossbergbahn mit Kiosk im Freiburger Stadtgarten 4.jpg', caption: 'The valley station in the Stadtgarten in July 2015: the grey concrete building of 1968 with «SCHLOSSBERG-BAHN» in letters on it, a row of glass blocks and a planted roof, and the kiosk under its blue awning, with people sitting in front.' },
    { file: 'File:Landappbw 1000406 1823 Seilbahn Schlossbergbahn Freiburg.jpg', caption: 'Building the inclined lift, photographed in June 2008 according to Wikimedia Commons: the steel posts braced in pairs, the girder climbing the cleared slope, a worker walking up it, and the upper station under scaffolding.' },
    { file: 'File:Freiburg Schlossbergbahn von unten - W134Nr.084026c - Willy Pragher.jpg', caption: 'The cable car that came before it, on 8 August 1968, photographed by Willy Pragher: its small gondolas on the ropes, the steel lattice pylons up the hill, and people waiting at the entrance below.' },
  ],
  'augustinermuseum': [
    { file: 'File:Bild-Augustiner Museum Freiburg 2006.04.08 01.JPG', caption: 'The front on the Augustinerplatz on 8 April 2006, during the renovation («trotz Umbau geöffnet»): on the left the church’s gable with its oval windows and its arched door, then the yellow convent wing with three rows of framed windows, barred on the ground floor, and its dormers, and on the right the taller corner pavilion.' },
    { file: 'File:Augustiner Museum (Freiburg) jm9384.jpg', caption: 'The same front in 2013, after the first stage of the renovation: the plain light entrance block of 2010 now stands before the church’s gable, the convent wing and its pavilion are unchanged, and the pavilion carries a banner of the museum.' },
    { file: 'File:Augustinermuseum in Freiburg, Gehweg gesperrt wegen herabgefallener Fassadenteile.jpg', caption: 'The church’s north wall on the Salzstraße in 2019, its pavement closed because pieces of the facade had fallen: the tall round-headed windows with round windows above them, a small pointed window low down, and the tram lines in the street.' },
    { file: 'File:Augustinereremitenkirche als Stadttheater.jpg', caption: 'The church as the city theatre in 1910, its last year as one (the date the German Wikipedia gives the picture): the long side with its round windows and an iron fire escape, the rose window in the gable, and the entrance building with its arcades on the corner of the street.' },
    { file: 'File:Freiburg- Schusterstraße und Salzstraße mit Schwabentor, Augustinermuseum, von Westen - LABW - Staatsarchiv Freiburg W 134 Nr. 088029a.jpg', caption: 'The old town from the air in 1971, from the west, photographed by Willy Pragher: in the middle the church’s light gable and the convent wing on the Augustinerplatz, then a car park; up to the right the Schwabentor, and at the top the wood of the Schlossberg.' },
  ],
  'konzerthaus': [
    { file: 'File:Konzerthaus - Westfront.jpg', author: 'Étienne Winkelmuller, edited by Takuro Kato', date: '2006-03-14', caption: 'The west front in the evening light: on the left the granite corner, then the thin underside of the Stadtloggia on its slender round columns, each with a dish at its head; under it the glass front of two storeys and the large drum, a cone-shaped sculpture on the forecourt, and on the right the hotel.' },
    { file: 'File:Freiburg Konzerthaus von oben.jpg', caption: 'From the air on 15 April 2007: the low flat-roofed body with its round roof lights, the white great hall rising from it, the large drum as a ring round a lower middle, the small drum behind, and the canopy on its columns reaching out over the forecourt; on the right the hotel, and at the bottom a bridge with the street on it.' },
    { file: 'File:Konzerthaus - Stadtloggia Überblick.jpg', author: 'Takuro Kato', date: '2006-03-14', caption: 'The point of the Stadtloggia from below: its two edges meeting high over the forecourt, the columns under it, the drum’s pale wall behind them, and on the right the long wall of the hotel.' },
    { file: 'File:Konzerthaus - Kolonnadenbau (1).jpg', author: 'Takuro Kato', date: '2006-03-14', caption: 'The north front, with tram rails in the street before it: square piers of grey-pink granite on the ground floor, two rows of windows above them, and the edge of the canopy at the top.' },
    { file: 'File:Blick von der Radstation in Freiburg auf Konzerthaus mit Hotel, rechts die Wiwilíbrücke.jpg', caption: 'Looking across the railway on 31 July 2015, from the terrace of the bicycle station: the Konzerthaus with its canopy, columns and drum, the hotel beside it, the blue Wiwilíbrücke on the right, and the wooded hills behind the town.' },
  ],
  'basler-hof': [
    { file: 'File:Basler Hof (Freiburg) 4061.jpg', caption: 'The front on the Kaiser-Joseph-Straße from the south-west, 2011: the stepped gable on the corner of the Marktgasse, the ground floor of red sandstone, the two oriels under their pointed red helmets, the small corner oriel, the epitaph with its figures and the portal; a second stepped gable at the far end, and the Münster’s spire behind.' },
    { file: 'File:Freiburg- Außenansicht des Basler Hofes nach dem Neuanstrich - LABW - Staatsarchiv Freiburg W 134 Nr. 106083a.jpeg', caption: 'The same corner on a wet day in January 1977, after the front was newly painted, with the wing along the Marktgasse on the left and a tram in the street.' },
    { file: 'File:2019-04-16, Basler Hof, Karstadt und Motel One, Blick von der Achteckhalle des Freiburger Münsterturms.jpg', caption: 'From the octagon of the Münster tower, April 2019: in front, the Basler Hof’s wings round its courtyard under brown roofs with dormers, a small copper roof in the courtyard and arches on the ground floor of the nearest wing; behind, the department store’s long roof and the white hotel tower.' },
    { file: 'File:Freiburg Bauten b 442.jpg', caption: '«Bezirksamtsgebäude in Freiburg i/B früher: Basler Hof», the plate in the book on Freiburg’s buildings of 1898: a section through the front range under its stepped gable and tall roof, the courtyard side with the stair tower under its onion dome, an inscription tablet and a statue in a niche, and the ground plan round the courtyard.' },
  ],
  'herz-jesu-kirche': [
    { file: 'File:Herz-Jesu-Kirche Freiburg.jpg', caption: 'The tower front and the north side in April 2011: the two towers with their four gables and green helms patterned in white, gilded knobs and crosses on top; the rose window over the portal, the round stair turret beside the north tower, the green ridge turret and the gable of the north transept.' },
    { file: 'File:Herz Jesu-Kirche (Freiburg) 02.jpg', caption: 'The south side in the snow, February 2010: the choir under its many-sided green roof, the south transept’s gable with its rose, the aisle under its lean-to roof, the ridge turret and the towers behind.' },
    { file: 'File:Aerial View - Freiburg im Breisgau-Herz-Jesu-Kirche.jpg', caption: 'From above in October 2012: the tower front over the trees of the Stühlinger Kirchplatz, a fountain in front of it, the roofs of the church behind the towers, and on the right the tram running up to the bridge.' },
    { file: 'File:Freiburg Bauten b 386.jpg', caption: '«Südöstliche Ansicht», the plate in the book on Freiburg’s buildings of 1898: the church just finished, on open ground — the towers’ helms patterned in glazed tiles, the flying buttresses over the aisle, the ridge turret, and the sacristy at the far end.' },
    { file: 'File:Freiburg im Breisgau- Eingerüstete Herz-Jesu-Kirche im Stühlinger - LABW - Staatsarchiv Freiburg W 140 Nr. 14082.jpeg', caption: 'The two towers wrapped in scaffolding on 11 October 1995, the ridge turret between them; in front, trees, caravans and a large tent.' },
  ],
  'hauptfriedhof': [
    { file: 'File:Einsegnungshalle Hauptfriedhof Freiburg jm10024.jpg', caption: 'The Einsegnungshalle in May 2014, seen down a path between the trees: the front arm with its round-arched door and windows, and over the leaves the copper dome, its lantern and the gilded cross.' },
    { file: 'File:Aerial View - Freiburg im Breisgau-Hauptfriedhof2.jpg', caption: 'From above in October 2012: the green copper dome and its lantern over the octagonal drum with its round windows, the copper roofs of the arms, the porch with figures over the door, and on the left the roof of the range behind.' },
    { file: 'File:Freiburg Eingangstor Hauptfriedhof.jpg', caption: 'The gate from the street in September 2007: the high middle arch under a pediment, the two lower side arches, dark columns on pedestals, and the two pairs of angels holding the plaques with 1894 and 1899; the cemetery’s brick wall on the left.' },
    { file: 'File:Krematorium Freiburg Hauptfriedhof.jpg', caption: 'The crematorium in March 2010: the portico of fluted columns on its podium, the stair up to it, the half-columns along the side and the fire bowl on three legs over the front gable.' },
    { file: 'File:Freiburg Bauten b 417.jpg', caption: '«Leichen- und Einsegnungshalle», the plate in the book on Freiburg’s buildings of 1898: the hall just finished, on bare ground — the arms under their pediments, the portal under a round window, the lower corners, the drum with its round windows, the ribbed dome, the open lantern and the cross; on the left, the range behind.' },
  ],
  'alter-friedhof': [
    { file: 'File:Freiburg-Old Cemetery-Chapel-01ESD.jpg', caption: 'The St. Michaelskapelle in August 2019, at the end of the main path between the trees and the graves: the white south gable with an oval window and a small cross at its top, the porch of three round arches on red sandstone pillars, and close in front of it the big cross with the figure of Christ.' },
    { file: 'File:Alter Friedhof in Freiburg mit St.-Michaels-Kapelle und Wohnhaus.jpg', caption: 'The chapel from the north-west in March 2021, behind a stone cross: the lower choir with a small window in its gable, the nave behind it with the bell turret and its copper onion on the ridge, round-arched windows along the side, and on the left the house against the choir.' },
    { file: 'File:Alter Friedhof in Freiburg mit St.-Michaels-Kapelle.jpg', caption: 'The chapel’s west side in March 2021: the lower choir on the left, then the nave with its round-arched windows framed in red sandstone and a dormer in the tiled roof; gravestones on the lawn in front.' },
    { file: 'File:Freiburg im Breisgau. Der Alte Friedhof. 02.jpg', caption: 'A grave monument in September 2016: Saint Ida in prayer, her long hair down her back, on a tall pedestal under the trees — the grave of Ida Leis, who died in 1860, and of Ferdinand Gehri, who died in 1861.' },
    { file: 'File:Alter Friedhof (Freiburg) 4121.jpg', caption: 'Behind the chapel in January 2011: an obelisk on a mossy boulder, inscribed «Den deutschen Kriegern», between old plane trees and yews, with a row of dark grave markers on the left.' },
  ],
  'augustinerplatz': [
    { file: 'File:Augustinerplatz Freiburg 01.jpg', caption: 'The square in August 2023: on the left the town wall of rough stone with a door in its foot and parasols on the terrace above it, the Säule der Toleranz before it; on the right the broad steps up to the terrace, people sitting on them, and over the roofs the Münster’s spire.' },
    { file: 'File:Blick vom Augustinermuseum auf den Augustinerplatz in Freiburg.jpg', caption: 'From the Augustinermuseum in April 2015: the lower square, the wedge of steps up to the terrace with its café under white parasols, the end of the town wall beside them, chestnut trees in flower, the Schönberg beyond the roofs, and in front the dark granite stele.' },
    { file: 'File:Stadtmauer (Freiburg) 3592.jpg', caption: 'The town wall in January 2011: rough stone with piers along its top, a small corbelled bay of red sandstone, doors in its foot; bare trees and bicycles before it, and a yellow building on the right.' },
    { file: 'File:Alte Stadtmauer.jpg', caption: 'Letters set into the cobbles in September 2012: «ALTE STADTMAUER BIS CA. 1825», the old town wall until about 1825, where the paving marks its line.' },
    { file: 'File:Freiburg im Breisgau- Blick von der Salzstraße auf den Augustinerplatz - LABW - Staatsarchiv Freiburg W 140 Nr. 13177.jpeg', caption: 'Through a passage from the Salzstraße in February 1987: Rückriem’s granite stele of the year before, a tall split block, on the cobbled square, people walking by, the houses across the square behind it.' },
  ],
  'kronenbruecke': [
    { file: 'File:Gartenstraße Bridge.jpg', caption: 'The iron bridge before the Friedrichsbrücke, about 1898: a lattice girder on stone abutments over the Dreisam, an iron railing with lamps at its ends, men in hats along it, and large villas behind.' },
    { file: 'File:Schnewlinbrücke über die Dreisam und B 31a in Freiburg, Jugendstilgeländer mit Drache 3.jpg', caption: 'The railing of the old Friedrichsbrücke, now on the Schnewlinbrücke, in January 2015: chestnut and oak branches in silver-painted iron, and a dragon with a curled tail at its end.' },
    { file: 'File:Kronenbrücke in Freiburg (6).jpg', caption: 'The oval double bridge in March 2013: a railing round the oval opening over the river, the carriageway round it, and an office building with a glass tower behind.' },
    { file: 'File:2018-08-26, Neubau der Freiburger Kronenbrücke, die - im Vergleich zur alten Brücke - schmalere Lichtöffnung.jpg', caption: 'The new bridge from below in August 2018: the long opening between its two concrete decks, their railings, two masts for the tram wires, and the steel struts under the deck.' },
    { file: 'File:Kronenbrücke (Freiburg im Breisgau) jm89818 02.jpg', caption: 'The new bridge on the night of 24 December 2018: its lamp posts lit blue along the railing, the lanes and arrows of the road, and traffic lights beyond.' },
  ],
  'schwabentorbruecke': [
    { file: 'File:Schwabentorbrücke (Freiburg im Breisgau) 7843.jpg', caption: 'The bridge towards the Schwabentor in May 2012: Malterer’s statue on its red pedestal, the small fountain house with its green spire, the railing with its coats of arms, the white tower with its red roof and green lantern, and Albertus Magnus on the right; the Schwabentor at the end of the street.' },
    { file: 'File:Schwabentorbrücke (Freiburg im Breisgau) 7917.jpg', caption: 'The north tower and the fountain house from the river in May 2012: the white shaft on its stepped base of red sandstone, the corbelled arches, the tiled roof and the copper lantern, and the crenellated wall with the little turret at its end.' },
    { file: 'File:Schwabentorbrücke (Freiburg im Breisgau) 7804.jpg', caption: 'From the east in May 2012: the round crenellated south tower on the left, the concrete side of the bridge over the Dreisam with plants along it, the white north tower behind, and a statue at each end.' },
    { file: 'File:Schwabentorbrücke 1899.jpg', caption: 'Malterer’s statue in 1899: the knight in helmet and mail with a kneeling figure at his feet, on a tall pedestal, a tower with a lantern behind, people walking a dog, and a horse tram on the right.' },
    { file: 'File:Freiburg Bauten b 124.jpg', caption: 'The new bridge in the book «Freiburg im Breisgau. Die Stadt und ihre Bauten» of 1898: the railing with its coats of arms on both sides, the tower with its lantern and the crenellated river wall on the left, a statue and the round south tower on the right, the hills behind.' },
  ],
  'zum-roten-baeren': [
    { file: 'File:Hotel Bären Freiburg.JPG', caption: 'The front in November 2008: three storeys painted red with grey diamonds and crests dated 1358, 1444, 1641, 1651 and 1685, «HOTEL BÄREN WEIN- UND BIERSTUBEN» over the ground floor, the gateway on the right with the golden bear above it, and dormers in the roof.' },
    { file: 'File:Hotel Bären, Oberlinden 12 in Freiburg im Br. (2025).jpg', caption: 'From the street in June 2025: the painted front between its neighbours, red geraniums at the windows, and the steep roof with its two rows of dormers.' },
    { file: 'File:Freiburg - Hotel Bären (2498639292).jpg', caption: 'The sign in June 1963: the golden bear on a wrought-iron bracket over the words «Ältester Gasthof Deutschlands», two lanterns marked «Bären», and the painted front with a crest dated 1685.' },
    { file: 'File:Keller, Zum roten Bären Freiburg - 2.jpg', caption: 'In the cellar on the open-monument day of September 2003: medieval walls of rubble and brick, an arch, and visitors on a guided tour.' },
  ],
};
