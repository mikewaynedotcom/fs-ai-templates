import { QUADRANTS, quadrantFor, type QuadrantKey, type Scores } from "./assessment";

// The signature 2x2: Direction (left to right) against Footing (bottom to top).
// Used large on the site and small in the dashboard drawer.
const X0 = 40;
const Y0 = 14;
const SIZE = 300;

const CELLS: { key: QuadrantKey; x: number; y: number; anchor: "start" | "end"; ty: number }[] = [
  { key: "drifting", x: X0 + 10, y: Y0, anchor: "start", ty: Y0 + 22 },
  { key: "compounding", x: X0 + SIZE - 10, y: Y0, anchor: "end", ty: Y0 + 22 },
  { key: "stretched", x: X0 + 10, y: Y0 + SIZE / 2, anchor: "start", ty: Y0 + SIZE - 12 },
  { key: "outrunning", x: X0 + SIZE - 10, y: Y0 + SIZE / 2, anchor: "end", ty: Y0 + SIZE - 12 },
];

const clamp = (n: number) => Math.min(95, Math.max(5, n));

export function Matrix({
  scores,
  labels = true,
  title = "Where the business stands",
  className = "",
}: {
  scores?: Scores | null;
  labels?: boolean;
  title?: string;
  className?: string;
}) {
  const active = scores ? quadrantFor(scores) : null;
  const px = scores ? X0 + (clamp(scores.direction) / 100) * SIZE : 0;
  const py = scores ? Y0 + SIZE - (clamp(scores.footing) / 100) * SIZE : 0;
  const half = SIZE / 2;
  const cellOrigin: Record<QuadrantKey, [number, number]> = {
    drifting: [X0, Y0],
    compounding: [X0 + half, Y0],
    stretched: [X0, Y0 + half],
    outrunning: [X0 + half, Y0 + half],
  };
  const desc = scores
    ? `Plotted point: direction ${scores.direction} out of 100, footing ${scores.footing} out of 100, in the quadrant "${QUADRANTS[active!].label}".`
    : "Four quadrants: Steady but drifting (top left), Ready to compound (top right), Stretched thin (bottom left), Outrunning the base (bottom right).";

  return (
    <svg
      className={`nx-matrix ${labels ? "" : "nx-matrix--sm"} ${className}`}
      viewBox="0 0 356 356"
      role="img"
      aria-label={`${title}. ${desc}`}
    >
      {active && (
        <rect
          className="nx-m-wash"
          x={cellOrigin[active][0]}
          y={cellOrigin[active][1]}
          width={half}
          height={half}
        />
      )}
      <rect className="nx-m-frame" x={X0} y={Y0} width={SIZE} height={SIZE} />
      {/* slightly uneven cross, drawn rather than ruled */}
      <path className="nx-m-cross" d={`M${X0 + half} ${Y0 + 2} C ${X0 + half + 1.4} ${Y0 + 90}, ${X0 + half - 1.2} ${Y0 + 210}, ${X0 + half + 0.6} ${Y0 + SIZE - 2}`} />
      <path className="nx-m-cross" d={`M${X0 + 2} ${Y0 + half} C ${X0 + 100} ${Y0 + half - 1.3}, ${X0 + 200} ${Y0 + half + 1.4}, ${X0 + SIZE - 2} ${Y0 + half - 0.4}`} />

      {labels &&
        CELLS.map((c) => (
          <text
            key={c.key}
            className={`nx-m-q ${active === c.key ? "is-on" : ""}`}
            x={c.x}
            y={c.ty}
            textAnchor={c.anchor}
          >
            {QUADRANTS[c.key].label}
          </text>
        ))}

      {/* axes */}
      <text className="nx-m-axis" x={X0} y={Y0 + SIZE + 22}>
        Unclear
      </text>
      <text className="nx-m-axis nx-m-axis--name" x={X0 + half} y={Y0 + SIZE + 22} textAnchor="middle">
        Direction →
      </text>
      <text className="nx-m-axis" x={X0 + SIZE} y={Y0 + SIZE + 22} textAnchor="end">
        Clear
      </text>
      <g transform={`translate(${X0 - 14} ${Y0 + SIZE}) rotate(-90)`}>
        <text className="nx-m-axis" x={0} y={0}>
          Shaky
        </text>
        <text className="nx-m-axis nx-m-axis--name" x={half} y={0} textAnchor="middle">
          Footing →
        </text>
        <text className="nx-m-axis" x={SIZE} y={0} textAnchor="end">
          Solid
        </text>
      </g>

      {scores && (
        <g className="nx-m-point">
          <line className="nx-m-guide" x1={px} y1={py} x2={px} y2={Y0 + SIZE} />
          <line className="nx-m-guide" x1={X0} y1={py} x2={px} y2={py} />
          {labels && (
            <path
              className="nx-m-ring"
              d={`M${px - 15} ${py - 3} C ${px - 14} ${py - 17}, ${px + 13} ${py - 19}, ${px + 16} ${py - 3} S ${px + 4} ${py + 17}, ${px - 9} ${py + 13} S ${px - 17} ${py + 1}, ${px - 11} ${py - 9}`}
            />
          )}
          <circle className="nx-m-dot" cx={px} cy={py} r={labels ? 6 : 7} />
        </g>
      )}
    </svg>
  );
}
