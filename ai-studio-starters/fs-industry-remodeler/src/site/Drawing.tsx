import { useId, type ReactNode } from "react";

/**
 * Dimension line, drawn like a measurement on an architect's sheet:
 * extension ticks at both ends, a line with arrowheads, and the measurement in a gap.
 * Purely decorative, so it is hidden from screen readers.
 */
export function Dim({ label, dir = "h", className = "" }: { label: string; dir?: "h" | "v"; className?: string }) {
  const id = useId().replace(/:/g, "");
  const marker = (
    <defs>
      <marker id={`a${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
        <path d="M0 1.5 L9 5 L0 8.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </marker>
    </defs>
  );
  if (dir === "v") {
    return (
      <div className={`dim dim-v ${className}`} aria-hidden="true">
        <svg width="28" height="100%" overflow="visible">
          {marker}
          <line x1="4" y1="0.5" x2="26" y2="0.5" className="dim-ext" />
          <line x1="4" y1="99.9%" x2="26" y2="99.9%" className="dim-ext" />
          <line x1="15" y1="2" x2="15" y2="99.6%" markerStart={`url(#a${id})`} markerEnd={`url(#a${id})`} />
        </svg>
        <span className="dim-label">{label}</span>
      </div>
    );
  }
  return (
    <div className={`dim dim-h ${className}`} aria-hidden="true">
      <svg width="100%" height="28" overflow="visible">
        {marker}
        <line x1="0.5" y1="4" x2="0.5" y2="26" className="dim-ext" />
        <line x1="99.9%" y1="4" x2="99.9%" y2="26" className="dim-ext" />
        <line x1="2" y1="15" x2="99.7%" y2="15" markerStart={`url(#a${id})`} markerEnd={`url(#a${id})`} />
      </svg>
      <span className="dim-label">{label}</span>
    </div>
  );
}

/** The corner title block of a drawing sheet. Decorative labels only. */
export function TitleBlock({ sheet, section, note }: { sheet: string; section: string; note?: string }) {
  return (
    <dl className="title-block" aria-hidden="true">
      <div className="tb-sheet">
        <dt>Sheet</dt>
        <dd>{sheet}</dd>
      </div>
      <div className="tb-section">
        <dt>Section</dt>
        <dd>{section}</dd>
      </div>
      <div>
        <dt>Scale</dt>
        <dd>1:1</dd>
      </div>
      {note ? (
        <div>
          <dt>Note</dt>
          <dd>{note}</dd>
        </div>
      ) : null}
    </dl>
  );
}

/** A circled drawing callout like "A1", used only as a decorative sheet label. */
export function Callout({ code, children }: { code: string; children: ReactNode }) {
  return (
    <p className="callout">
      <span className="callout-code" aria-hidden="true">
        {code}
      </span>
      <span>{children}</span>
    </p>
  );
}
