// The list of landmarks, by district (the «Landmarks» button): every hand-made place the viewer has built, under the
// district it lies in (public/data/districts.json, written by tools/landmark-candidates.mjs from OpenStreetMap's
// district boundaries at each place's own coordinates). A click picks the place; one that does not stand in the year
// shown is dimmed, and picking it is left to the caller (src/main.js moves the timeline to a year it stood in).

import { t } from './i18n.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/**
 * el: the panel; button: the one that opens it; entries: the built places ({ place, … } from src/main.js);
 * districts: { key: name } or null; onPick(entry).
 */
export function createLandmarkList(el, button, entries, districts, { onPick, onOpen = () => {} }) {
  const OTHER = t('landmarks.elsewhere');
  const groups = new Map();
  for (const e of entries) {
    const d = districts?.[e.place.key] ?? OTHER;
    if (!groups.has(d)) groups.set(d, []);
    groups.get(d).push(e);
  }
  const names = [...groups.keys()].sort((a, b) => (a === OTHER) - (b === OTHER) || a.localeCompare(b, 'de'));
  const rows = new Map();
  el.innerHTML = `<header><h2>${esc(t('landmarks.title'))}</h2><span class="count">${entries.length}</span></header><div class="list">`
    + names.map((d) => {
      const list = groups.get(d).sort((a, b) => a.place.name.localeCompare(b.place.name, 'de'));
      return `<section><h3>${esc(d)}</h3><ul>${list.map((e) => `<li><button type="button" data-key="${esc(e.place.key)}">${esc(e.place.name)}<small>${esc(e.place.card?.years ?? '')}</small></button></li>`).join('')}</ul></section>`;
    }).join('') + '</div>'; // (the list scrolls under its header, and fades at its foot: src/style.css)
  for (const b of el.querySelectorAll('button[data-key]')) rows.set(b.dataset.key, b);
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-key]'); if (!b) return;
    const entry = entries.find((e) => e.place.key === b.dataset.key);
    if (entry) onPick(entry);
  });

  function open(on) {
    el.hidden = !on; button.setAttribute('aria-pressed', String(on));
    document.body.classList.toggle('listing', on); // (on a phone the years make room for it: src/style.css)
    if (on) onOpen();
  }
  button.addEventListener('click', () => open(el.hidden));
  return {
    open, toggle: () => open(el.hidden), get isOpen() { return !el.hidden; },
    /** after the year changed: dim the places that do not stand in it (`label`: the year's name; none: today) */
    update(label) {
      for (const e of entries) {
        const b = rows.get(e.place.key); if (!b) continue;
        b.classList.toggle('absent', Boolean(e.hidden));
        b.title = e.hidden ? (label ? t('landmarks.absent', { year: label }) : t('landmarks.absentToday')) : '';
      }
    },
    /** the place shown on the card, marked in the list */
    mark(entry) {
      for (const [k, b] of rows) b.setAttribute('aria-current', String(k === entry?.place.key));
      if (entry && !el.hidden) rows.get(entry.place.key)?.scrollIntoView({ block: 'nearest' }); // (in sight, if the list is long)
    },
  };
}
