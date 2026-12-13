import { useId } from "react";
import { QUADRANTS, quadrantFor, type QuadrantKey, type Scores } from "./assessment";
import { contourRings } from "./contours";

// The signature field map. Direction runs west to east (unclear to clear).
// Footing runs south to north (shaky to solid). The dashed meridian and parallel
// split the sheet into four regions. A visitor's answers become one marked position.
const X0 = 46;
const Y0 = 14;
const W = 312;
const H = 252;

const RINGS = contourRings({
  cx: X0 + W * 0.78,
  cy: Y0 + H * 0.22,
  count: 16,
  start: 10,
  step: 14,
  seed: 23,
  stretch: 1.35,
});
const RINGS_LOW = contourRings({
  cx: X0 + W * 0.12,
  cy: Y0 + H * 0.92,
  count: 6,
  start: 8,
  step: 13,
  seed: 41,
  stretch: 1.6,
});

const REGIONS: { key: QuadrantKey; x: number; y: number; anchor: "start" | "end" }[] = [
  { key: "drifting", x: X0 + 10, y: Y0 + 20, anchor: "start" },
  { key: "compounding", x: X0 + W - 10, y: Y0 + 20, anchor: "end" },
  { key: "stretched", x: X0 + 10, y: Y0 + H - 12, anchor: "start" },
  { key: "outrunning", x: X0 + W - 10, y: Y0 + H - 12, anchor: "end" },
];

const clamp = (n: number) => Math.min(96, Math.max(4, n));

export function FieldMap({
  scores,
  labels = true,
  title = "Field map",
  className = "",
}: {
  scores?: Scores | null;
  labels?: boolean;
  title?: string;
  className?: string;
}) {
  const clip = `mf-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const active = scores ? quadrantFor(scores) : null;
  const px = scores ? X0 + (clamp(scores.direction) / 100) * W : 0;
  const py = scores ? Y0 + H - (clamp(scores.footing) / 100) * H : 0;
  const hw = W / 2;
  const hh = H / 2;
  const origin: Record<QuadrantKey, [number, number]> = {
    drifting: [X0, Y0],
    compounding: [X0 + hw, Y0],
    stretched: [X0, Y0 + hh],
    outrunning: [X0 + hw, Y0 + hh],
  };
  const right = px > X0 + W * 0.62;
  const desc = scores
    ? `Marked position: direction ${scores.direction} of 100, footing ${scores.footing} of 100, in the region "${QUADRANTS[active!].label}".`
    : "Four regions: Steady, but drifting (north west), Ready to compound (north east), Stretched thin (south west), Outrunning the base (south east).";

  return (
    <svg
      className={`mf-map ${labels ? "" : "mf-map--sm"} ${className}`}
      viewBox="0 0 372 300"
      role="img"
      aria-label={`${title}. ${desc}`}
    >
      <defs>
        <clipPath id={clip}>
          <rect x={X0} y={Y0} width={W} height={H} />
        </clipPath>
      </defs>
      <rect className="mf-map-bg" x={X0} y={Y0} width={W} height={H} />
      {active && (
        <rect
          className="mf-map-wash"
          x={origin[active][0]}
          y={origin[active][1]}
          width={hw}
          height={hh}
        />
      )}
      <g clipPath={`url(#${clip})`}>
        {RINGS.map((d, i) => (
          <path key={`a${i}`} d={d} className={`mf-map-ring ${i % 5 === 4 ? "is-index" : ""}`} />
        ))}
        {RINGS_LOW.map((d, i) => (
          <path key={`b${i}`} d={d} className="mf-map-ring" />
        ))}
      </g>
      <line className="mf-map-line" x1={X0 + hw} y1={Y0} x2={X0 + hw} y2={Y0 + H} />
      <line className="mf-map-line" x1={X0} y1={Y0 + hh} x2={X0 + W} y2={Y0 + hh} />
      <rect className="mf-map-frame" x={X0} y={Y0} width={W} height={H} />

      {labels &&
        REGIONS.map((r) => (
          <text
            key={r.key}
            className={`mf-map-region ${active === r.key ? "is-on" : ""}`}
            x={r.x}
            y={r.y}
            textAnchor={r.anchor}
          >
            {QUADRANTS[r.key].label}
          </text>
        ))}

      {/* graticule ticks */}
      {[0, 50, 100].map((v) => (
        <text
          key={`x${v}`}
          className="mf-map-tick"
          x={X0 + (v / 100) * W}
          y={Y0 + H + 13}
          textAnchor={v === 0 ? "start" : v === 100 ? "end" : "middle"}
        >
          {v}
        </text>
      ))}
      {[50, 100].map((v) => (
        <text
          key={`y${v}`}
          className="mf-map-tick"
          x={X0 - 6}
          y={Y0 + H - (v / 100) * H + 3}
          textAnchor="end"
        >
          {v}
        </text>
      ))}
      <text className="mf-map-axis" x={X0 + hw} y={Y0 + H + 30} textAnchor="middle">
        Direction · unclear to clear
      </text>
      <g transform={`translate(${X0 - 24} ${Y0 + hh}) rotate(-90)`}>
        <text className="mf-map-axis" x={0} y={0} textAnchor="middle">
          Footing · shaky to solid
        </text>
      </g>

      {scores && (
        <g className="mf-map-point">
          <circle className="mf-map-pin mf-map-pinring" cx={px} cy={py} r={labels ? 11 : 13} />
          <path
            className="mf-map-pin"
            d={`M${px - 18} ${py}h9M${px + 9} ${py}h9M${px} ${py - 18}v9M${px} ${py + 9}v9`}
          />
          <circle className="mf-map-dot" cx={px} cy={py} r={labels ? 3 : 4.5} />
          {labels && (
            <text
              className="mf-map-read"
              x={right ? px - 22 : px + 22}
              y={py - 14}
              textAnchor={right ? "end" : "start"}
            >
              {`E ${scores.direction} · N ${scores.footing}`}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
