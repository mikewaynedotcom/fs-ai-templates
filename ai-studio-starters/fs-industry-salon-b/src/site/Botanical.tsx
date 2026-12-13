// Small botanical line drawings for the service labels. Pure SVG strokes in currentColor,
// so they follow the label's text color. EDIT: add or reorder kinds freely.

export type BotanicalKind =
  "sprig" | "bloom" | "fern" | "lavender" | "olive" | "poppy" | "chamomile";

export const BOTANICAL_ORDER: BotanicalKind[] = [
  "sprig",
  "bloom",
  "fern",
  "lavender",
  "olive",
  "poppy",
  "chamomile",
];

export function Botanical({ kind, className }: { kind: BotanicalKind; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 64" aria-hidden="true" focusable="false">
      {kind === "sprig" && (
        <g>
          <path d="M40 60C40 44 41 28 46 6" />
          <path d="M41 46c-8-2-13-8-14-15 8 1 13 7 14 15z" />
          <path d="M42 34c7-3 11-9 11-16-7 2-11 8-11 16z" />
          <path d="M43 22c-6-3-9-8-9-13 6 1 9 6 9 13z" />
        </g>
      )}
      {kind === "bloom" && (
        <g>
          <path d="M40 62V30" />
          <path d="M40 48c-6 0-11-4-12-9 6 0 11 4 12 9zM40 44c5-1 9-5 10-10-5 1-9 5-10 10z" />
          <circle cx="40" cy="20" r="4" />
          <path d="M40 16c-3-6-1-11 0-12 1 1 3 6 0 12zM44 20c6-3 11-1 12 0-1 1-6 3-12 0zM40 24c3 6 1 11 0 12-1-1-3-6 0-12zM36 20c-6 3-11 1-12 0 1-1 6-3 12 0z" />
          <path d="M43 17c4-4 9-4 10-3-1 1-6 5-10 3zM37 23c-4 4-9 4-10 3 1-1 6-5 10-3z" />
        </g>
      )}
      {kind === "fern" && (
        <g>
          <path d="M24 60C34 46 44 30 58 8" />
          <path d="M30 51l-9-2M30 51l2-9M36 43l-9-3M36 43l3-9M42 34l-8-3M42 34l3-8M48 26l-7-3M48 26l3-7M53 18l-6-2M53 18l2-6" />
        </g>
      )}
      {kind === "lavender" && (
        <g>
          <path d="M34 62C34 46 33 30 30 10M44 62c0-16 2-30 6-46" />
          <path d="M30 10c-2 2-2 5 0 6 2-1 2-4 0-6zM31 18c-2 2-2 5 0 6 2-1 2-4 0-6zM32 26c-2 2-2 5 0 6 2-1 2-4 0-6z" />
          <path d="M50 16c-2 2-2 5 0 6 2-1 2-4 0-6zM48 24c-2 2-2 5 0 6 2-1 2-4 0-6zM47 32c-2 2-2 5 0 6 2-1 2-4 0-6z" />
          <path d="M34 52c4-3 7-3 10-2" />
        </g>
      )}
      {kind === "olive" && (
        <g>
          <path d="M14 46c16-6 34-16 54-34" />
          <path d="M26 41c-2-6 0-11 5-13 1 6-1 10-5 13zM36 36c5 3 10 3 13 0-4-4-9-3-13 0zM44 30c-1-6 2-10 6-12 1 5-1 9-6 12zM54 22c5 2 9 1 11-2-4-3-8-2-11 2z" />
          <ellipse cx="32" cy="48" rx="3.5" ry="5" transform="rotate(-30 32 48)" />
        </g>
      )}
      {kind === "poppy" && (
        <g>
          <path d="M40 62c0-12-2-22-6-30" />
          <path d="M34 32c-9 0-14-7-13-14 5-2 9 0 11 3 1-5 5-8 10-7 2 5 0 9-3 11 5 0 9 3 9 8-5 3-10 2-14-1z" />
          <path d="M36 25l1 2" />
          <path d="M38 50c5-2 9-6 10-11-5 1-9 5-10 11z" />
        </g>
      )}
      {kind === "chamomile" && (
        <g>
          <path d="M30 62c2-14 4-26 6-36M50 62c-2-10-2-18 0-26" />
          <circle cx="36" cy="20" r="3" />
          <path d="M36 16v-7M40 18l5-5M40 22l6 2M36 24v6M32 22l-6 2M32 18l-5-5" />
          <circle cx="50" cy="32" r="2.4" />
          <path d="M50 29v-5M53 31l4-2M52 35l3 4M48 35l-3 4M47 31l-4-2" />
        </g>
      )}
    </svg>
  );
}
