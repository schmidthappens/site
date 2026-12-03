// DOM side of the ARCC card builder. All user text goes through textContent or input values,
// never through innerHTML, because a shared link can carry any text.
import {
  type Card, type Level, type Mode, type Kind, LEVELS, MODES, KINDS, LEVEL_HELP, BACK_FIELDS, PRIMARY_BACK,
  blank, example, sanitize, check, toText, toMarkdown, encode, decode,
} from './arcc';

const KEY = 'arcc-card-v1';
const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string | null | false)[]) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = String(v);
    else if (k === 'text') n.textContent = String(v);
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v as EventListener);
    else if (v !== undefined && v !== false) n.setAttribute(k, String(v));
  }
  for (const k of kids) if (k) n.append(k);
  return n;
};

let card: Card = load();
let uid = 0;

function fromHash(): Card | null {
  const h = location.hash.match(/^#c=(.+)$/);
  if (!h) return null;
  const c = decode(h[1]);
  history.replaceState(null, '', location.pathname);
  flash(c ? 'Card loaded from the link.' : 'The link does not contain a readable card.');
  return c;
}

function load(): Card {
  const h = fromHash();
  if (h) return h;
  try {
    const s = localStorage.getItem(KEY);
    if (s) return sanitize(JSON.parse(s));
  } catch {}
  return example();
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(card)); } catch {}
}

let flashTimer = 0;
function flash(msg: string) {
  queueMicrotask(() => {
    const s = $('#arcc-status');
    if (!s) return;
    s.textContent = msg;
    clearTimeout(flashTimer);
    flashTimer = window.setTimeout(() => (s.textContent = ''), 3500);
  });
}

function update() {
  save();
  renderPreview();
  renderChecks();
}

// ---- editor ---------------------------------------------------------------

function input(label: string, value: string, set: (v: string) => void, opts: { area?: boolean; ph?: string; hideLabel?: boolean; rows?: number } = {}) {
  const id = `f${++uid}`;
  const field = opts.area
    ? el('textarea', { id, rows: opts.rows ?? 2, placeholder: opts.ph ?? '' })
    : el('input', { id, type: 'text', placeholder: opts.ph ?? '', autocomplete: 'off' });
  (field as HTMLInputElement).value = value;
  field.addEventListener('input', () => { set((field as HTMLInputElement).value); update(); });
  return el('label', { class: opts.hideLabel ? 'fld bare' : 'fld', for: id }, el('span', { class: opts.hideLabel ? 'sr' : 'fl', text: label }), field);
}

function select<T extends string>(label: string, value: T, list: readonly T[], set: (v: T) => void, help?: Record<string, string>) {
  const id = `f${++uid}`;
  const s = el('select', { id, class: `sel lv-${value.toLowerCase().replace('/', '')}` }, ...list.map((v) => el('option', { value: v, text: v, title: help?.[v] })));
  s.value = value;
  s.addEventListener('change', () => { set(s.value as T); s.className = `sel lv-${s.value.toLowerCase().replace('/', '')}`; update(); });
  return el('label', { class: 'fld bare', for: id }, el('span', { class: 'sr', text: label }), s);
}

function rowTools<T>(list: T[], i: number, fresh: () => T, name: string) {
  const btn = (txt: string, label: string, fn: () => void, disabled = false) =>
    el('button', { type: 'button', class: 'mini-btn', 'aria-label': label, title: label, disabled: disabled || undefined, onclick: () => { fn(); renderEditor(); update(); } }, txt);
  return el('span', { class: 'rtools' },
    btn('↑', `Move ${name} ${i + 1} up`, () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; }, i === 0),
    btn('↓', `Move ${name} ${i + 1} down`, () => { [list[i + 1], list[i]] = [list[i], list[i + 1]]; }, i === list.length - 1),
    btn('×', `Remove ${name} ${i + 1}`, () => { list.splice(i, 1); if (!list.length) list.push(fresh()); }),
  );
}

function listBlock<T>(title: string, hint: string, list: T[], fresh: () => T, row: (item: T, i: number) => Node, name: string) {
  return el('fieldset', { class: 'grp' },
    el('legend', { text: title }),
    el('p', { class: 'hint', text: hint }),
    ...list.map((item, i) => el('div', { class: 'lrow' }, row(item, i), rowTools(list, i, fresh, name))),
    list.length < 20 && el('button', { type: 'button', class: 'add', onclick: () => { list.push(fresh()); renderEditor(); update(); focusLast(title); } }, `+ Add ${name}`),
  );
}

