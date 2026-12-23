// EDIT: your listings and what the site shows without them. While LISTINGS is empty, the page
// shows the section below it and keeps the listing sheet, the open-house guest book and the
// printable door card out of sight. Add a listing and all of them appear. The slug is what
// goes in the open-house link and QR code: /?openhouse=<slug>
import type { Plan } from "./FloorPlan";

export type Listing = {
  slug: string;
  title: string; // short name used everywhere, e.g. on the dashboard
  neighborhood: string;
  address: string;
  beds: string;
  baths: string;
  sqft: string;
  price: string;
  type: string;
  openHouse: string; // shown on the site and the QR card
  agent: string; // the listing agent hosting the open house
  photo?: { name: string; alt: string; caption: string };
  note: string;
  plan: Plan;
};

export const LISTINGS: Listing[] = [];

/** What people can ask for when no listing is attached to the request. */
export const REASONS = [
  "I'm looking for a home to buy",
  "I'm thinking about selling",
  "I'd like advice on a building or a block",
];

/**
 * Floor plans you see again and again on a brownstone block. These are guides to how homes are
 * laid out, with no address or price. They show while LISTINGS is empty.
 */
export type HomeType = {
  slug: string;
  title: string;
  kind: string;
  note: string;
  ask: string;
  photo?: { name: string; alt: string; caption: string };
  plan: Plan;
};

export const HOMES: HomeType[] = [
  {
    slug: "parlor-floor",
    title: "The parlor floor",
    kind: "The grand floor of a brownstone, one flight up from the street",
    note: "Tall ceilings and the best windows in the house. Living rooms tend to face the street, with bedrooms tucked behind the stairs.",
    ask: "Ask how the rooms are heated, since tall ceilings take longer to warm.",
    photo: {
      name: "parlor-living-room.webp",
      alt: "A sunlit brownstone living room with ivory walls, a green velvet sofa, a brass floor lamp and tall wood-framed windows",
      caption: "Tall windows and afternoon light, the reason people climb a stoop.",
    },
    plan: {
      w: 420,
      h: 280,
      rooms: [
        { x: 0, y: 0, w: 200, h: 150, label: "Living room" },
        { x: 0, y: 150, w: 120, h: 130, label: "Dining" },
        { x: 120, y: 150, w: 80, h: 130, label: "Kitchen" },
        { x: 200, y: 0, w: 50, h: 280, label: "Hall", stairs: true },
        { x: 250, y: 0, w: 170, h: 150, label: "Bedroom" },
        { x: 250, y: 150, w: 70, h: 75, label: "Bath" },
        { x: 250, y: 225, w: 70, h: 55, label: "Closet" },
        { x: 320, y: 150, w: 100, h: 130, label: "Bedroom" },
      ],
      doors: [
        { x: 200, y: 120, r: 24, side: "left" },
        { x: 250, y: 110, r: 24, side: "right" },
        { x: 250, y: 190, r: 20, side: "right" },
        { x: 320, y: 255, r: 20, side: "right" },
      ],
      windows: [
        { x: 40, y: 0, len: 50, dir: "h" },
        { x: 120, y: 0, len: 50, dir: "h" },
        { x: 290, y: 0, len: 60, dir: "h" },
        { x: 350, y: 280, len: 50, dir: "h" },
        { x: 20, y: 280, len: 60, dir: "h" },
      ],
    },
  },
  {
    slug: "garden-floor",
    title: "The garden floor",
    kind: "A few steps down from the sidewalk, with the yard out back",
    note: "Long and quiet, and often the only floor with a door to the garden. The front rooms get less light, so visit in the morning.",
    ask: "Ask who has the right to use the yard, and whether it is written down.",
    photo: {
      name: "kitchen-detail.webp",
      alt: "A kitchen corner with a stone counter, an aged brass bridge faucet, a bowl of pears and dark green cabinets",
      caption: "A garden-floor kitchen, close to the back door.",
    },
    plan: {
      w: 420,
      h: 240,
      rooms: [
        { x: 0, y: 0, w: 180, h: 240, label: "Living + kitchen" },
        { x: 180, y: 0, w: 120, h: 130, label: "Bedroom" },
        { x: 180, y: 130, w: 60, h: 110, label: "Bath" },
        { x: 240, y: 130, w: 60, h: 110, label: "Hall" },
        { x: 300, y: 0, w: 120, h: 240, label: "Bedroom" },
      ],
      doors: [
        { x: 180, y: 95, r: 22, side: "left" },
        { x: 240, y: 170, r: 20, side: "left" },
        { x: 300, y: 200, r: 22, side: "right" },
      ],
      windows: [
        { x: 30, y: 0, len: 60, dir: "h" },
        { x: 210, y: 0, len: 60, dir: "h" },
        { x: 330, y: 0, len: 60, dir: "h" },
        { x: 420, y: 70, len: 70, dir: "v" },
      ],
      garden: { label: "Garden" },
    },
  },
  {
    slug: "top-floor",
    title: "The top floor",
    kind: "The last flight of stairs, and the most sky",
    note: "Lower ceilings, sometimes a skylight, and nobody walking overhead. Carry a bag of groceries up before you decide.",
    ask: "Ask when the roof was last replaced and who pays for the next one.",
    plan: {
      w: 340,
      h: 250,
      rooms: [
        { x: 0, y: 0, w: 200, h: 160, label: "Living room" },
        { x: 0, y: 160, w: 90, h: 90, label: "Kitchen" },
        { x: 90, y: 160, w: 60, h: 90, label: "Bath" },
        { x: 150, y: 160, w: 50, h: 90, label: "Entry" },
        { x: 200, y: 0, w: 140, h: 250, label: "Bedroom" },
      ],
      doors: [
        { x: 200, y: 120, r: 22, side: "right" },
        { x: 150, y: 210, r: 18, side: "left" },
      ],
      windows: [
        { x: 40, y: 0, len: 60, dir: "h" },
        { x: 120, y: 0, len: 50, dir: "h" },
        { x: 240, y: 0, len: 60, dir: "h" },
      ],
    },
  },
];

export const FIRST: Listing | undefined = LISTINGS[0];

export const findListing = (slug: string | null | undefined) =>
  LISTINGS.find((l) => l.slug === slug) ?? null;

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
