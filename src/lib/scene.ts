// Deterministic hero landscape for the light variant: misty hills, field furrows,
// and one tree whose branches are circuit traces. Pure functions, output is SVG path data.
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const f = (n: number) => n.toFixed(1);

type Pt = [number, number];

/** Smooth open curve through points (Catmull-Rom as cubic Béziers). */
export function smooth(pts: Pt[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A hill: smooth ridge, closed down to the bottom edge. */
export const hill = (pts: Pt[], w: number, h: number) => `${smooth(pts)}L${w} ${h}L0 ${h}Z`;

/** Field furrows: copies of a ridge pushed down with growing spacing, as on a slope seen from above. */
export function furrows(pts: Pt[], count: number): string {
  let d = '';
  let off = 10;
  for (let k = 0; k < count; k++) {
    off += 6 + k * 1.9;
    d += smooth(pts.map(([x, y], i) => [x, y + off + Math.sin(i * 1.3 + k * 0.4) * k * 0.9] as Pt));
  }
  return d;
}

export type Leaf = { x: number; y: number; r: number; tone: number };
export type CircuitCanopy = { back: Leaf[]; front: Leaf[]; traces: string; pads: Pt[]; trunk: string; body: { x: number; y: number; rx: number; ry: number }[] };

/** A broadleaf tree: clumped leaf dots around right-angled circuit branches that end in pads. */
export function circuitTree(seed: number, cx: number, base: number, height: number, spread: number): CircuitCanopy {
  const r = rng(seed);
  const top = base - height;
  const crownY = top + height * 0.42;
  // trunk splits into traces at the crown
  const fork = base - height * 0.38;
  const trunk = `M${f(cx - 16)} ${base}C${f(cx - 6)} ${f(base - 40)} ${f(cx - 5)} ${f(fork + 30)} ${f(cx - 3)} ${f(fork)}L${f(cx + 3)} ${f(fork)}C${f(cx + 5)} ${f(fork + 30)} ${f(cx + 6)} ${f(base - 40)} ${f(cx + 17)} ${base}Z`;
  const ends: Pt[] = [];
  let traces = '';
  const arms = 9;
  for (let i = 0; i < arms; i++) {
    const t = (i + 0.5) / arms; // left to right
    const dir = t < 0.5 ? -1 : 1;
    const ex = cx + (t - 0.5) * 2 * spread * (0.75 + r() * 0.25);
    const ey = crownY - (1 - Math.abs(t - 0.5) * 2) * height * 0.32 - r() * 40 + 30;
    const sy = fork - r() * 40 - i * 4;
    // up, 45° bend toward the end, then straight
    const dx = ex - cx;
    const bend = Math.min(Math.abs(dx), Math.max(0, sy - ey) * 0.7);
    const by = sy - 30 - r() * 30;
    traces += `M${f(cx)} ${f(sy)}V${f(by)}L${f(cx + dir * bend)} ${f(by - bend)}L${f(ex)} ${f(Math.min(by - bend, ey))}`;
    ends.push([ex, Math.min(by - bend, ey)]);
  }
  const back: Leaf[] = [];
  const front: Leaf[] = [];
  const clumps: [number, number, number, number][] = [];
  for (let i = 0; i < 14; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.7;
    clumps.push([cx + Math.cos(a) * spread * d, crownY + Math.sin(a) * height * 0.3 * d, spread * (0.3 + r() * 0.16), height * (0.17 + r() * 0.08)]);
  }
  for (const [x0, y0, rx, ry] of clumps) {
    for (let k = 0; k < 80; k++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r());
      const x = x0 + Math.cos(a) * rx * d;
      const y = y0 + Math.sin(a) * ry * d;
      // light from the upper left
      const light = Math.max(0, Math.min(1, 0.55 - (x - cx) / (spread * 3) - (y - crownY) / (height * 0.9) + (r() - 0.5) * 0.5));
      const leaf = { x: +f(x), y: +f(y), r: +(5 + r() * 8).toFixed(1), tone: Math.round(light * 4) };
      (k % 3 === 0 ? front : back).push(leaf);
    }
  }
  const body = clumps.map(([x, y, rx, ry]) => ({ x: +f(x), y: +f(y), rx: +f(rx * 0.8), ry: +f(ry * 0.8) }));
  return { back, front, traces, pads: ends, trunk, body };
}
