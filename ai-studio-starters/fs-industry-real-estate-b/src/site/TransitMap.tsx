// The signature of this template: neighborhoods drawn as colored route lines with a dot
// for each stop. It is an original diagram, not a real transit map. Route data lives in
// listings.ts (MAP); this file only draws it.
import type { ElementType, ReactNode } from "react";
import { HOODS, LISTINGS, MAP, type LineColor, type Station } from "./listings";

const LABEL_GAP = 20;

function labelPos(s: Station, big: boolean) {
  const g = LABEL_GAP + (big ? 8 : 0);
  switch (s.label) {
    case "n":
      return { x: s.x, y: s.y - g, anchor: "middle" as const };
    case "s":
      return { x: s.x, y: s.y + g + 12, anchor: "middle" as const };
    case "e":
      return { x: s.x + g, y: s.y + 5, anchor: "start" as const };
    default:
      return { x: s.x - g, y: s.y + 5, anchor: "end" as const };
  }
}

/** The whole neighborhood map, used in the hero. Listing stops link to their listing. */
export function SystemMap({ title = "Map of the neighborhoods we cover" }: { title?: string }) {
  return (
    <svg className="sk-map" viewBox="0 0 1000 560" role="img" aria-labelledby="sk-map-title">
      <title id="sk-map-title">{title}</title>
      {MAP.map((r) => (
        <polyline
          key={r.color}
          className={`sk-map__line sk-map__line--${r.color}`}
          points={r.points.map((p) => p.join(",")).join(" ")}
          pathLength={1}
        />
      ))}
      {MAP.flatMap((r) =>
        r.stations.map((s) => {
          const listing = LISTINGS.find((l) => l.line === r.color && l.neighborhood === s.name);
          const hood =
            LISTINGS.length === 0
              ? HOODS.find((h) => h.line === r.color && h.neighborhood === s.name)
              : undefined;
          const lp = labelPos(s, Boolean(listing));
          const key = `${r.color}-${s.name}`;
          if (listing) {
            return (
              <a
                key={key}
                href={`#listing-${listing.slug}`}
                className="sk-map__stop sk-map__stop--home"
                aria-label={`${s.name}: ${listing.title}, ${listing.price}`}
              >
                <circle cx={s.x} cy={s.y} r={17} className="sk-map__ring" />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={6}
                  className={`sk-map__core sk-map__core--${r.color}`}
                />
                <text
                  x={lp.x}
                  y={s.label === "n" ? lp.y - 19 : lp.y}
                  textAnchor={lp.anchor}
                  className="sk-map__label sk-map__label--home"
                >
                  {s.name}
                </text>
                <text
                  x={lp.x}
                  y={s.label === "n" ? lp.y : lp.y + 19}
                  textAnchor={lp.anchor}
                  className="sk-map__sub"
                >
                  {listing.beds} bed · {listing.price}
                </text>
              </a>
            );
          }
          if (hood) {
            return (
              <a
                key={key}
                href={`#hood-${hood.slug}`}
                className="sk-map__stop sk-map__stop--home"
                aria-label={`${s.name}: ${hood.title}`}
              >
                <circle cx={s.x} cy={s.y} r={17} className="sk-map__ring" />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={6}
                  className={`sk-map__core sk-map__core--${r.color}`}
                />
                <text
                  x={s.label === "w" ? lp.x - 8 : s.label === "e" ? lp.x + 8 : lp.x}
                  y={s.label === "n" ? lp.y - 8 : lp.y}
                  textAnchor={lp.anchor}
                  className="sk-map__label sk-map__label--home"
                >
                  {s.name}
                </text>
              </a>
            );
          }
          return (
            <g key={key} className="sk-map__stop" aria-hidden="true">
              <circle
                cx={s.x}
                cy={s.y}
                r={s.transfer ? 11 : 5}
                className={s.transfer ? "sk-map__transfer" : "sk-map__dot"}
              />
              <text x={lp.x} y={lp.y} textAnchor={lp.anchor} className="sk-map__label">
                {s.name}
              </text>
            </g>
          );
        }),
      )}
    </svg>
  );
}

/**
 * A straight strip map, like the line diagram above a train door. Used for a listing's
 * line (its neighborhoods, with the listing's stop ringed) and for step-by-step flows.
 */
export function StripMap({
  stops,
  here,
  color,
  passed = false,
  label,
}: {
  stops: { name: string; sub?: string }[];
  here: number;
  color: LineColor;
  /** Fill the stops before `here`, for a progress strip. */
  passed?: boolean;
  label: string;
}) {
  return (
    <ol
      className={`sk-strip sk-strip--${color}`}
      aria-label={label}
      style={{ ["--stops" as string]: stops.length }}
    >
      {stops.map((s, i) => (
        <li
          key={s.name}
          className={`sk-strip__stop ${i === here ? "is-here" : ""} ${passed && i < here ? "is-passed" : ""}`}
          aria-current={i === here ? "step" : undefined}
        >
          <span className="sk-strip__dot" aria-hidden="true" />
          <span className="sk-strip__name">{s.name}</span>
          {s.sub && <span className="sk-strip__sub">{s.sub}</span>}
        </li>
      ))}
    </ol>
  );
}

/** A listing's own line: every neighborhood on its route, its own stop ringed. */
export function ListingLine({
  line,
  neighborhood,
  here: hereLabel = "This home",
}: {
  line: LineColor;
  neighborhood: string;
  here?: string;
}) {
  const route = MAP.find((r) => r.color === line);
  if (!route) return null;
  const stops = route.stations.map((s) => ({
    name: s.name,
    ...(s.name === neighborhood ? { sub: hereLabel } : {}),
  }));
  const here = Math.max(
    0,
    route.stations.findIndex((s) => s.name === neighborhood),
  );
  return (
    <StripMap
      stops={stops}
      here={here}
      color={line}
      label={`${route.name}: neighborhoods near ${neighborhood}`}
    />
  );
}

/** An enamel station sign: rounded plate, inset rule, condensed caps. */
export function Sign({
  as: Tag = "p",
  tone = "navy",
  dot,
  size = "md",
  id,
  children,
}: {
  as?: ElementType;
  tone?: "navy" | "brick" | "mustard" | "paper";
  dot?: LineColor;
  size?: "sm" | "md" | "lg";
  id?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={`sk-sign sk-sign--${tone} sk-sign--${size}`}>
      {dot && <span className={`sk-sign__dot sk-sign__dot--${dot}`} aria-hidden="true" />}
      <span className="sk-sign__text">{children}</span>
    </Tag>
  );
}
