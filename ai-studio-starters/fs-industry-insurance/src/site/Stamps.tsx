// Signature detail: rubber-stamp check marks and round seal-like marks.
// Purely decorative. The seal carries the agency name only, never a claim.
import { BRAND } from "@/brand";

/** Render once per page. Holds the ink texture filter the stamps share. */
export function StampDefs() {
  return (
    <svg className="bc-defs" aria-hidden="true" focusable="false" width="0" height="0">
      <defs>
        <filter id="bc-ink" x="-20%" y="-20%" width="140%" height="140%">
          {/* rough the edges like a worn rubber stamp */}
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="rough" />
          {/* speckle: knock small holes out of the ink */}
          <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="3" result="grain" />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 0 0 3.25"
            result="holes"
          />
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

/** A check mark pressed with a rubber stamp. `tilt` in degrees. */
export function StampCheck({ tilt = -6 }: { tilt?: number }) {
  return (
    <svg className="bc-stamp-check" viewBox="0 0 40 40" aria-hidden="true" style={{ transform: `rotate(${tilt}deg)` }}>
      <g filter="url(#bc-ink)">
        <path d="M8 21.5 L16.5 29.5 L33 9.5" fill="none" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Small round seal: double ring, scalloped edge and a centre mark. No words. */
export function SealMark({ tilt = 8, size = 38 }: { tilt?: number; size?: number }) {
  const teeth = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return `${(20 + Math.cos(a) * 18.6).toFixed(2)},${(20 + Math.sin(a) * 18.6).toFixed(2)}`;
  });
  return (
    <svg
      className="bc-seal-mark"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <g filter="url(#bc-ink)" fill="none" stroke="currentColor">
        <circle cx="20" cy="20" r="18" strokeWidth="1.6" strokeDasharray="1.2 1.6" />
        <circle cx="20" cy="20" r="14.5" strokeWidth="1.4" />
        <circle cx="20" cy="20" r="11.6" strokeWidth="0.8" />
        {teeth.map((p, i) => {
          const [x, y] = p.split(",").map(Number);
          return <circle key={i} cx={x} cy={y} r="0.55" fill="currentColor" stroke="none" />;
        })}
        {/* sprig: a bramble leaf pair */}
        <path d="M20 26 V15" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M20 19 C16.5 18.5 15.5 15.5 16 14 C18 14.2 20 16 20 19 Z" fill="currentColor" stroke="none" />
        <path d="M20 22 C23.5 21.5 24.5 18.5 24 17 C22 17.2 20 19 20 22 Z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Large seal with the agency name set around the ring. Used on the success receipt. */
export function GrandSeal({ tilt = -9 }: { tilt?: number }) {
  // EDIT: the ring text comes from BRAND.shortName
  const ring = `${BRAND.shortName.toUpperCase()} · INSURANCE AGENCY · BROOKLYN ·`;
  return (
    <svg className="bc-grand-seal" viewBox="0 0 160 160" aria-hidden="true" style={{ transform: `rotate(${tilt}deg)` }}>
      <defs>
        <path id="bc-ring" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
      </defs>
      <g filter="url(#bc-ink)" fill="none" stroke="currentColor">
        <circle cx="80" cy="80" r="74" strokeWidth="2.4" />
        <circle cx="80" cy="80" r="69" strokeWidth="0.9" />
        <circle cx="80" cy="80" r="47" strokeWidth="1.8" />
        <text
          fill="currentColor"
          stroke="none"
          fontSize="9.5"
          fontWeight="600"
          textLength="352"
          lengthAdjust="spacing"
          style={{ fontFamily: "var(--bc-sans)" }}
        >
          <textPath href="#bc-ring">{ring}</textPath>
        </text>
        <path d="M80 104 V62" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M80 77 C69 75 66 66 67.5 61 C74 61.5 80 67 80 77 Z" fill="currentColor" stroke="none" />
        <path d="M80 89 C91 87 94 78 92.5 73 C86 73.5 80 79 80 89 Z" fill="currentColor" stroke="none" />
        <circle cx="74" cy="104" r="3" fill="currentColor" stroke="none" />
        <circle cx="86" cy="104" r="3" fill="currentColor" stroke="none" />
        <circle cx="80" cy="109" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
