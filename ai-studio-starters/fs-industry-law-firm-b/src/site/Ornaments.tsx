// Drawn ornaments for the letterpress look: the monogram, the deckled paper edge and the wax seal.
// All three are plain SVG so they stay sharp at any size and need no image files.
import { useMemo } from "react";
import { BRAND } from "@/brand";

/**
 * The deep-pressed monogram. `pressed` draws a light edge under every stroke and a soft
 * shadow above it, which reads as ink pushed into thick paper. `blind` draws it in the
 * paper's own color (a blind emboss) for the footer.
 */
export function Monogram({
  size = 72,
  blind = false,
  className = "",
  title,
}: {
  size?: number;
  blind?: boolean;
  className?: string;
  title?: string;
}) {
  const [a, b] = BRAND.initials;
  const ink = blind ? "var(--ar-cotton)" : "var(--ar-aub)";
  const gold = blind ? "var(--ar-cotton)" : "var(--ar-gold)";
  const art = (dy: number, color: string, goldColor: string, op = 1) => (
    <g transform={`translate(0 ${dy})`} opacity={op}>
      <circle cx="60" cy="60" r="55" fill="none" stroke={goldColor} strokeWidth="1.2" />
      <circle cx="60" cy="60" r="50" fill="none" stroke={goldColor} strokeWidth="0.5" />
      {[0, 90, 180, 270].map((deg) => (
        <path
          key={deg}
          d="M60 1.5l2.4 3.5-2.4 3.5-2.4-3.5z"
          fill={goldColor}
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <path
        d="M33 86c14 5 40 5 54 0"
        fill="none"
        stroke={goldColor}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <text
        x="49"
        y="74"
        textAnchor="middle"
        style={{ fontFamily: "var(--ar-serif)" }}
        fontStyle="italic"
        fontSize="52"
        fill={color}
      >
        {a}
      </text>
      <text
        x="70"
        y="79"
        textAnchor="middle"
        style={{ fontFamily: "var(--ar-serif)" }}
        fontStyle="italic"
        fontSize="52"
        fill={color}
      >
        {b}
      </text>
    </g>
  );
  return (
    <svg
      className={`ar-monogram${blind ? " is-blind" : ""} ${className}`}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* light catching the lower lip of the impression */}
      {art(1, "rgba(255,255,255,0.85)", "rgba(255,255,255,0.85)")}
      {/* shadow along the upper wall of the impression */}
      {art(-0.8, "rgba(42,21,38,0.28)", "rgba(42,21,38,0.22)")}
      {art(0, ink, gold)}
    </svg>
  );
}

// Small seeded random so the torn edge is the same on the server and in the browser.
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/**
 * A deckled (hand-torn) paper edge. Place it as the first child of a section: it draws the
 * section's own paper rising over the one above. `tone` is any CSS color.
 */
export function Deckle({
  tone,
  seed = 7,
  flip = false,
}: {
  tone: string;
  seed?: number;
  flip?: boolean;
}) {
  const d = useMemo(() => {
    const rnd = seeded(seed);
    const W = 1440;
    let y = 14;
    let path = `M0 28 L0 ${y}`;
    for (let x = 0; x <= W; x += 5 + Math.round(rnd() * 7)) {
      y = Math.max(4, Math.min(22, y + (rnd() - 0.5) * 5));
      const fiber = rnd() > 0.9 ? -3 - rnd() * 3 : 0;
      path += ` L${x} ${(y + fiber).toFixed(1)}`;
    }
    return `${path} L${W} 28 Z`;
  }, [seed]);
  return (
    <div
      className={`ar-deckle${flip ? " is-flip" : ""}`}
      aria-hidden="true"
      style={{ color: tone }}
    >
      <svg viewBox="0 0 1440 28" preserveAspectRatio="none" width="100%" height="28">
        <path d={d} fill="currentColor" />
      </svg>
    </div>
  );
}

/** The wax seal shown when a request has been received. */
export function WaxSeal({ size = 132 }: { size?: number }) {
  const [a, b] = BRAND.initials;
  // An irregular puddle of wax around a pressed disc.
  const rim = useMemo(() => {
    const rnd = seeded(31);
    const pts: string[] = [];
    const n = 28;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const r = 70 + (rnd() - 0.5) * 9 + (i % 7 === 0 ? 4 : 0);
      pts.push(`${(80 + Math.cos(t) * r).toFixed(1)} ${(80 + Math.sin(t) * r).toFixed(1)}`);
    }
    return `M${pts.join(" L")} Z`;
  }, []);
  return (
    <svg className="ar-seal" viewBox="0 0 160 160" width={size} height={size} aria-hidden="true">
      <defs>
        <radialGradient id="ar-wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#6a3c5e" />
          <stop offset="0.55" stopColor="#3b1f35" />
          <stop offset="1" stopColor="#24111f" />
        </radialGradient>
        <radialGradient id="ar-wax-disc" cx="60%" cy="66%" r="70%">
          <stop offset="0" stopColor="#4a2843" />
          <stop offset="1" stopColor="#2a1526" />
        </radialGradient>
      </defs>
      <path d={rim} fill="url(#ar-wax)" stroke="#2a1526" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="80" cy="80" r="52" fill="url(#ar-wax-disc)" />
      <circle
        cx="80"
        cy="80"
        r="52"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <circle
        cx="80"
        cy="80"
        r="45"
        fill="none"
        stroke="rgba(216,193,154,0.55)"
        strokeWidth="0.8"
        strokeDasharray="1.5 3"
      />
      <g
        style={{ fontFamily: "var(--ar-serif)" }}
        fontStyle="italic"
        fontSize="50"
        textAnchor="middle"
      >
        <text x="70" y="95" fill="rgba(255,255,255,0.22)">
          {a}
        </text>
        <text x="91" y="100" fill="rgba(255,255,255,0.22)">
          {b}
        </text>
        <text x="69" y="94" fill="#1d0c19">
          {a}
        </text>
        <text x="90" y="99" fill="#1d0c19">
          {b}
        </text>
      </g>
      <ellipse
        cx="56"
        cy="44"
        rx="16"
        ry="7"
        fill="rgba(255,255,255,0.12)"
        transform="rotate(-28 56 44)"
      />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 10"
      width="20"
      height="9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <path d="M0 5h20M16 1l4 4-4 4" />
    </svg>
  );
}
