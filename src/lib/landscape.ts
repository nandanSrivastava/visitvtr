/**
 * Deterministic generator for the hero landscape. The same seed gives the same
 * paths on the server and in the browser, so there is no hydration mismatch.
 */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Smooth ridge built from a few sine waves, closed down to the bottom edge. */
export function ridge(opts: { seed: number; base: number; amp: number; waves: number; width?: number; height?: number; step?: number }): string {
  const { seed, base, amp, waves, width = 1440, height = 900, step = 24 } = opts;
  const rand = rng(seed);
  const phases = Array.from({ length: 3 }, () => rand() * Math.PI * 2);
  const pts: string[] = [];
  for (let x = 0; x <= width; x += step) {
    const t = (x / width) * Math.PI * 2 * waves;
    const y =
      base -
      amp * (0.6 * Math.sin(t + phases[0]!) + 0.3 * Math.sin(t * 2.3 + phases[1]!) + 0.1 * Math.sin(t * 5.1 + phases[2]!));
    pts.push(`${x},${r1(y)}`);
  }
  return `M0,${height} L${pts.join(" L")} L${width},${height} Z`;
}

/** A tree line: a row of rounded crowns of varied width and height (sal forest). */
export function canopy(opts: { seed: number; base: number; minH: number; maxH: number; minW: number; maxW: number; width?: number; height?: number }): string {
  const { seed, base, minH, maxH, minW, maxW, width = 1440, height = 900 } = opts;
  const rand = rng(seed);
  let x = -20;
  let d = `M${x},${height} L${x},${base}`;
  while (x < width + 20) {
    const w = minW + rand() * (maxW - minW);
    const h = minH + rand() * (maxH - minH);
    const y0 = base + (rand() - 0.5) * 10;
    // Two quadratic curves make one soft, slightly lopsided crown.
    const peak = x + w * (0.35 + rand() * 0.3);
    d += ` Q${r1(x + w * 0.05)},${r1(y0 - h)} ${r1(peak)},${r1(y0 - h)} Q${r1(x + w * 0.95)},${r1(y0 - h)} ${r1(x + w)},${r1(y0)}`;
    x += w;
  }
  return `${d} L${r1(x)},${height} Z`;
}

/** Foreground grass blades and kans-grass plumes rising from the bank. */
export function grass(opts: { seed: number; count: number; baseY: number; minH: number; maxH: number; xFrom?: number; xTo?: number }) {
  const { seed, count, baseY, minH, maxH, xFrom = 0, xTo = 1440 } = opts;
  const rand = rng(seed);
  const blades: { d: string; plume: string | null; tone: number }[] = [];
  for (let i = 0; i < count; i++) {
    const x = xFrom + rand() * (xTo - xFrom);
    const h = minH + rand() * (maxH - minH);
    const lean = (rand() - 0.4) * h * 0.35;
    const tipX = x + lean;
    const tipY = baseY - h;
    const d = `M${r1(x)},${baseY + 10} Q${r1(x + lean * 0.2)},${r1(baseY - h * 0.55)} ${r1(tipX)},${r1(tipY)}`;
    const hasPlume = rand() > 0.55;
    const plume = hasPlume
      ? `M${r1(tipX)},${r1(tipY)} q${r1(lean * 0.25 + 6)},${r1(-h * 0.12)} ${r1(lean * 0.12 + 14)},${r1(-h * 0.2)}`
      : null;
    blades.push({ d, plume, tone: rand() });
  }
  return blades;
}

/** Short horizontal glints on the river, clustered under the sun. */
export function glints(opts: { seed: number; count: number; cx: number; spread: number; yFrom: number; yTo: number }) {
  const { seed, count, cx, spread, yFrom, yTo } = opts;
  const rand = rng(seed);
  return Array.from({ length: count }, () => {
    const y = yFrom + rand() * (yTo - yFrom);
    const depth = (y - yFrom) / (yTo - yFrom);
    const w = 18 + rand() * 70 * (1 - depth * 0.5);
    const x = cx + (rand() - 0.5) * spread * (0.4 + depth);
    return { x1: r1(x - w / 2), x2: r1(x + w / 2), y: r1(y), o: r1(0.25 + rand() * 0.55) };
  });
}
