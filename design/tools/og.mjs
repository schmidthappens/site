// Renders Open Graph images (1200 x 630) into public/og/ with headless Chrome.
// Usage: node design/tools/og.mjs   (needs Google Chrome installed; macOS path below)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = (p) => `file://${root}/node_modules/@fontsource-variable/${p}`;
// Dark-ground mark colours (see global.css --m1..--m3).
const mark = readFileSync(`${root}/design/b3-02-chromatic-flow.traced.svg`, 'utf8')
  .replace(/class="m1" fill="[^"]+"/, 'fill="#C2CDB2"')
  .replace(/class="m2" fill="[^"]+"/, 'fill="#5E9F62"')
  .replace(/class="m3" fill="[^"]+"/, 'fill="#2E7A4C"');

const cards = {
  default: { kicker: 'Engineering leader and architect · Berlin', title: 'Martin Schmidt', sub: 'Platforms, identity and access, and the teams behind them. Lately: agentic architecture.' },
  workshop: { kicker: 'Writing · Software factory', title: 'Build a workshop first', sub: 'Before you build a software factory: sharpen the tools before you add a station.' },
  arcc: { kicker: 'Writing · Agentic architecture', title: 'A thinking tool for designing agents', sub: 'ARCC: CRC cards, grown up for agents.' },
};

const page = ({ kicker, title, sub }) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:N;src:url(${font('newsreader/files/newsreader-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:NI;src:url(${font('newsreader/files/newsreader-latin-wght-italic.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:I;src:url(${font('inter/files/inter-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{background:#0D2418;color:#F4F1E7;font-family:I;position:relative}
.big{position:absolute;right:-120px;bottom:-150px;width:620px;opacity:.13}
.wrap{position:absolute;inset:64px 72px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-family:N;font-weight:700;font-size:34px;letter-spacing:-.01em}
.brand svg{width:56px;height:auto}.brand i{color:#A8B59A;font-style:normal}
.k{margin-top:auto;font-size:26px;color:#A9B699}
h1{font-family:N;font-weight:600;font-size:${'${size}'}px;line-height:1;letter-spacing:-.025em;margin:18px 0 0;max-width:15ch}
p{font-family:NI;font-weight:300;font-size:36px;color:#E0A84A;margin:22px 0 0;max-width:32ch;line-height:1.2}
.rule{width:72px;height:5px;background:#E0A84A;margin-top:30px}
</style></head><body>
<div class="big">${mark}</div>
<div class="wrap"><div class="brand">${mark}<span>schmidthappens<i>.</i></span></div>
<div class="k">${kicker}</div><h1>${title}</h1><p>${sub}</p></div></body></html>`;

mkdirSync(`${root}/public/og`, { recursive: true });
const tmp = `${tmpdir()}/og-${process.pid}`;
mkdirSync(tmp, { recursive: true });
for (const [name, c] of Object.entries(cards)) {
  const size = c.title.length > 24 ? 84 : 112;
  const html = `${tmp}/${name}.html`;
  writeFileSync(html, page(c).replace('${size}', String(size)));
  execFileSync(chrome, ['--headless=new', `--user-data-dir=${tmp}/profile`, '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${root}/public/og/${name}.png`, `file://${html}`], { stdio: 'ignore' });
  console.log(`public/og/${name}.png`);
}
rmSync(tmp, { recursive: true, force: true });
