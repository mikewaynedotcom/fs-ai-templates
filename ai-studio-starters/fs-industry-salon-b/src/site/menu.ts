// EDIT: the service menu, stylists, opening days and time slots.
// Shared by the booking flow (Site.tsx) and the staff dashboard (rebooking links).

export type Service = {
  id: string; // used in rebooking links: /?rebook=<id>
  name: string;
  group: "Hair" | "Nails";
  note: string;
  minutes: number; // used for the calendar file; set to your real times
  price: string; // EDIT: your real starting price, e.g. "from $85"
};

export const SERVICES: Service[] = [
  {
    id: "silk-press",
    name: "Silk press",
    group: "Hair",
    note: "Wash, deep condition, press and trim of ends.",
    minutes: 120,
    price: "from $__",
  },
  {
    id: "wash-and-go",
    name: "Wash and go",
    group: "Hair",
    note: "Cleanse, condition and curl definition for your pattern.",
    minutes: 90,
    price: "from $__",
  },
  {
    id: "cut-and-shape",
    name: "Cut and shape",
    group: "Hair",
    note: "Dry or wet cut, shaped to how your hair actually falls.",
    minutes: 60,
    price: "from $__",
  },
  {
    id: "color-and-gloss",
    name: "Color and gloss",
    group: "Hair",
    note: "Single process or gloss. A short consult comes first.",
    minutes: 150,
    price: "from $__",
  },
  {
    id: "twists-and-braids",
    name: "Twists and braids",
    group: "Hair",
    note: "Protective styles. Tell us the length you want when you book.",
    minutes: 240,
    price: "from $__",
  },
  {
    id: "classic-manicure",
    name: "Classic manicure",
    group: "Nails",
    note: "Shape, cuticle care and polish.",
    minutes: 45,
    price: "from $__",
  },
  {
    id: "gel-manicure",
    name: "Gel manicure",
    group: "Nails",
    note: "Gel polish that lasts two to three weeks.",
    minutes: 60,
    price: "from $__",
  },
  {
    id: "pedicure",
    name: "Pedicure",
    group: "Nails",
    note: "Soak, scrub, shape and polish.",
    minutes: 60,
    price: "from $__",
  },
  {
    id: "nail-art",
    name: "Nail art",
    group: "Nails",
    note: "Added to any manicure. Bring a screenshot.",
    minutes: 30,
    price: "from $__",
  },
];

export const serviceById = (id: string | null | undefined) =>
  SERVICES.find((s) => s.id === id || s.name.toLowerCase() === String(id ?? "").toLowerCase()) ??
  null;

export const FIRST_AVAILABLE = "First available";

// EDIT: replace with your stylists' first names. These are examples only.
export const STYLISTS = [
  { name: "Nadia", focus: "Curls and color" },
  { name: "Bea", focus: "Silk press and cuts" },
  { name: "Yolanda", focus: "Nails and nail art" },
];

// EDIT: days you are closed (0 = Sunday ... 6 = Saturday). Monday is closed here.
export const CLOSED_DAYS = [1];

// EDIT: bookable start times.
export const TIME_SLOTS = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

export const SOURCES = [
  "Instagram",
  "A friend told me",
  "Walking by",
  "Google",
  "Rebooking link",
  "Somewhere else",
];

/** 90 -> "1 hr 30 min", 120 -> "2 hrs", 45 -> "45 min" */
export function durationLabel(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h ? `${h} ${h === 1 ? "hr" : "hrs"}` : "";
  return [hours, m ? `${m} min` : ""].filter(Boolean).join(" ");
}

/** yyyy-mm-dd in local time */
export function isoDay(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function nextDays(count: number, from = new Date()) {
  const out: { iso: string; date: Date; closed: boolean }[] = [];
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let i = 0; i < count; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    out.push({ iso: isoDay(date), date, closed: CLOSED_DAYS.includes(date.getDay()) });
  }
  return out;
}

export function parseDay(iso: string) {
  const [y = 2000, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function longDay(iso: string) {
  return parseDay(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** "2:30 PM" -> [14, 30] */
export function parseTime(t: string): [number, number] {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t.trim());
  if (!m) return [10, 0];
  let h = Number(m[1]) % 12;
  if ((m[3] ?? "").toUpperCase() === "PM") h += 12;
  return [h, Number(m[2])];
}

export function startOf(dayIso: string, time: string) {
  const d = parseDay(dayIso);
  const [h, m] = parseTime(time);
  d.setHours(h, m, 0, 0);
  return d;
}
