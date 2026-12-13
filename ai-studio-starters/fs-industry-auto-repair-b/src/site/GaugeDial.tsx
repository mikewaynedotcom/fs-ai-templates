import { useEffect, useState } from "react";
import { SCHEDULE } from "@/brand";
import { shopStatus } from "./hours";

// The hero sign: a vintage enamel gauge whose face is the 24-hour day.
// The oil-blue band is today's open hours, the thin orange band is after hours,
// and the needle points at the visitor's local time. Drawn, no image file.

const CX = 160;
const CY = 164;
const SWEEP = 270; // degrees, from midnight on the left to midnight on the right
const START = -135;

const angleOf = (h: number) => START + (h / 24) * SWEEP;
function pt(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)] as const;
}
function arc(r: number, h0: number, h1: number) {
  const a0 = angleOf(h0);
  const a1 = angleOf(h1);
  const [x0, y0] = pt(r, a0);
  const [x1, y1] = pt(r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

const MAJOR: Record<number, string> = {
  0: "12",
  3: "3",
  6: "6",
  9: "9",
  12: "NOON",
  15: "3",
  18: "6",
  21: "9",
  24: "12",
};

export default function GaugeDial() {
  const [now, setNow] = useState<Date | null>(null);

  // Time is read in the browser so the needle follows the visitor's clock.
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const today = now ? SCHEDULE[now.getDay()] : null;
  const hour = now ? now.getHours() + now.getMinutes() / 60 : 0;
  const status = now ? shopStatus(now) : null;
  const needle = angleOf(hour);

  return (
    <figure className="rs-gauge">
      <svg viewBox="0 0 320 320" className="rs-gauge-svg" aria-hidden="true">
        {/* enamel bezel */}
        <circle cx={CX} cy={CY} r="150" className="rs-g-bezel" />
        <circle cx={CX} cy={CY} r="143" className="rs-g-bezel-line" />
        <path d={arc(146, 19.5, 23.5)} className="rs-g-sheen" />
        {/* porcelain face */}
        <circle cx={CX} cy={CY} r="128" className="rs-g-face" />
        <circle cx={CX} cy={CY} r="122" className="rs-g-face-line" />

        {/* bands: the whole day, after hours, today's open hours */}
        <path d={arc(100, 0, 24)} className="rs-g-track" />
        <path d={arc(100, 0, 24)} className="rs-g-after" />
        {today && <path d={arc(100, today[0], today[1])} className="rs-g-open" />}

        {/* hour ticks */}
        {Array.from({ length: 49 }, (_, i) => i / 2).map((h) => {
          const major = h % 3 === 0;
          const whole = h % 1 === 0;
          const [x0, y0] = pt(major ? 108 : whole ? 111 : 113.5, angleOf(h));
          const [x1, y1] = pt(118, angleOf(h));
          return (
            <line
              key={h}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              className={
                major
                  ? "rs-g-tick rs-g-tick-major"
                  : whole
                    ? "rs-g-tick"
                    : "rs-g-tick rs-g-tick-half"
              }
            />
          );
        })}
        {Object.entries(MAJOR).map(([h, label]) => {
          const [x, y] = pt(80, angleOf(Number(h)));
          return (
            <text
              key={h}
              x={x}
              y={y}
              className={label === "NOON" ? "rs-g-num rs-g-num-noon" : "rs-g-num"}
            >
              {label}
            </text>
          );
        })}

        {/* status word */}
        <text x={CX} y={CY + 94} className="rs-g-word">
          {status ? status.word : "Hours"}
        </text>
        <text x={CX} y={CY + 112} className="rs-g-small">
          Hours today
        </text>

        {/* needle */}
        <g className="rs-g-needle" style={{ transform: `rotate(${now ? needle : START}deg)` }}>
          <path d={`M${CX - 5} ${CY + 18} L${CX} ${CY - 98} L${CX + 5} ${CY + 18} Z`} />
        </g>
        <circle cx={CX} cy={CY} r="11" className="rs-g-cap" />
        <circle cx={CX} cy={CY} r="3.5" className="rs-g-cap-dot" />
      </svg>
      <figcaption className="rs-gauge-cap" aria-live="polite">
        <span className={`rs-gauge-lamp${status?.open ? " is-open" : ""}`} aria-hidden="true" />
        {status ? status.line : "Checking the hours…"}
      </figcaption>
    </figure>
  );
}
