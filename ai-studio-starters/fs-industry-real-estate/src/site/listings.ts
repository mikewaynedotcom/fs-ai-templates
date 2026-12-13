// EDIT: your listings. Every figure below is a placeholder; replace them with the real
// listing's numbers before you share the site. The slug is what goes in the open-house
// link and QR code: /?openhouse=<slug>
import type { Plan } from "./FloorPlan";

export type Listing = {
  slug: string;
  title: string; // short name used everywhere, e.g. on the dashboard
  neighborhood: string;
  address: string; // PLACEHOLDER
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

// EDIT: your agents. Names here are placeholders.
export const AGENTS = ["Mara Linden", "Joelle Vey"];

export const LISTINGS: Listing[] = [
  {
    slug: "parlor-duplex",
    title: "Parlor-floor duplex",
    neighborhood: "Clinton Hill",
    address: "000 Placeholder Street, Unit 2",
    beds: "3",
    baths: "2",
    sqft: "1,850",
    price: "$1,895,000",
    type: "Condominium in a four-unit brownstone",
    openHouse: "Sunday, 12 to 2 pm",
    agent: "Mara Linden",
    photo: {
      name: "parlor-living-room.webp",
      alt: "A sunlit brownstone living room with ivory walls, a green velvet sofa, a brass floor lamp and tall wood-framed windows",
      caption: "Living room, parlor floor. South light, around four in the afternoon.",
    },
    note: "Twelve-foot ceilings and two tall windows over a tree-lined block. The bedrooms sit one floor up, away from the street.",
    plan: {
      w: 420,
      h: 280,
      rooms: [
        { x: 0, y: 0, w: 200, h: 150, label: "Living room", dim: "17'6\" × 15'" },
        { x: 0, y: 150, w: 120, h: 130, label: "Dining", dim: "12' × 13'" },
        { x: 120, y: 150, w: 80, h: 130, label: "Kitchen", dim: "8' × 13'" },
        { x: 200, y: 0, w: 50, h: 280, label: "Hall", stairs: true },
        { x: 250, y: 0, w: 170, h: 150, label: "Bedroom", dim: "15' × 14'" },
        { x: 250, y: 150, w: 70, h: 75, label: "Bath" },
        { x: 250, y: 225, w: 70, h: 55, label: "Closet" },
        { x: 320, y: 150, w: 100, h: 130, label: "Bedroom", dim: "10' × 12'" },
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
    slug: "garden-two-bed",
    title: "Garden-floor two-bedroom",
    neighborhood: "Prospect Lefferts Gardens",
    address: "000 Placeholder Avenue, Garden",
    beds: "2",
    baths: "1",
    sqft: "1,100",
    price: "$975,000",
    type: "Co-op with a private garden",
    openHouse: "Saturday, 11 am to 1 pm",
    agent: "Joelle Vey",
    photo: {
      name: "kitchen-detail.webp",
      alt: "A kitchen corner with a stone counter, an aged brass bridge faucet, a bowl of pears and dark green cabinets",
      caption: "Kitchen, garden floor. Honed stone, unlacquered brass.",
    },
    note: "A long, quiet floor that ends in a planted garden. The kitchen opens to the living room, and both bedrooms face the yard.",
    plan: {
      w: 420,
      h: 240,
      rooms: [
        { x: 0, y: 0, w: 180, h: 240, label: "Living + kitchen", dim: "15' × 20'" },
        { x: 180, y: 0, w: 120, h: 130, label: "Bedroom", dim: "10' × 11'" },
        { x: 180, y: 130, w: 60, h: 110, label: "Bath" },
        { x: 240, y: 130, w: 60, h: 110, label: "Hall" },
        { x: 300, y: 0, w: 120, h: 240, label: "Bedroom", dim: "10' × 20'" },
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
    slug: "top-floor-one-bed",
    title: "Top-floor one-bedroom",
    neighborhood: "Fort Greene",
    address: "000 Placeholder Place, 4R",
    beds: "1",
    baths: "1",
    sqft: "720",
    price: "$649,000",
    type: "Co-op, walk-up, skylight",
    openHouse: "By appointment",
    agent: "Mara Linden",
    note: "Four flights up, with a skylight over the kitchen and open sky out the back windows. Photographs to follow.",
    plan: {
      w: 340,
      h: 250,
      rooms: [
        { x: 0, y: 0, w: 200, h: 160, label: "Living room", dim: "16' × 13'" },
        { x: 0, y: 160, w: 90, h: 90, label: "Kitchen", dim: "7' × 7'" },
        { x: 90, y: 160, w: 60, h: 90, label: "Bath" },
        { x: 150, y: 160, w: 50, h: 90, label: "Entry" },
        { x: 200, y: 0, w: 140, h: 250, label: "Bedroom", dim: "11' × 13'" },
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

export const FIRST: Listing = LISTINGS[0] as Listing;

export const findListing = (slug: string | null | undefined) => LISTINGS.find((l) => l.slug === slug) ?? null;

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
