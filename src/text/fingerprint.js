// What a translation of a landmark was made from: a short fingerprint of the English (FNV-1a, 32 bits, of its JSON).
// Each entry of src/text/<lang>-places.js carries the fingerprint of the English card and of the English captions
// it translates. When the English changes, the fingerprints no longer match: the viewer shows the English for that
// place (src/i18n.js), and `node tools/check-text.mjs` says the translation is out of date until it is brought up to
// date and stamped again (`--stamp`). Used by the viewer and by the tools alike, so it touches nothing but its input.

export function fingerprint(value) {
  const s = JSON.stringify(value);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** the English a card's translation is made from: what the card and the viewer show of a place (PLACE, src/places/) */
export const cardSource = (P) => [P.name, P.localName ?? '', P.card.title, P.card.years, P.card.text, P.assumptions];
