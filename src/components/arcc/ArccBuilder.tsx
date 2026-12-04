// ARCC card builder: React island on shadcn/ui base components. The card model, checks and exports
// live in src/scripts/arcc.ts (pure, tested). User text only ever renders as React text, never as HTML,
// because a shared link can carry any text.
import '@/styles/ui.css';
import { Fragment, useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Plus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import {
  type Card, type Level, type Mode, type Kind, LEVELS, MODES, KINDS, LEVEL_HELP, BACK_FIELDS, PRIMARY_BACK,
  blank, example, sanitize, check, toText, toMarkdown, encode, decode,
} from '@/scripts/arcc';

const KEY = 'arcc-card-v1';
const MAX_ROWS = 20;

type Edit = (fn: (c: Card) => void) => void;

// ---- small building blocks ---------------------------------------------------

function TextField({ label, value, onChange, area, rows = 2, placeholder, hideLabel }: {
  label: string; value: string; onChange: (v: string) => void; area?: boolean; rows?: number; placeholder?: string; hideLabel?: boolean;
}) {
  const id = useId();
  const common = { id, value, placeholder, onChange: (e: { target: { value: string } }) => onChange(e.target.value) };
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className={hideLabel ? 'sr-only' : 'text-[13.5px] font-semibold text-muted-foreground'}>{label}</Label>
      {area
        ? <Textarea {...common} rows={rows} className="min-h-0 resize-y bg-background font-sans text-[15.5px] leading-snug md:text-[15.5px]" />
        : <Input {...common} autoComplete="off" className="h-10 bg-background font-sans text-[15.5px] md:text-[15.5px]" />}
    </div>
  );
}

const levelTone: Record<string, string> = {
  APPROVE: 'border-destructive text-destructive',
  AUTO: 'border-primary bg-primary dark:bg-primary dark:hover:bg-primary text-primary-foreground',
};

function Choice<T extends string>({ label, value, options, onChange, help }: {
  label: string; value: T; options: readonly T[]; onChange: (v: T) => void; help?: Record<string, string>;
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as T)}>
      <SelectTrigger aria-label={label} title={help?.[value]} className={cn('h-10 data-[size=default]:h-10 w-full bg-background text-[13px] font-semibold tracking-wide', levelTone[value])}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o} title={help?.[o]} className="text-[13px] font-semibold tracking-wide">{o}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Group({ title, hint, children, name }: { title: string; hint?: string; children: ReactNode; name?: string }) {
  return (
    <fieldset className="grp" data-group={name}>
      <legend>{title}</legend>
      {hint && <p className="hint">{hint}</p>}
      {children}
    </fieldset>
  );
}

