import type { ReactNode } from "react";

// A porcelain-enamel sign plate. Every section header on the site is one of these.
// tone: "oil" (cream letters on oil blue), "cream" (for dark sections), "signal" (orange, used once).
export function Plate({
  id,
  children,
  tone = "oil",
  level = 2,
}: {
  id?: string;
  children: ReactNode;
  tone?: "oil" | "cream" | "signal";
  level?: 2 | 3;
}) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className={`rs-plate rs-plate-${tone}`}>
      <span className="rs-plate-face">
        <span className="rs-plate-screw" aria-hidden="true" />
        <span className="rs-plate-text">{children}</span>
        <span className="rs-plate-screw" aria-hidden="true" />
      </span>
    </Tag>
  );
}
