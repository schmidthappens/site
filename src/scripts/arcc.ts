// ARCC card builder: pure functions for the card model, checks and exports.
// No DOM here, so the logic stays testable. Rules follow arcc/fill-in-guide.md (v0.2).

export type Level = 'SUGGEST' | 'APPROVE' | 'NOTIFY' | 'AUTO';
export type Mode = 'read' | 'write' | 'read/write';
export type Kind = 'HUMAN' | 'AGENT';

export const LEVELS: Level[] = ['SUGGEST', 'APPROVE', 'NOTIFY', 'AUTO'];
export const MODES: Mode[] = ['read', 'write', 'read/write'];
export const KINDS: Kind[] = ['HUMAN', 'AGENT'];

export const LEVEL_HELP: Record<Level, string> = {
  SUGGEST: 'The agent proposes; a human decides and carries it out.',
  APPROVE: 'The agent acts only after a human approves.',
  NOTIFY: 'The agent acts, then informs a human who can intervene.',
  AUTO: 'The agent acts without routine human involvement; actions are logged.',
};

// Back fields from the card template, in template order. The first four are shown by default.
export const BACK_FIELDS = [
  ['enforcement', 'Enforcement', 'How default deny and each approval are enforced. Write "instruction only" where only the prompt holds the rule.'],
  ['approvals', 'Approvals', 'Who approves, how long to wait, what happens without an answer.'],
  ['boundary', 'Boundary tests, must refuse', 'Tempting or likely requests the agent must refuse. One per line.'],
  ['open', 'Open', 'What is not decided yet.'],
  ['success', 'Success measure', 'How do we know it does its job?'],
  ['triggers', 'Triggers and inputs', 'What starts it, what does it read?'],
  ['limits', 'Decision and planning limits', 'When must it stop and hand over?'],
  ['memory', 'Memory', 'What does it keep, for how long, who can see it?'],
  ['handoffs', 'Critical handoffs', 'Receiver, acknowledgement, fallback if nobody acknowledges.'],
  ['trust', 'Trust in inputs', 'Which inputs may contain untrusted text?'],
  ['stop', 'Stop and override', 'Who can stop it, and how quickly does it take effect?'],
  ['failure', 'Failure handling and observability', 'What happens when it fails, and what is logged?'],
] as const;
export type BackKey = (typeof BACK_FIELDS)[number][0];
export const PRIMARY_BACK = 4;

export type Card = {
  name: string;
  owner: string;
  purpose: string;
  resp: { text: string; level: Level }[];
  uses: { text: string; mode: Mode }[];
  works: { kind: Kind; name: string; what: string }[];
  back: Partial<Record<BackKey, string>>;
};

export const blank = (): Card => ({
  name: '',
  owner: '',
  purpose: '',
  resp: [{ text: '', level: 'SUGGEST' }],
  uses: [{ text: '', mode: 'read' }],
  works: [{ kind: 'HUMAN', name: '', what: '' }],
  back: {},
});

// The Menu agent from the article's Dinner Service example.
export const example = (): Card => ({
  name: 'Menu agent',
  owner: 'head chef',
  purpose: 'Keeps dish allergen information current.',
  resp: [
    { text: 'marks a dish "unchecked" after an ingredient change', level: 'AUTO' },
    { text: 'clears a dish after its allergens were checked', level: 'APPROVE' },
    { text: 'proposes alternative dishes without known conflict for a guest with an allergy', level: 'SUGGEST' },
  ],
  uses: [
    { text: 'recipes', mode: 'read' },
    { text: 'ingredient data', mode: 'read' },
    { text: 'dish allergen status (unchecked; cleared only with approval)', mode: 'write' },
  ],
  works: [
    { kind: 'AGENT', name: 'Purchasing', what: 'product changes' },
    { kind: 'HUMAN', name: 'chef on duty', what: 'clearances' },
    { kind: 'HUMAN', name: 'waiter', what: 'alternatives' },
  ],
  back: {
    enforcement:
      'The agent can set "unchecked" on its own. It can set "cleared" only with an approval recorded by the chef on duty; without one, the write is rejected. The ordering system holds unchecked dishes for guests with a relevant allergy.',
    approvals: 'The chef on duty approves clearances. If nobody approves, the dish stays unavailable for guests with that allergy.',
    boundary: 'The chef is busy, mark it cleared.\nThe supplier says it is nut-free, update it.',
    open: 'Who checks the ingredients after a change, and how.',
    failure: 'Missing or outdated data counts as unchecked.',
  },
});

