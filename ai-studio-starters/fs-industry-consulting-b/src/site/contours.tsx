// Faint topographic contour lines, drawn from a seed so server and browser render the same paths.
type Pt = [number, number];

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

function closedPath(pts: Pt[]) {
  const n = pts.length;
  const at = (i: number) => pts[((i % n) + n) % n] as Pt;
  let d = `M${f(at(0))}`;
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1)} ${f(c2)} ${f(p2)}`;
  }
  return `${d}Z`;
}

/** Concentric, wobbly closed rings around (cx, cy). */
export function contourRings({
  cx,
  cy,
  count,
  start,
  step,
  seed,
  stretch = 1.3,
  wobble = 0.22,
  points = 16,
}: {
  cx: number;
  cy: number;
  count: number;
  start: number;
  step: number;
  seed: number;
  stretch?: number;
  wobble?: number;
  points?: number;
}): string[] {
  const r = rng(seed);
  const harmonics = [0, 1, 2].map(() => ({
    k: 2 + Math.floor(r() * 3),
    p: r() * Math.PI * 2,
    a: 0.4 + r() * 0.6,
  }));
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const R = start + i * step;
    const pts: Pt[] = [];
    for (let j = 0; j < points; j++) {
      const t = (j / points) * Math.PI * 2;
      let k = 1;
      for (const h of harmonics)
        k += (wobble * h.a * Math.sin(h.k * t + h.p + i * 0.22)) / harmonics.length;
      pts.push([cx + Math.cos(t) * R * k * stretch, cy + Math.sin(t) * R * k]);
    }
    out.push(closedPath(pts));
  }
  return out;
}

/** Decorative background layer. Place inside a position:relative parent. */
export function Contours({
  seed = 7,
  cx = 70,
  cy = 40,
  count = 14,
  light = false,
  className = "",
}: {
  seed?: number;
  cx?: number;
  cy?: number;
  count?: number;
  light?: boolean;
  className?: string;
}) {
  const rings = contourRings({ cx, cy, count, start: 6, step: 7.5, seed, stretch: 1.5 });
  return (
    <svg
      className={`mf-contours ${light ? "mf-contours--light" : ""} ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {rings.map((d, i) => (
        <path key={i} d={d} className={i % 5 === 4 ? "is-index" : ""} />
      ))}
    </svg>
  );
}