function ListBlock<T>({ title, hint, name, list, fresh, edit, pick, row }: {
  title: string; hint: string; name: string; list: T[]; fresh: () => T; edit: Edit;
  pick: (c: Card) => T[]; row: (item: T, i: number) => ReactNode;
}) {
  const move = (i: number, j: number) => edit((c) => { const l = pick(c); [l[i], l[j]] = [l[j], l[i]]; });
  const remove = (i: number) => edit((c) => { const l = pick(c); l.splice(i, 1); if (!l.length) l.push(fresh()); });
  const add = () => {
    edit((c) => { pick(c).push(fresh()); });
    // focus the first text field of the new row once it has rendered
    setTimeout(() => {
      const rows = document.querySelectorAll(`[data-group="${name}"] .lrow`);
      (rows[rows.length - 1]?.querySelector('input') as HTMLInputElement | null)?.focus();
    });
  };
  return (
    <Group title={title} hint={hint} name={name}>
      {list.map((item, i) => (
        <div className="lrow" key={i}>
          {row(item, i)}
          <span className="rtools">
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${name} ${i + 1} up`} title={`Move ${name} ${i + 1} up`} disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp /></Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${name} ${i + 1} down`} title={`Move ${name} ${i + 1} down`} disabled={i === list.length - 1} onClick={() => move(i, i + 1)}><ArrowDown /></Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${name} ${i + 1}`} title={`Remove ${name} ${i + 1}`} onClick={() => remove(i)}><X /></Button>
          </span>
        </div>
      ))}
      {list.length < MAX_ROWS && (
        <Button type="button" variant="outline" size="sm" className="self-start border-dashed" onClick={add}><Plus />Add {name}</Button>
      )}
    </Group>
  );
}

// ---- preview -------------------------------------------------------------------

const Ph = ({ children }: { children: ReactNode }) => <span className="ph">{children}</span>;
const lvClass = (l: Level) => `lv${l === 'APPROVE' ? ' approve' : l === 'AUTO' ? ' auto' : ''}`;

function Preview({ card }: { card: Card }) {
  const resp = card.resp.filter((r) => r.text.trim());
  const uses = card.uses.filter((u) => u.text.trim());
  const works = card.works.filter((w) => w.name.trim());
  const backItems = BACK_FIELDS.filter(([k]) => card.back[k]?.trim());
  return (
    <>
      <div className="card face front">
        <div className="nm"><b>{card.name || 'Agent name'}</b><span className="fine">Owner: {card.owner || 'who answers for it'}</span></div>
        <div>{card.purpose ? `Purpose: ${card.purpose}` : <Ph>Purpose: one sentence on the outcome it owns</Ph>}</div>
        <div>
          <div className="lbl"><span>Responsible for</span><span>Autonomy</span></div>
          <ul>
            {resp.length
              ? resp.map((r, i) => <li key={i}><span>{r.text}</span><span className={lvClass(r.level)} title={LEVEL_HELP[r.level]}>{r.level}</span></li>)
              : <li><Ph>verb + object</Ph><span className="lv">LEVEL</span></li>}
          </ul>
        </div>
        <div className="two">
          <div>
            <div className="lbl">Uses</div>
            {uses.length ? uses.map((u, i) => <span key={i}>{i > 0 && <br />}{u.text} ({u.mode})</span>) : <Ph>tools, systems and data, read or write</Ph>}
          </div>
          <div>
            <div className="lbl">Works with</div>
            {works.length
              ? works.map((w, i) => <span key={i}>{i > 0 && <br />}<span className="tag">{w.kind}</span>{w.name}{w.what ? `: ${w.what}` : ''}</span>)
              : <Ph>who gives or takes work</Ph>}
          </div>
        </div>
        <div className="deny">Anything not listed on this card is not allowed.</div>
      </div>
      <div className="card face back">
        <div className="nm"><b>Back</b><span className="fine">{card.name || 'Agent name'}</span></div>
        <div>
          {backItems.length ? (
            <dl style={{ margin: 0 }}>
              {backItems.map(([k, label]) => (
                <Fragment key={k}>
                  <dt>{label}</dt>
                  <dd>
                    {k === 'boundary'
                      ? card.back[k]!.split('\n').filter((l) => l.trim()).map((l, i) => <span key={i}>{i > 0 && <br />}<q>{l.trim().replace(/^["“]|["”]$/g, '')}</q></span>)
                      : card.back[k]}
                  </dd>
                </Fragment>
              ))}
            </dl>
          ) : <Ph>Enforcement, approvals, boundary tests and open points appear here once filled in.</Ph>}
        </div>
      </div>
    </>
  );
}

function Checks({ card }: { card: Card }) {
  const f = check(card);
  const gaps = f.filter((x) => x.kind === 'gap').length;
  const asks = f.length - gaps;
  const score = f.length === 0 ? 'No gaps found' : `${gaps} ${gaps === 1 ? 'gap' : 'gaps'}, ${asks} ${asks === 1 ? 'question' : 'questions'}`;
  return (
    <section className="checks panel no-print" aria-labelledby="checks-h">
      <div className="checks-top"><h2 id="checks-h">Checks</h2><Badge variant="secondary">{score}</Badge></div>
      <ul>
        {f.length
          ? f.map((x, i) => (
              <li key={i}>
                <Badge variant={x.kind === 'gap' ? 'destructive' : 'outline'} className={cn('w-full justify-center uppercase tracking-wide', x.kind === 'gap' ? 'text-[var(--on-hi)] dark:bg-destructive' : 'text-muted-foreground')}>{x.kind === 'gap' ? 'Gap' : 'Ask'}</Badge>
                <span>{x.text}</span>
              </li>
            ))
          : (
            <li>
              <Badge className="w-full justify-center bg-[var(--sage)] uppercase tracking-wide text-[var(--on-sage)]">OK</Badge>
              <span>The card is complete by form. Now play a story with it, next to the cards it works with.</span>
            </li>
          )}
      </ul>
      <p className="fine">The checks find gaps in form, not flaws in design. Those show up when you play a story through with the cards of everyone involved.</p>
    </section>
  );
}

// ---- the builder ---------------------------------------------------------------

const slug = (c: Card) => (c.name || 'agent').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'agent';

export default function ArccBuilder() {
  const [card, setCard] = useState<Card>(example);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [status, setStatus] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const timer = useRef(0);

  const flash = useCallback((msg: string) => {
    setStatus(msg);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(''), 3500);
  }, []);

  const fromHash = useCallback((): Card | null => {
    const h = location.hash.match(/^#c=(.+)$/);
    if (!h) return null;
    const c = decode(h[1]);
    history.replaceState(null, '', location.pathname);
    flash(c ? 'Card loaded from the link.' : 'The link does not contain a readable card.');
    return c;
  }, [flash]);

  // load once in the browser: share link first, then the saved card, else the example
  useEffect(() => {
    let c = fromHash();
    if (!c) {
      try { const s = localStorage.getItem(KEY); if (s) c = sanitize(JSON.parse(s)); } catch {}
    }
    const loaded = c ?? example();
    setCard(loaded);
    setMoreOpen(BACK_FIELDS.slice(PRIMARY_BACK).some(([k]) => loaded.back[k]));
    setReady(true);
    const onHash = () => { const h = fromHash(); if (h) setCard(h); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [fromHash]);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(card)); } catch {}
  }, [card, ready]);

  const edit: Edit = (fn) => setCard((c) => { const n = structuredClone(c); fn(n); return n; });

  const copy = async (text: string, what: string) => {
    try { await navigator.clipboard.writeText(text); flash(`${what} copied.`); }
    catch { flash('Copy failed. Your browser blocked the clipboard.'); }
  };
  const download = (text: string, name: string, type: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  return (
    <div className="builder">
      <form className="editor no-print" aria-label="Card editor" onSubmit={(e) => e.preventDefault()}>
        <Group title="Name, owner, purpose">
          <div className="two-f">
            <TextField label="Agent name" value={card.name} placeholder="Reservation agent" onChange={(v) => edit((c) => { c.name = v; })} />
            <TextField label="Owner" value={card.owner} placeholder="who answers for it" onChange={(v) => edit((c) => { c.owner = v; })} />
          </div>
          <TextField label="Purpose" area value={card.purpose} placeholder="One sentence: the outcome it owns." onChange={(v) => edit((c) => { c.purpose = v; })} />
        </Group>

        <ListBlock title="Responsible for" name="responsibility" edit={edit} list={card.resp} pick={(c) => c.resp}
          hint={'Verb plus object, one line each. Put limits into the wording ("up to 8 guests"). Autonomy is set per line.'}
          fresh={() => ({ text: '', level: 'SUGGEST' as Level })}
          row={(r, i) => (
            <div className="pair-f">
              <TextField hideLabel label={`Responsibility ${i + 1}`} value={r.text} placeholder="verb + object" onChange={(v) => edit((c) => { c.resp[i].text = v; })} />
              <Choice label={`Autonomy for responsibility ${i + 1}`} value={r.level} options={LEVELS} help={LEVEL_HELP} onChange={(v) => edit((c) => { c.resp[i].level = v; })} />
            </div>
          )} />

        <ListBlock title="Uses" name="use" edit={edit} list={card.uses} pick={(c) => c.uses}
          hint="Systems, tools and data, each read or write. Not people or agents."
          fresh={() => ({ text: '', mode: 'read' as Mode })}
          row={(u, i) => (
            <div className="pair-f">
              <TextField hideLabel label={`Use ${i + 1}`} value={u.text} placeholder="system or data" onChange={(v) => edit((c) => { c.uses[i].text = v; })} />
              <Choice label={`Access for use ${i + 1}`} value={u.mode} options={MODES} onChange={(v) => edit((c) => { c.uses[i].mode = v; })} />
            </div>
          )} />

        <ListBlock title="Works with" name="partner" edit={edit} list={card.works} pick={(c) => c.works}
          hint="Who gives it work or takes work from it, and what is exchanged. Not databases or APIs."
          fresh={() => ({ kind: 'HUMAN' as Kind, name: '', what: '' })}
          row={(w, i) => (
            <div className="tri-f">
              <Choice label={`Kind for partner ${i + 1}`} value={w.kind} options={KINDS} onChange={(v) => edit((c) => { c.works[i].kind = v; })} />
              <TextField hideLabel label={`Partner ${i + 1}`} value={w.name} placeholder="name or role" onChange={(v) => edit((c) => { c.works[i].name = v; })} />
              <TextField hideLabel label={`Exchanged with partner ${i + 1}`} value={w.what} placeholder="what is exchanged" onChange={(v) => edit((c) => { c.works[i].what = v; })} />
            </div>
          )} />

        <Group title="Back of the card" hint="Fill in only what matters now. Empty fields stay off the card.">
          {BACK_FIELDS.slice(0, PRIMARY_BACK).map(([k, label, ph]) => (
            <TextField key={k} label={label} area rows={k === 'enforcement' ? 3 : 2} value={card.back[k] ?? ''} placeholder={ph} onChange={(v) => edit((c) => { c.back[k] = v; })} />
          ))}
          <details className="more-f" open={moreOpen} onToggle={(e) => setMoreOpen((e.target as HTMLDetailsElement).open)}>
            <summary>More fields ({BACK_FIELDS.length - PRIMARY_BACK})</summary>
            {BACK_FIELDS.slice(PRIMARY_BACK).map(([k, label, ph]) => (
              <TextField key={k} label={label} area value={card.back[k] ?? ''} placeholder={ph} onChange={(v) => edit((c) => { c.back[k] = v; })} />
            ))}
          </details>
        </Group>
      </form>

      <div className="preview" id="card-preview">
        <div className="preview-sticky">
          <div className={cn('pair flip', flipped && 'is-flipped')} id="flip" aria-live="off">
            <Preview card={card} />
            <button type="button" className="swoosh no-print" aria-pressed={flipped} aria-controls="flip" onClick={() => setFlipped((f) => !f)}>
              <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M12.95 43 A22 22 0 1 1 51.05 43" /><path d="M58.2 41.2 L50 45 L49.2 36" /></svg>
              <span className="hint">{flipped ? 'turn back' : 'turn over'}</span>
            </button>
          </div>

          <div className="actions-row no-print" role="group" aria-label="Export">
            <Button type="button" onClick={() => window.print()}>Print</Button>
            <Button type="button" variant="outline" onClick={() => copy(toText(card), 'Plain-text card')}>Copy as text card</Button>
            <Button type="button" variant="outline" onClick={() => copy(toMarkdown(card), 'Markdown')}>Copy Markdown</Button>
            <Button type="button" variant="outline" onClick={() => download(toMarkdown(card), `arcc-${slug(card)}.md`, 'text/markdown')}>Download .md</Button>
            <Button type="button" variant="outline" onClick={() => copy(`${location.origin}${location.pathname}#c=${encode(card)}`, 'Share link')}>Copy share link</Button>
          </div>
          <p className="status no-print" role="status" aria-live="polite">{status}</p>

          <Checks card={card} />

          <div className="start-over no-print">
            <Button type="button" variant="ghost" onClick={() => { setCard(example()); flash('Example loaded: the Menu agent from the article.'); }}>Load the example</Button>
            <Button type="button" variant="ghost" onClick={() => {
              if (!confirm('Start a new, empty card? The current card is replaced.')) return;
              setCard(blank()); flash('Empty card. Start with the name.');
              setTimeout(() => (document.querySelector('.editor input') as HTMLInputElement | null)?.focus());
            }}>Start a new card</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
