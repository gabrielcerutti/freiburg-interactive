// The timeline: a row of years, each an old plan of the city (public/plan/plans.json, made by tools/plan.mjs), and
// "Today" — and after it the stops that lie ahead, if any (`ahead`: src/future.js), which keep today's ground.
// Picking a year lays that plan on the ground, in colour as it was scanned and in the ink look redrawn
// with the viewer's own ink and paper; "Today" brings back the ground drawn from OpenStreetMap.
// The buildings follow (src/city.js, moved by src/main.js): those that stood then, as far as the plans tell, rise
// out of the ground and the others sink into it. One plan is held in memory at a time, and of it only a small picture
// of the whole and the pieces near the camera (src/ground.js).
// Under the years, a note says what changed by that year and which map it comes from. It can be put away («hide the
// note») and stays as each visitor left it; what cannot wait (a plan that did not load) is shown either way.
import { t, has } from './i18n.js';

/** a year's name on the timeline, in the language shown («Nov 1944»: the damage map) */
export const planLabel = (p) => (has(`plan.label.${p.key}`) ? t(`plan.label.${p.key}`) : p.label);
/** what a plan is (public/plan/plans.json writes it in English: tools/plan.mjs), in the language shown */
const planNote = (p) => (has(`plan.note.${p.key}`) ? t(`plan.note.${p.key}`) : p.note);

/**
 * `el`: the bar's element; `ground`: from buildGround; `onChange(plan | null)` is called after each change;
 * `about(plan | null)` gives the note's first lines (HTML): what changed by then.
 */
export async function createTimeline(el, ground, base, { onChange = () => {}, about = () => '', ahead = [] } = {}) {
  let list;
  try {
    const res = await fetch(`${base}plan/plans.json`);
    if (!res.ok) return null;
    list = await res.json();
  } catch { return null; } // (no plans: no timeline, and the ground stays today's)

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  el.innerHTML = `
    <div class="years" role="group" aria-label="${esc(t('timeline.years'))}">
      ${list.plans.map((p) => `<button data-key="${esc(p.key)}" aria-pressed="false">${esc(planLabel(p))}</button>`).join('')}
      <button data-key="" aria-pressed="true">${esc(t('today'))}</button>
      ${ahead.map((p) => `<button data-key="${esc(p.key)}" aria-pressed="false" title="${esc(t('timeline.ahead'))}">${esc(p.label)}</button>`).join('')}
    </div>
    <button class="more" type="button" aria-controls="year-note"></button>
    <div class="note" id="year-note" aria-live="polite"></div>`;
  el.hidden = false;
  const note = el.querySelector('.note'), more = el.querySelector('.more');
  let current = null, asked = 0;

  let open = true;
  // (open the first time on a wide screen; on a narrow one, where it would cover the map, folded — one click away.
  // What the visitor chose last is kept)
  try { const kept = localStorage.getItem('year-note'); open = kept ? kept !== '0' : !matchMedia('(max-width: 1000px)').matches; } catch { /* no storage: open */ }
  const fold = () => {
    el.classList.toggle('open', open); more.setAttribute('aria-expanded', String(open));
    more.textContent = t(open ? 'timeline.hide' : 'timeline.show');
    more.title = t(open ? 'timeline.hide.title' : 'timeline.show.title');
  };
  more.addEventListener('click', () => { open = !open; try { localStorage.setItem('year-note', open ? '1' : '0'); } catch { /* never mind */ } fold(); });
  fold();
  const write = (plan) => {
    el.classList.remove('failed');
    note.innerHTML = `<p>${about(plan)}</p>` + (plan ? `<p class="map">${t(plan.ahead ? 'timeline.sources' : 'timeline.map')}: ${esc(planNote(plan))}${plan.page ? ` <a href="${esc(plan.page)}" target="_blank" rel="noopener">${esc(plan.link ?? t('timeline.record'))}</a>` : ''}</p>` : '');
  };
  write(null);

  async function show(key) {
    // (a stop that lies ahead has no plan to lay down: the ground stays today's)
    const plan = list.plans.find((p) => p.key === key) ?? ahead.find((p) => p.key === key) ?? null, mine = ++asked;
    for (const b of el.querySelectorAll('button[data-key]')) { const on = b.dataset.key === (plan?.key ?? ''); b.setAttribute('aria-pressed', String(on));
      if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } // (in a narrow window the row scrolls: the year picked is never out of sight)
    write(plan);
    // (the ground loads the plan — a small picture of the whole of it first, the pieces near the camera after — and
    // keeps the plan before on until the new one is there: src/ground.js)
    if (plan && !plan.ahead) el.classList.add('busy');
    const ok = await ground.showPlan(plan?.ahead ? null : plan, base);
    if (mine !== asked) return; // (another year was picked meanwhile)
    el.classList.remove('busy');
    if (!ok) { note.innerHTML = `<p>${t('timeline.failed')}</p>`; el.classList.add('failed'); }
    current = ok ? plan : null;
    onChange(current);
  }
  el.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-key]'); if (b) show(b.dataset.key); });
  return { show, get plan() { return current; }, plans: list.plans };
}
