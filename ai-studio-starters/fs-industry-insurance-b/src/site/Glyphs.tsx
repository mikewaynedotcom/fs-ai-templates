// Drawn weather glyphs and the barometer dial. All decorative (aria-hidden),
// stroked in currentColor with a coral accent class (.hp-accent) set in CSS.
import { useId, type CSSProperties } from "react";

import type { GlyphName } from "./coverage";

export type { GlyphName };

const CLOUD = "M14 34h21a8 8 0 0 0 0-16 11 11 0 0 0-21-2.5A8.5 8.5 0 0 0 14 34Z";

export function Glyph({
  name,
  size = 44,
  className,
}: {
  name: GlyphName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={`hp-glyph${className ? ` ${className}` : ""}`}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "umbrella" && (
        <>
          <path d="M6 24a18 18 0 0 1 36 0" />
          <path d="M6 24c2-1.8 4-2.6 6-2.6s4 .8 6 2.6c2-1.8 4-2.6 6-2.6s4 .8 6 2.6c2-1.8 4-2.6 6-2.6s4 .8 6 2.6" />
          <path d="M24 6v-1.5" />
          <path className="hp-accent" d="M24 24v14a4 4 0 0 1-8 0" />
        </>
      )}
      {name === "sun" && (
        <>
          <circle className="hp-accent" cx="24" cy="24" r="8" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            const x1 = 24 + Math.cos(a) * 13;
            const y1 = 24 + Math.sin(a) * 13;
            const x2 = 24 + Math.cos(a) * 18;
            const y2 = 24 + Math.sin(a) * 18;
            return (
              <path
                key={i}
                d={`M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`}
              />
            );
          })}
        </>
      )}
      {name === "rain" && (
        <>
          <path d={CLOUD} transform="translate(0 -4)" />
          <path className="hp-accent" d="M17 36l-2 5M25 36l-2 5M33 36l-2 5" />
        </>
      )}
      {name === "wind" && (
        <>
          <path d="M6 18h24a5 5 0 1 0-5-5" />
          <path className="hp-accent" d="M6 26h31a5 5 0 1 1-5 5" />
          <path d="M6 34h14" />
        </>
      )}
      {name === "partly" && (
        <>
          <circle className="hp-accent" cx="30" cy="16" r="6" />
          <path className="hp-accent" d="M30 5v2M39.5 9l-1.4 1.4M41 16h2M20.5 9l1.4 1.4" />
          <path
            d="M11 38h19a7 7 0 0 0 0-14 9.5 9.5 0 0 0-18.2-2A7.5 7.5 0 0 0 11 38Z"
            fill="var(--hp-glyph-fill, transparent)"
          />
        </>
      )}
      {name === "bolt" && (
        <>
          <path d={CLOUD} transform="translate(0 -6)" />
          <path className="hp-accent" d="M25 30l-5 8h6l-4 7" />
        </>
      )}
      {name === "fog" && (
        <>
          <path d="M8 18h32M12 25h28M8 32h26" />
          <path className="hp-accent" d="M18 39h22" />
        </>
      )}
      {name === "clear" && (
        <>
          <circle cx="24" cy="24" r="15" />
          <path className="hp-accent" d="M17 24.5l5 5 9-10" />
        </>
      )}
    </svg>
  );
}

/**
 * Barometer-style dial. `value` runs from 0 (Unsure) to 1 (Settled).
 * The needle eases to its value with CSS; reduced motion snaps it.
 */
export function Barometer({
  value,
  size = 340,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const pathId = `hp-baro-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const v = Math.max(0, Math.min(1, value));
  const angle = -120 + v * 240;
  const cx = 160;
  const cy = 160;
  const pt = (deg: number, r: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
  };
  const ticks = Array.from({ length: 49 }, (_, i) => -120 + i * 5);
  const arc = (r: number, from: number, to: number) => {
    const [x1, y1] = pt(from, r);
    const [x2, y2] = pt(to, r);
    const large = to - from > 180 ? 1 : 0;
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  };
  return (
    <svg
      className="hp-barometer"
      viewBox="0 0 320 320"
      width={size}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <circle cx={cx} cy={cy} r="150" className="hp-baro-face" />
      <circle cx={cx} cy={cy} r="142" className="hp-baro-ring" />
      <path d={arc(118, -120, 120)} className="hp-baro-track" />
      <path d={arc(118, 60, 120)} className="hp-baro-settled" />
      {ticks.map((t, i) => {
        const major = i % 6 === 0;
        const [x1, y1] = pt(t, major ? 104 : 109);
        const [x2, y2] = pt(t, 114);
        return (
          <line
            key={t}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            className={major ? "hp-baro-tick hp-baro-tick-major" : "hp-baro-tick"}
          />
        );
      })}
      <path id={pathId} d={arc(128, -135, 135)} fill="none" />
      <text className="hp-baro-word">
        <textPath href={`#${pathId}`} startOffset="9%">
          Unsure
        </textPath>
      </text>
      <text className="hp-baro-word">
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          Changeable
        </textPath>
      </text>
      <text className="hp-baro-word">
        <textPath href={`#${pathId}`} startOffset="91%" textAnchor="end">
          Settled
        </textPath>
      </text>
      {/* small weather glyphs inside the dial */}
      <g transform="translate(70 150) scale(0.62)" className="hp-baro-glyph">
        <Glyph name="rain" size={48} />
      </g>
      <g transform="translate(220 150) scale(0.62)" className="hp-baro-glyph">
        <Glyph name="sun" size={48} />
      </g>
      <g className="hp-baro-needle" style={{ "--hp-needle": `${angle}deg` } as CSSProperties}>
        <path d={`M${cx} ${cy + 26} L${cx - 4} ${cy} L${cx} ${cy - 112} L${cx + 4} ${cy} Z`} />
      </g>
      <circle cx={cx} cy={cy} r="11" className="hp-baro-hub" />
      <circle cx={cx} cy={cy} r="3.5" className="hp-baro-pin" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="hp-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 12h15M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
