// Red-pencil marks, drawn by hand as SVG paths. Used on the site and the dashboard.
import type { ReactNode } from "react";

/** A loose hand-drawn check mark. */
export function PencilCheck({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      className={`fw-check ${className}`}
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M4.5 22.8c3.2 2.1 6.4 5.6 9.1 10.4.5.9 1.4.9 1.9 0C21.7 21.4 31 10.6 43.6 3.4"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Wraps words in a loose red-pencil circle that overshoots its start. */
export function PencilCircle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`fw-circled ${className}`}>
      {children}
      <svg viewBox="0 0 220 72" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path
          d="M30 42C20 24 64 8 118 7c56-1 96 12 94 31-2 18-52 28-104 27C56 64 9 55 11 37 13 22 44 13 76 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A small hand-drawn arrow, for margin notes. */
export function PencilArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`fw-arrow ${className}`} viewBox="0 0 90 60" fill="none" aria-hidden="true">
      <path
        d="M84 6C62 8 34 18 16 46"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M10 33c2 5 4 10 5 15 5-2 10-3 16-3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A short underline stroke. */
export function PencilUnderline({ className = "" }: { className?: string }) {
  return (
    <svg className={`fw-underline ${className}`} viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d="M3 5c40-3 92-4 194-2M8 10c50-3 120-4 186-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