function focusLast(title: string) {
  const g = [...document.querySelectorAll('#arcc-editor fieldset')].find((f) => f.querySelector('legend')?.textContent === title);
  const ins = g?.querySelectorAll('input');
  (ins?.[ins.length - 1] as HTMLInputElement | undefined)?.focus();
}

function renderEditor() {
  const root = $('#arcc-editor');
  const openMore = (root.querySelector('details') as HTMLDetailsElement | null)?.open ?? BACK_FIELDS.slice(PRIMARY_BACK).some(([k]) => card.back[k]);
  root.classList.add('ready');
  root.replaceChildren(
    el('fieldset', { class: 'grp' },
      el('legend', { text: 'Name, owner, purpose' }),
      el('div', { class: 'two-f' },
        input('Agent name', card.name, (v) => (card.name = v), { ph: 'Reservation agent' }),
        input('Owner', card.owner, (v) => (card.owner = v), { ph: 'who answers for it' })),
      input('Purpose', card.purpose, (v) => (card.purpose = v), { area: true, ph: 'One sentence: the outcome it owns.' }),
    ),
    listBlock('Responsible for', 'Verb plus object, one line each. Put limits into the wording ("up to 8 guests"). Autonomy is set per line.', card.resp,
      () => ({ text: '', level: 'SUGGEST' as Level }),
      (r, i) => el('div', { class: 'pair-f' },
        input(`Responsibility ${i + 1}`, r.text, (v) => (r.text = v), { hideLabel: true, ph: 'verb + object' }),
        select(`Autonomy for responsibility ${i + 1}`, r.level, LEVELS, (v) => (r.level = v), LEVEL_HELP)), 'responsibility'),
    listBlock('Uses', 'Systems, tools and data, each read or write. Not people or agents.', card.uses,
      () => ({ text: '', mode: 'read' as Mode }),
      (u, i) => el('div', { class: 'pair-f' },
        input(`Use ${i + 1}`, u.text, (v) => (u.text = v), { hideLabel: true, ph: 'system or data' }),
        select(`Access for use ${i + 1}`, u.mode, MODES, (v) => (u.mode = v))), 'use'),
    listBlock('Works with', 'Who gives it work or takes work from it, and what is exchanged. Not databases or APIs.', card.works,
      () => ({ kind: 'HUMAN' as Kind, name: '', what: '' }),
      (w, i) => el('div', { class: 'tri-f' },
        select(`Kind for partner ${i + 1}`, w.kind, KINDS, (v) => (w.kind = v)),
        input(`Partner ${i + 1}`, w.name, (v) => (w.name = v), { hideLabel: true, ph: 'name or role' }),
        input(`Exchanged with partner ${i + 1}`, w.what, (v) => (w.what = v), { hideLabel: true, ph: 'what is exchanged' })), 'partner'),
    el('fieldset', { class: 'grp' },
      el('legend', { text: 'Back of the card' }),
      el('p', { class: 'hint', text: 'Fill in only what matters now. Empty fields stay off the card.' }),
      ...BACK_FIELDS.slice(0, PRIMARY_BACK).map(([k, label, ph]) => input(label, card.back[k] ?? '', (v) => (card.back[k] = v), { area: true, ph, rows: k === 'enforcement' ? 3 : 2 })),
      (() => {
        const d = el('details', { class: 'more-f' }, el('summary', { text: `More fields (${BACK_FIELDS.length - PRIMARY_BACK})` }),
          ...BACK_FIELDS.slice(PRIMARY_BACK).map(([k, label, ph]) => input(label, card.back[k] ?? '', (v) => (card.back[k] = v), { area: true, ph })));
        (d as HTMLDetailsElement).open = openMore;
        return d;
      })(),
    ),
  );
}

// ---- preview --------------------------------------------------------------

const ph = (t: string) => el('span', { class: 'ph', text: t });
const lvClass = (l: Level) => `lv${l === 'APPROVE' ? ' approve' : l === 'AUTO' ? ' auto' : ''}`;

