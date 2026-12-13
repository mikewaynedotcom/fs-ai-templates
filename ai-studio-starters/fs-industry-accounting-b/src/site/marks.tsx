// Coral marks drawn as SVG paths: a hand-drawn ring for circled dates, and a tick.
// Used on the site and the dashboard. Colors come from currentColor.
import type { ReactNode } from "react";

/** A loose coral ring around a date or a word. It overshoots its start, like a pen circle. */
export function Ring({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`ph-ring ${className}`}>
      {children}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path
          pathLength={1}
          d="M58 9C32 6 9 22 8 48c-1 25 19 43 44 43 26 0 42-19 41-42C92 25 74 9 50 10 36 11 26 17 20 25"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A small tick, for confirmations and checked choices. */
export function Tick({ className = "" }: { className?: string }) {
  return (
    <svg className={`ph-tick ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 12.8l4.6 4.6L19.8 6.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
