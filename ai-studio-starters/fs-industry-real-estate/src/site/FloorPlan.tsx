// A floor plan drawn as if by hand: every wall is a slightly uneven pencil line,
// drawn twice. Rooms, doors and windows come from the listing data (listings.ts).
export type Room = { x: number; y: number; w: number; h: number; label: string; dim?: string; stairs?: boolean };
export type Door = { x: number; y: number; r: number; side: "left" | "right" };
export type Win = { x: number; y: number; len: number; dir: "h" | "v" };
export type Plan = { w: number; h: number; rooms: Room[]; doors?: Door[]; windows?: Win[]; garden?: { label: string } };

const PAD = 26;
const GARDEN = 78;

// Small deterministic noise so the drawing is the same on every render.
function noise(seed: number) {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s) - 0.5;
}

function pencil(x1: number, y1: number, x2: number, y2: number, pass: number) {
  const k = x1 * 3.1 + y1 * 7.7 + x2 * 1.3 + y2 * 5.9 + pass * 101;
  const j = (n: number, amt: number) => noise(k + n) * amt;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bow = j(1, 2.4);
  const mx = (x1 + x2) / 2 + nx * bow;
  const my = (y1 + y2) / 2 + ny * bow;
  const ox = (dx / len) * 1.6;
  const oy = (dy / len) * 1.6;
  const a = `${(x1 - ox + j(2, 1.2)).toFixed(1)} ${(y1 - oy + j(3, 1.2)).toFixed(1)}`;
  const b = `${(x2 + ox + j(4, 1.2)).toFixed(1)} ${(y2 + oy + j(5, 1.2)).toFixed(1)}`;
  return `M${a} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b}`;
}

function rectLines(r: Room) {
  return [
    [r.x, r.y, r.x + r.w, r.y],
    [r.x + r.w, r.y, r.x + r.w, r.y + r.h],
    [r.x + r.w, r.y + r.h, r.x, r.y + r.h],
    [r.x, r.y + r.h, r.x, r.y],
  ] as const;
}

export default function FloorPlan({ plan, title, className }: { plan: Plan; title: string; className?: string }) {
  const extra = plan.garden ? GARDEN : 0;
  const vbW = plan.w + extra + PAD * 2;
  const vbH = plan.h + PAD * 2 + 26;
  const walls = plan.rooms.flatMap(rectLines);

  return (
    <svg
      className={`lv-plan ${className ?? ""}`}
      viewBox={`0 0 ${vbW} ${vbH}`}
      role="img"
      aria-label={`Floor plan sketch: ${title}. Rooms: ${plan.rooms.map((r) => r.label).join(", ")}.`}
    >
      <g transform={`translate(${PAD} ${PAD})`}>
        {plan.garden && (
          <g className="fp-garden">
            <rect x={plan.w} y={0} width={GARDEN - 8} height={plan.h} fill="none" strokeDasharray="3 5" />
            {[0.2, 0.42, 0.66, 0.84].map((t, i) => (
              <circle key={i} cx={plan.w + 18 + (i % 2) * 30} cy={plan.h * t} r={7 + (i % 3) * 2} fill="none" />
            ))}
            <text className="fp-label" x={plan.w + (GARDEN - 8) / 2} y={plan.h / 2 + 4} textAnchor="middle">
              {plan.garden.label}
            </text>
          </g>
        )}

        {plan.rooms
          .filter((r) => r.stairs)
          .map((r, i) => {
            const treads = [];
            for (let y = r.y + 24; y < r.y + r.h * 0.62; y += 9) treads.push(y);
            return (
              <g key={`s${i}`} className="fp-stairs">
                {treads.map((y) => (
                  <path key={y} d={pencil(r.x + 6, y, r.x + r.w - 6, y, 3)} />
                ))}
                <path d={`M${r.x + r.w / 2} ${r.y + r.h * 0.62} L${r.x + r.w / 2} ${r.y + 18} M${r.x + r.w / 2 - 4} ${r.y + 25} L${r.x + r.w / 2} ${r.y + 18} L${r.x + r.w / 2 + 4} ${r.y + 25}`} />
              </g>
            );
          })}

        <g className="fp-wall">
          {walls.map(([a, b, c, d], i) => (
            <path key={`w${i}`} d={pencil(a, b, c, d, 0)} />
          ))}
        </g>
        <g className="fp-wall fp-wall--ghost">
          {walls.map(([a, b, c, d], i) => (
            <path key={`g${i}`} d={pencil(a, b, c, d, 1)} />
          ))}
        </g>

        {(plan.windows ?? []).map((w, i) =>
          w.dir === "h" ? (
            <g key={`win${i}`} className="fp-window">
              <rect x={w.x} y={w.y - 3} width={w.len} height={6} />
              <line x1={w.x} y1={w.y} x2={w.x + w.len} y2={w.y} />
            </g>
          ) : (
            <g key={`win${i}`} className="fp-window">
              <rect x={w.x - 3} y={w.y} width={6} height={w.len} />
              <line x1={w.x} y1={w.y} x2={w.x} y2={w.y + w.len} />
            </g>
          ),
        )}

        {(plan.doors ?? []).map((d, i) => {
          const s = d.side === "right" ? 1 : -1;
          return (
            <g key={`d${i}`} className="fp-door">
              <rect className="fp-gap" x={d.x - 3} y={d.y} width={6} height={d.r} />
              <path d={`M${d.x} ${d.y} L${d.x + s * d.r} ${d.y}`} />
              <path className="fp-swing" d={`M${d.x + s * d.r} ${d.y} A${d.r} ${d.r} 0 0 ${s === 1 ? 1 : 0} ${d.x} ${d.y + d.r}`} />
            </g>
          );
        })}

        {plan.rooms.map((r, i) => {
          const cx = r.x + r.w / 2;
          const cy = r.stairs ? r.y + r.h * 0.8 : r.y + r.h / 2;
          return (
            <g key={`l${i}`}>
              <text className="fp-label" x={cx} y={r.dim ? cy - 2 : cy + 4} textAnchor="middle">
                {r.label}
              </text>
              {r.dim && (
                <text className="fp-dim" x={cx} y={cy + 13} textAnchor="middle">
                  {r.dim}
                </text>
              )}
            </g>
          );
        })}

        <g className="fp-key" transform={`translate(0 ${plan.h + 22})`}>
          <path d={pencil(0, 0, 60, 0, 4)} />
          <path d="M0 -4 L0 4 M60 -4 L60 4 M30 -3 L30 3" />
          <text className="fp-dim" x={70} y={4}>
            approx. 10 ft · not to scale
          </text>
          <g transform={`translate(${plan.w + extra - 14} -2)`}>
            <path d="M0 8 L0 -10 M-5 -3 L0 -10 L5 -3" />
            <text className="fp-dim" x={10} y={4}>
              N
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