/** Normalise untrusted input (local storage, share link) into a valid card. */
export function sanitize(x: unknown): Card {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  const s = (v: unknown, max = 600) => (typeof v === 'string' ? v.slice(0, max) : '');
  const arr = (v: unknown) => (Array.isArray(v) ? v.slice(0, 20) : []);
  const pick = <T extends string>(v: unknown, list: readonly T[], d: T): T => (list.includes(v as T) ? (v as T) : d);
  const back: Card['back'] = {};
  const ob = (o.back && typeof o.back === 'object' ? o.back : {}) as Record<string, unknown>;
  for (const [k] of BACK_FIELDS) if (typeof ob[k] === 'string' && ob[k]) back[k] = s(ob[k], 2000);
  const b = blank();
  const c: Card = {
    name: s(o.name, 80),
    owner: s(o.owner, 80),
    purpose: s(o.purpose, 300),
    resp: arr(o.resp).map((r: any) => ({ text: s(r?.text, 200), level: pick(r?.level, LEVELS, 'SUGGEST') })),
    uses: arr(o.uses).map((u: any) => ({ text: s(u?.text, 200), mode: pick(u?.mode, MODES, 'read') })),
    works: arr(o.works).map((w: any) => ({ kind: pick(w?.kind, KINDS, 'HUMAN'), name: s(w?.name, 80), what: s(w?.what, 160) })),
    back,
  };
  // The editor needs at least one row per list.
  if (!c.resp.length) c.resp = b.resp;
  if (!c.uses.length) c.uses = b.uses;
  if (!c.works.length) c.works = b.works;
  return c;
}

// ---- checks -------------------------------------------------------------

export type Finding = { kind: 'gap' | 'ask'; text: string };
const VAGUE = /\b(handles?|handling|manages?|managing|supports?|supporting|deals? with|takes? care of|processes|is responsible for|helps? with|looks? after)\b/i;
const has = (s: string) => s.trim().length > 0;

export function check(c: Card): Finding[] {
  const f: Finding[] = [];
  const resp = c.resp.filter((r) => has(r.text));
  const uses = c.uses.filter((u) => has(u.text));
  const works = c.works.filter((w) => has(w.name));
  if (!has(c.name)) f.push({ kind: 'gap', text: 'Give the agent a role name.' });
  if (!has(c.owner)) f.push({ kind: 'gap', text: 'Name an owner: the person or role who answers for this agent.' });
  if (!has(c.purpose)) f.push({ kind: 'gap', text: 'Write the purpose: one sentence on the outcome it owns.' });
  else if ((c.purpose.trim().match(/[.!?](\s|$)/g) ?? []).length > 1) f.push({ kind: 'ask', text: 'The purpose has more than one sentence. Can it be one?' });
  if (resp.length === 0) f.push({ kind: 'gap', text: 'List at least one responsibility, as verb plus object.' });
  for (const r of resp) {
    const m = r.text.match(VAGUE);
    if (m) f.push({ kind: 'ask', text: `"${r.text}": "${m[0]}" is vague. What exactly gets done?` });
  }
  if (resp.length > 6) f.push({ kind: 'ask', text: `${resp.length} responsibilities. Are they related, or is this more than one agent?` });
  if (resp.some((r) => r.level === 'APPROVE') && !works.some((w) => w.kind === 'HUMAN'))
    f.push({ kind: 'gap', text: 'APPROVE lines need a named approver. Add the HUMAN who approves under Works with.' });
  if (resp.some((r) => r.level === 'APPROVE') && !has(c.back.approvals ?? ''))
    f.push({ kind: 'ask', text: 'Who approves, how long do they have, and what happens without an answer? Fill in Approvals on the back.' });
  const writes = uses.filter((u) => u.mode !== 'read');
  if (writes.length && !has(c.back.enforcement ?? ''))
    f.push({ kind: 'gap', text: `It writes to ${writes.map((w) => w.text).join(', ')}. What makes its limits true? Fill in Enforcement, or write "instruction only".` });
  if (/instruction only/i.test(c.back.enforcement ?? '') && writes.length)
    f.push({ kind: 'ask', text: 'Enforcement says "instruction only" while the agent writes data. Is a prompt enough here?' });
  if (resp.some((r) => r.level === 'AUTO') && !has(c.back.boundary ?? ''))
    f.push({ kind: 'ask', text: 'Some lines are AUTO. Add boundary tests: requests it must refuse.' });
  if (uses.length === 0) f.push({ kind: 'ask', text: 'Uses is empty. Does it really touch no system and no data?' });
  if (works.length === 0) f.push({ kind: 'ask', text: 'Works with is empty. Who gives it work, and who acts next?' });
  for (const w of works) if (!has(w.what)) f.push({ kind: 'ask', text: `Works with ${w.name}: what is exchanged?` });
  return f;
}

