import { useId } from "react";

/** The cornice that caps the page: a heavy band, a frieze with brackets, a row of dentils. */
export function Cornice() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="hr-cornice" viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`dentil-${id}`} width="14" height="8" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="8" height="8" fill="currentColor" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1200" height="9" fill="currentColor" />
      <rect x="0" y="12" width="1200" height="2" fill="currentColor" />
      <rect x="0" y="20" width="1200" height="8" fill={`url(#dentil-${id})`} />
      <rect x="0" y="31" width="1200" height="1.5" fill="currentColor" />
    </svg>
  );
}

/** Iron railing used as a divider between floors: top rail, pickets with spear finials, bottom rail. */
export function Railing({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`hr-railing ${className}`} viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`picket-${id}`} width="22" height="40" patternUnits="userSpaceOnUse">
          <path d="M11 4 L13.5 9 L11 8 L8.5 9 Z" fill="currentColor" />
          <line x1="11" y1="8" x2="11" y2="38" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="11" cy="24" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1200" height="40" fill={`url(#picket-${id})`} />
      <line x1="0" y1="12" x2="1200" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="0" y1="37" x2="1200" y2="37" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/** Oversized stoop-number numeral that marks each floor of the page. */
export function StoopNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="hr-stoop">
      <span className="hr-stoop__num" aria-hidden="true">
        {n}
      </span>
      <span className="hr-stoop__label">{label}</span>
    </div>
  );
}