function renderPreview() {
  const resp = card.resp.filter((r) => r.text.trim());
  const uses = card.uses.filter((u) => u.text.trim());
  const works = card.works.filter((w) => w.name.trim());
  const front = el('div', { class: 'card face front' },
    el('div', { class: 'nm' }, el('b', { text: card.name || 'Agent name' }), el('span', { class: 'fine', text: `Owner: ${card.owner || 'who answers for it'}` })),
    el('div', {}, card.purpose ? `Purpose: ${card.purpose}` : ph('Purpose: one sentence on the outcome it owns')),
    el('div', {},
      el('div', { class: 'lbl' }, el('span', { text: 'Responsible for' }), el('span', { text: 'Autonomy' })),
      el('ul', {}, ...(resp.length ? resp.map((r) => el('li', {}, el('span', { text: r.text }), el('span', { class: lvClass(r.level), text: r.level, title: LEVEL_HELP[r.level] })))
        : [el('li', {}, ph('verb + object'), el('span', { class: 'lv', text: 'LEVEL' }))]))),
    el('div', { class: 'two' },
      el('div', {}, el('div', { class: 'lbl', text: 'Uses' }), ...(uses.length ? uses.flatMap((u, i) => [i ? el('br') : null, `${u.text} (${u.mode})`]) : [ph('tools, systems and data, read or write')])),
      el('div', {}, el('div', { class: 'lbl', text: 'Works with' }), ...(works.length ? works.flatMap((w, i) => [i ? el('br') : null, el('span', { class: 'tag', text: w.kind }), `${w.name}${w.what ? ': ' + w.what : ''}`]) : [ph('who gives or takes work')]))),
    el('div', { class: 'deny', text: 'Anything not listed on this card is not allowed.' }),
  );
  const backItems = BACK_FIELDS.filter(([k]) => card.back[k]?.trim());
  const back = el('div', { class: 'card face back' },
    el('div', { class: 'nm' }, el('b', { text: 'Back' }), el('span', { class: 'fine', text: card.name || 'Agent name' })),
    el('div', {}, backItems.length
      ? el('dl', { style: 'margin:0' }, ...backItems.flatMap(([k, label]) => [
          el('dt', { text: label }),
          el('dd', {}, ...(k === 'boundary'
            ? card.back[k]!.split('\n').filter((l) => l.trim()).flatMap((l, i) => [i ? el('br') : null, el('q', { text: l.trim().replace(/^["“]|["”]$/g, '') })])
            : [card.back[k]!])),
        ]))
      : ph('Enforcement, approvals, boundary tests and open points appear here once filled in.')),
  );
  const flip = $('#flip');
  flip.querySelectorAll(':scope > .face').forEach((n) => n.remove());
  flip.prepend(front, back);
}

function renderChecks() {
  const f = check(card);
  const gaps = f.filter((x) => x.kind === 'gap').length;
  $('#arcc-score').textContent = f.length === 0 ? 'No gaps found' : `${gaps} ${gaps === 1 ? 'gap' : 'gaps'}, ${f.length - gaps} ${f.length - gaps === 1 ? 'question' : 'questions'}`;
  $('#arcc-checks').replaceChildren(...(f.length
    ? f.map((x) => el('li', { class: x.kind }, el('span', { class: 'ck', text: x.kind === 'gap' ? 'Gap' : 'Ask' }), el('span', { text: x.text })))
    : [el('li', { class: 'ok' }, el('span', { class: 'ck', text: 'OK' }), el('span', { text: 'The card is complete by form. Now play a story with it, next to the cards it works with.' }))]));
}

// ---- actions --------------------------------------------------------------

async function copy(text: string, what: string) {
  try { await navigator.clipboard.writeText(text); flash(`${what} copied.`); }
  catch { flash('Copy failed. Your browser blocked the clipboard.'); }
}

function download(text: string, name: string, type: string) {
  const a = el('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.getAttribute('href')!), 1000);
}

const slug = () => (card.name || 'agent').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'agent';

function bind() {
  const on = (id: string, fn: () => void) => document.getElementById(id)?.addEventListener('click', fn);
  on('act-text', () => copy(toText(card), 'Plain-text card'));
  on('act-md', () => copy(toMarkdown(card), 'Markdown'));
  on('act-dl', () => download(toMarkdown(card), `arcc-${slug()}.md`, 'text/markdown'));
  on('act-link', () => copy(`${location.origin}${location.pathname}#c=${encode(card)}`, 'Share link'));
  on('act-print', () => window.print());
  on('act-example', () => { card = example(); renderEditor(); update(); flash('Example loaded: the Menu agent from the article.'); });
  on('act-clear', () => {
    if (!confirm('Start a new, empty card? The current card is replaced.')) return;
    card = blank(); renderEditor(); update(); flash('Empty card. Start with the name.');
    ($('#arcc-editor input') as HTMLInputElement | null)?.focus();
  });
  // The flip button is bound by the shared script in Base.astro.
}

window.addEventListener('hashchange', () => {
  const c = fromHash();
  if (c) { card = c; renderEditor(); update(); }
});

renderEditor();
update();
bind();