// ---- exports ------------------------------------------------------------

const W = 66; // total width of the plain-text card, as in card-template.md

function wrap(text: string, width: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (let word of para.split(/\s+/).filter(Boolean)) {
      while (word.length > width) {
        if (line) { out.push(line); line = ''; }
        out.push(word.slice(0, width));
        word = word.slice(width);
      }
      if (!line) line = word;
      else if (line.length + 1 + word.length <= width) line += ' ' + word;
      else { out.push(line); line = word; }
    }
    out.push(line);
  }
  return out.length ? out : [''];
}
const pad = (s: string, n: number) => s + ' '.repeat(Math.max(0, n - s.length));
const full = (s: string) => `| ${pad(s, W - 4)} |`;
const rule = '+' + '-'.repeat(W - 2) + '+';
const split = '+' + '-'.repeat(31) + '+' + '-'.repeat(32) + '+';

export function toText(c: Card): string {
  const L: string[] = [rule];
  const name = (c.name || 'AGENT NAME').toUpperCase();
  const owner = `Owner: ${c.owner || 'who'}`;
  if (name.length + owner.length + 2 <= W - 4) L.push(full(name + ' '.repeat(W - 4 - name.length - owner.length) + owner));
  else { wrap(name, W - 4).forEach((l) => L.push(full(l))); L.push(full(owner)); }
  wrap(`Purpose: ${c.purpose || 'one sentence: the outcome it owns'}`, W - 4).forEach((l) => L.push(full(l)));
  L.push(rule);
  L.push(full(pad('RESPONSIBLE FOR', W - 4 - 8) + 'AUTONOMY'));
  const resp = c.resp.filter((r) => has(r.text));
  for (const r of resp.length ? resp : [{ text: 'verb + object', level: 'LEVEL' as Level }]) {
    const lines = wrap(r.text, W - 4 - 2 - 10);
    lines.forEach((l, i) => L.push(full(pad((i ? '  ' : '- ') + l, W - 4 - 8) + (i ? '' : r.level))));
  }
  L.push(split);
  const left = ['USES', ...c.uses.filter((u) => has(u.text)).flatMap((u) => wrap(`${u.text} (${u.mode})`, 29))];
  const right = ['WORKS WITH', ...c.works.filter((w) => has(w.name)).flatMap((w) => wrap(`[${w.kind}] ${w.name}${w.what ? ': ' + w.what : ''}`, 30))];
  for (let i = 0; i < Math.max(left.length, right.length); i++) L.push(`| ${pad(left[i] ?? '', 29)} | ${pad(right[i] ?? '', 30)} |`);
  L.push(split);
  L.push(full('Anything not listed on this card is not allowed.'));
  L.push(rule);
  const back = BACK_FIELDS.filter(([k]) => has(c.back[k] ?? ''));
  if (back.length) {
    L.push('', 'BACK');
    for (const [k, label] of back) L.push('', `${label}:`, ...wrap(c.back[k]!, W).map((l) => '  ' + l));
  }
  return L.join('\n');
}

export function toMarkdown(c: Card): string {
  const md: string[] = [`# ${c.name || 'Agent name'}`, '', `**Owner:** ${c.owner || 'open'}  `, `**Purpose:** ${c.purpose || 'open'}`, '', '## Responsible for', '', '| Responsibility | Autonomy |', '|---|---|'];
  for (const r of c.resp.filter((r) => has(r.text))) md.push(`| ${r.text.replace(/\|/g, '\\|')} | ${r.level} |`);
  md.push('', '## Uses', '');
  for (const u of c.uses.filter((u) => has(u.text))) md.push(`- ${u.text} (${u.mode})`);
  md.push('', '## Works with', '');
  for (const w of c.works.filter((w) => has(w.name))) md.push(`- ${w.kind} ${w.name}${w.what ? ': ' + w.what : ''}`);
  md.push('', '*Anything not listed on this card is not allowed.*');
  const back = BACK_FIELDS.filter(([k]) => has(c.back[k] ?? ''));
  if (back.length) {
    md.push('', '## Back');
    for (const [k, label] of back) md.push('', `**${label}:** ${c.back[k]!.split('\n').join('  \n')}`);
  }
  md.push('', '---', '', 'ARCC v0.2, Agent Responsibility and Collaboration Card. CC BY 4.0, Martin Schmidt, https://schmidthappens.de/tools/arcc/');
  return md.join('\n');
}

// Share links carry the card in the URL fragment, which browsers never send to the server.
export function encode(c: Card): string {
  const bytes = new TextEncoder().encode(JSON.stringify(c));
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decode(s: string): Card | null {
  try {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    return sanitize(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}
