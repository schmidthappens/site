// Deterministic low-poly forest and "circuit trees" for the home page closing band.
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const W = 1200;

/** One layer of conifers (three stacked triangles each) plus its ground, as a single path. */
export function conifers(seed: number, count: number, ground: number, minH: number, maxH: number): string {
  const r = rng(seed);
  const parts: string[] = [`M0 ${ground} H${W} V240 H0 Z`];
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.1 + r() * 0.8) / count) * W;
    const h = minH + r() * (maxH - minH);
    const w = h * (0.4 + r() * 0.14);
    for (let k = 0; k < 3; k++) {
      const top = ground - h + k * h * 0.27;
      const bottom = top + h * (0.42 + k * 0.04);
      const half = (w * (0.3 + k * 0.17)) / 1;
      parts.push(`M${x.toFixed(1)} ${top.toFixed(1)}L${(x + half).toFixed(1)} ${bottom.toFixed(1)}H${(x - half).toFixed(1)}Z`);
    }
    parts.push(`M${(x - 2).toFixed(1)} ${(ground - h * 0.2).toFixed(1)}h4V${ground}h-4Z`);
  }
  return parts.join('');
}

export type CircuitTree = { trunk: string; nodes: { x: number; y: number }[] };

/** Trees drawn as circuit traces: a trunk with right-angled branches that end in pads. */
export function circuitTrees(seed: number, xs: number[], ground: number): CircuitTree[] {
  const r = rng(seed);
  return xs.map((x) => {
    const h = 90 + r() * 40;
    const nodes: { x: number; y: number }[] = [{ x, y: ground - h }];
    let d = `M${x} ${ground}V${ground - h}`;
    const levels = 3;
    for (let k = 0; k < levels; k++) {
      const y = ground - h * (0.32 + k * 0.2);
      const reach = (levels - k) * 11 + r() * 8;
      const rise = 10 + r() * 6;
      for (const side of [-1, 1]) {
        const ex = x + side * reach;
        d += `M${x} ${y.toFixed(1)}L${(x + side * rise).toFixed(1)} ${(y - rise).toFixed(1)}H${ex.toFixed(1)}`;
        nodes.push({ x: +ex.toFixed(1), y: +(y - rise).toFixed(1) });
      }
    }
    return { trunk: d, nodes };
  });
}
