// EDIT: your listings. Every figure below is a placeholder; replace them with the real
// listing's numbers before you share the site. The slug is what goes in the open-house
// link and QR code: /?openhouse=<slug>

/** The three route colors. Each listing sits on one line of the neighborhood map. */
export type LineColor = "navy" | "brick" | "mustard";

export type Listing = {
  slug: string;
  title: string; // short name used everywhere, e.g. on the dashboard
  neighborhood: string; // must match one station name on its line (see MAP below)
  address: string; // PLACEHOLDER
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

// EDIT: your agents. Names here are placeholders.
export const AGENTS = ["Tamsin Okafor", "Delia Marchetti"];

export const LISTINGS: Listing[] = [
  {
    slug: "bedstuy-floor-through",
    title: "Brownstone floor-through",
    neighborhood: "Bed-Stuy",
    address: "000 Placeholder Street, Unit 2",
    beds: "3",
    baths: "2",
    sqft: "1,600",
    price: "$1,295,000",
    type: "Condominium in a three-unit brownstone",
    openHouse: "Sunday, 12 to 2 pm",
    agent: "Tamsin Okafor",
    line: "brick",
    photo: {
      name: "stoop-navy-door.webp",
      alt: "A brick rowhouse with a brownstone stoop, black iron railings and a navy front door, a yellow ginkgo tree beside it and a woman walking up the steps",
    },
    note: "Front to back on one floor, with light at both ends. The stoop opens onto a quiet, tree-lined block.",
  },
  {
    slug: "slope-walkup-two-bed",
    title: "Top-floor walk-up two-bedroom",
    neighborhood: "Park Slope",
    address: "000 Placeholder Avenue, 4F",
    beds: "2",
    baths: "1",
    sqft: "950",
    price: "$869,000",
    type: "Co-op, fourth floor, no elevator",
    openHouse: "Saturday, 11 am to 1 pm",
    agent: "Delia Marchetti",
    line: "navy",
    photo: {
      name: "walkup-living-room.webp",
      alt: "A bright living room with a navy sofa, a mustard throw, a rust red lamp and two tall windows over brick rooftops",
    },
    note: "Four flights up, so the windows look over the rooftops. Both bedrooms face the back and stay quiet.",
  },
  {
    slug: "crown-heights-garden-one-bed",
    title: "Garden-level one-bedroom",
    neighborhood: "Crown Heights",
    address: "000 Placeholder Place, Garden",
    beds: "1",
    baths: "1",
    sqft: "780",
    price: "$585,000",
    type: "Co-op with shared backyard",
    openHouse: "By appointment",
    agent: "Tamsin Okafor",
    line: "mustard",
    note: "A deep one-bedroom a few steps down from the street, with a door straight out to the yard. Photographs to follow.",
  },
];

export const FIRST: Listing = LISTINGS[0] as Listing;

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
