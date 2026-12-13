// Shared by the site and the dashboard: the repair-order vocabulary.
// EDIT: change the service list here and both sides follow.
export const SERVICES = [
  "Oil change",
  "Brakes",
  "Check engine light",
  "Tires",
  "AC / heat",
  "Inspection",
  "Strange noise",
  "Other",
] as const;

export const DROP_OFF = {
  overnight: "Leave car and key overnight",
  wait: "Wait at the shop",
  time: "Drop off at a set time",
} as const;
export type DropOffKey = keyof typeof DROP_OFF;

export const DROP_TIMES = [
  "8:00 am",
  "9:00 am",
  "10:00 am",
  "11:00 am",
  "12:00 pm",
  "1:00 pm",
  "2:00 pm",
  "3:00 pm",
  "4:00 pm",
];

/** A short, stable ticket number derived from the saved request id. */
export function ticketNumber(id: string): string {
  const chars = id.replace(/[^0-9a-z]/gi, "").slice(0, 8) || "0";
  const n = parseInt(chars, 36) % 1_000_000;
  return String(Number.isFinite(n) ? n : 0).padStart(6, "0");
}

type Details = Record<string, unknown>;
const s = (v: unknown) => (v === undefined || v === null ? "" : String(v)).trim();

/** "2014 Honda CR-V" */
export function vehicleLine(d: Details): string {
  return (
    [s(d["year"]), s(d["make"]), s(d["model"])].filter(Boolean).join(" ") || "Vehicle not given"
  );
}

/** "98,400 mi" or "" */
export function mileageLine(d: Details): string {
  const raw = s(d["mileage"]).replace(/[^0-9]/g, "");
  if (!raw) return "";
  return `${Number(raw).toLocaleString("en-US")} mi`;
}

export function servicesOf(d: Details): string[] {
  return Array.isArray(d["services"]) ? d["services"].map((x) => String(x)) : [];
}

/** The next open days (Sunday closed), as short labels: "Mon, Dec 15". */
export function nextOpenDays(count = 6, from = new Date()): string[] {
  const out: string[] = [];
  const d = new Date(from);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue; // EDIT: closed days
    out.push(d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }));
  }
  return out;
}
