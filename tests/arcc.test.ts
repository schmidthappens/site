// Run with: npm test (Node's built-in test runner, TypeScript via type stripping).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { example, blank, check, toText, toMarkdown, encode, decode, sanitize } from '../src/scripts/arcc.ts';

test('the article example passes all checks', () => {
  assert.deepEqual(check(example()), []);
});

test('a blank card reports the missing basics as gaps', () => {
  const gaps = check(blank()).filter((f) => f.kind === 'gap').map((f) => f.text);
  assert.equal(gaps.length, 4);
  assert.match(gaps.join(' '), /role name/);
  assert.match(gaps.join(' '), /owner/);
});

test('APPROVE without a HUMAN partner is a gap', () => {
  const c = example();
  c.works = c.works.filter((w) => w.kind !== 'HUMAN');
  assert.ok(check(c).some((f) => f.kind === 'gap' && /approver/.test(f.text)));
});

test('vague verbs are questioned', () => {
  const c = example();
  c.resp[0].text = 'manages the menu';
  assert.ok(check(c).some((f) => /"manages" is vague/.test(f.text)));
});

test('writes without enforcement are a gap', () => {
  const c = example();
  c.back.enforcement = '';
  assert.ok(check(c).some((f) => f.kind === 'gap' && /Enforcement/.test(f.text)));
});

test('plain-text card keeps the template width', () => {
  const lines = toText(example()).split('\n\nBACK')[0].split('\n');
  for (const l of lines) assert.equal(l.length, 66, l);
});

test('long words do not break the plain-text frame', () => {
  const c = example();
  c.uses[0].text = 'x'.repeat(90);
  c.name = 'An agent with a really very long name that will not fit';
  for (const l of toText(c).split('\n\nBACK')[0].split('\n')) assert.equal(l.length, 66, l);
});

test('markdown escapes table pipes', () => {
  const c = example();
  c.resp[0].text = 'a | b';
  assert.match(toMarkdown(c), /a \\\| b/);
});

test('share links round-trip unicode', () => {
  const c = example();
  c.name = 'Küchen-Agent ✓';
  assert.deepEqual(decode(encode(c)), sanitize(c));
});

test('untrusted input is normalised', () => {
  assert.equal(decode('not base64 json'), null);
  const c = sanitize({ name: 42, resp: [{ text: 'x', level: 'EVIL' }], back: { enforcement: 'ok', bogus: 'no' } });
  assert.equal(c.name, '');
  assert.equal(c.resp[0].level, 'SUGGEST');
  assert.deepEqual(Object.keys(c.back), ['enforcement']);
  assert.equal(c.uses.length, 1, 'empty lists get one blank row for the editor');
});
