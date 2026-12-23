// EDIT: your listings and what the site shows without them. While LISTINGS is empty, the page
// shows the section below it and keeps the listing sheet, the open-house guest book and the
// printable door card out of sight. Add a listing and all of them appear. The slug is what
// goes in the open-house link and QR code: /?openhouse=<slug>

/** The three route colors. Each listing sits on one line of the neighborhood map. */
export type LineColor = "navy" | "brick" | "mustard";

export type Listing = {
  slug: string;
  title: string; // short name used everywhere, e.g. on the dashboard
  neighborhood: string; // must match one station name on its line (see MAP below)
  address: string;
  beds: string;
  baths: string;
  sqft: string;
  price: string;
  type: string;
  openHouse: string; // shown on the site and the QR card
  agent: string; // the listing agent hosting the open house
  line: LineColor;
  photo?: { name: string; alt: string };
  note: string;
};

export const LISTINGS: Listing[] = [];

/** What people can ask for when no listing is attached to the request. */
export const REASONS = [
  "I'm looking for a home to buy",
  "I'm thinking about selling",
  "I'd like advice on a building or a block",
];

/**
 * Neighborhoods the office covers, one per line. They show while LISTINGS is empty, with a
 * ringed stop on the map. `neighborhood` must match a station name on its line (see MAP below).
 */
export type Hood = {
  slug: string;
  neighborhood: string;
  line: LineColor;
  title: string;
  note: string;
  ask: string;
  photo?: { name: string; alt: string };
};

export const HOODS: Hood[] = [
  {
    slug: "bed-stuy",
    neighborhood: "Bed-Stuy",
    line: "brick",
    title: "Row after row of brownstones",
    note: "Long blocks of rowhouses, many of them split into two or three homes. You feel the stoops in summer, when everybody is out on one.",
    ask: "Ask how many homes share the building, and who looks after it.",
    photo: {
      name: "stoop-navy-door.webp",
      alt: "A brick rowhouse with a brownstone stoop, black iron railings and a navy front door, a yellow ginkgo tree beside it and a woman walking up the steps",
    },
  },
  {
    slug: "park-slope",
    neighborhood: "Park Slope",
    line: "navy",
    title: "Up the hill to the park",
    note: "Rowhouses and small apartment buildings, with Prospect Park at the top of the slope. Plenty of homes here are walk-ups, so count the flights.",
    ask: "Ask about the stairs, and where strollers and bikes are kept.",
    photo: {
      name: "walkup-living-room.webp",
      alt: "A bright living room with a navy sofa, a mustard throw, a rust red lamp and two tall windows over brick rooftops",
    },
  },
  {
    slug: "crown-heights",
    neighborhood: "Crown Heights",
    line: "mustard",
    title: "Either side of Eastern Parkway",
    note: "Limestone rowhouses on some blocks and big prewar buildings on others, with the parkway running through the middle. Walk both sides before you choose.",
    ask: "Ask to visit once in the daytime and again after dinner.",
  },
];

export const FIRST: Listing | undefined = LISTINGS[0];

export const findListing = (slug: string | null | undefined) =>
  LISTINGS.find((l) => l.slug === slug) ?? null;

/* ------------------------------------------------------------------------------------
 * EDIT: the neighborhood map. It is a diagram, not a real transit map: three colored
 * routes drawn on a 1000 × 560 grid with 45-degree turns, with a dot for each
 * neighborhood. `points` is the route's path, `stations` sit on that path.
 * `label` places the station name: "n", "s", "e" or "w" of the dot.
 * A station whose name matches a listing's `neighborhood` (on the same line) is drawn
 * as a ringed stop and links to that listing.
 * ---------------------------------------------------------------------------------- */
export type Station = {
  name: string;
  x: number;
  y: number;
  label: "n" | "s" | "e" | "w";
  transfer?: boolean;
};
export type Route = {
  color: LineColor;
  name: string;
  points: [number, number][];
  stations: Station[];
};

export const MAP: Route[] = [
  {
    color: "brick",
    name: "Brick line",
    points: [
      [150, 70],
      [470, 70],
      [560, 160],
      [940, 160],
    ],
    stations: [
      { name: "Fort Greene", x: 200, y: 70, label: "n" },
      { name: "Clinton Hill", x: 380, y: 70, label: "n" },
      { name: "Prospect Heights", x: 560, y: 160, label: "s", transfer: true },
      { name: "Bed-Stuy", x: 720, y: 160, label: "n" },
      { name: "Ocean Hill", x: 900, y: 160, label: "n" },
    ],
  },
  {
    color: "navy",
    name: "Navy line",
    points: [
      [60, 200],
      [260, 200],
      [380, 320],
      [380, 520],
    ],
    stations: [
      { name: "Boerum Hill", x: 80, y: 200, label: "n" },
      { name: "Gowanus", x: 220, y: 200, label: "n" },
      { name: "Park Slope", x: 380, y: 360, label: "w" },
      { name: "Windsor Terrace", x: 380, y: 500, label: "w" },
    ],
  },
  {
    color: "mustard",
    name: "Mustard line",
    points: [
      [560, 160],
      [560, 330],
      [700, 470],
      [940, 470],
    ],
    stations: [
      { name: "Crown Heights", x: 560, y: 290, label: "e" },
      { name: "Lefferts Gardens", x: 740, y: 470, label: "s" },
      { name: "Flatbush", x: 900, y: 470, label: "s" },
    ],
  },
];

export const routeFor = (color: LineColor) => MAP.find((r) => r.color === color) as Route;

/** Next seven days of showing slots, starting tomorrow. */
export function showingDays(from = new Date()) {
  const days: { key: string; weekday: string; day: string; month: string; date: Date }[] = [];
  for (let i = 1; i <= 7; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    days.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      day: String(d.getDate()),
      month: d.toLocaleDateString("en-US", { month: "short" }),
      date: d,
    });
  }
  return days;
}

// EDIT: the times you offer for private showings.
export const SHOWING_TIMES = ["9:30 am", "11:00 am", "12:30 pm", "3:00 pm", "5:30 pm", "6:30 pm"];
