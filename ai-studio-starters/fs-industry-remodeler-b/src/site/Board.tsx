import type { CSSProperties, ReactNode } from "react";

// The sample-board pieces: drawn material swatches, brass pins and hand-lettered tags.
// Swatch textures live in theme.css (.sw-tile, .sw-oak, .sw-brass, .sw-plaster, .sw-moss, .sw-stone).
export type Material = "tile" | "oak" | "brass" | "plaster" | "moss" | "stone";

export function Swatch({ m, className = "" }: { m: Material; className?: string }) {
  return <span className={`sw sw-${m} ${className}`} aria-hidden="true" />;
}

export function Pin({ className = "" }: { className?: string }) {
  return <span className={`pin ${className}`} aria-hidden="true" />;
}

// A small paper tag, lettered by hand (Fraunces italic, soft and wonky).
export function Tag({
  children,
  tilt = -2,
  className = "",
}: {
  children: ReactNode;
  tilt?: number;
  className?: string;
}) {
  return (
    <span className={`tag ${className}`} style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      {children}
    </span>
  );
}
