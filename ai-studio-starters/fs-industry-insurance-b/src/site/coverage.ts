// Shared lists for the site form and the dashboard.
// EDIT: coverage lines, sizes and call windows the agency wants to ask about.

export const COVERAGES = [
  {
    id: "general-liability",
    label: "General liability",
    note: "A customer slips, or you damage someone else's property.",
  },
  {
    id: "property",
    label: "Property",
    note: "Your space, equipment, stock and the money lost while closed.",
  },
  {
    id: "workers-comp",
    label: "Workers' comp",
    note: "Required in New York once you have employees.",
  },
  {
    id: "commercial-auto",
    label: "Commercial auto",
    note: "Vans, cars or delivery runs used for the business.",
  },
  {
    id: "professional-liability",
    label: "Professional liability",
    note: "Advice or services that a client says went wrong.",
  },
  { id: "cyber", label: "Cyber", note: "Card data, a hacked inbox, or files held for ransom." },
] as const;

export type GlyphName = "umbrella" | "sun" | "rain" | "wind" | "partly" | "bolt" | "fog" | "clear";

// EDIT: which glyph stands for which coverage line on the board and in the form.
export const COVERAGE_GLYPH: Record<string, GlyphName> = {
  "general-liability": "umbrella",
  property: "rain",
  "workers-comp": "sun",
  "commercial-auto": "wind",
  "professional-liability": "partly",
  cyber: "bolt",
};

export const NOT_SURE = "Not sure";

export const EMPLOYEE_BANDS = ["Just me", "2 to 5", "6 to 15", "16 to 50", "More than 50"] as const;

export const BEST_TIMES = [
  { id: "Morning, 9 to 12", hint: "Before the lunch rush" },
  { id: "Midday, 12 to 2", hint: "" },
  { id: "Afternoon, 2 to 5:30", hint: "After the day settles" },
  { id: "Text me first", hint: "We will text to find a time" },
] as const;

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const STATUSES = [
  { id: "new", label: "New" },
  { id: "called", label: "Called" },
  { id: "review_booked", label: "Review booked" },
  { id: "quoted", label: "Quoted" },
  { id: "bound", label: "Bound" },
  { id: "not_now", label: "Not now" },
] as const;

export const statusLabel = (id: string) => STATUSES.find((s) => s.id === id)?.label ?? id;

/**
 * When a new request should be called back: the same day if it arrives before 3pm
 * on a weekday, otherwise 10am the next weekday.
 */
export function firstCallbackDue(now = new Date()): string {
  const d = new Date(now);
  const day = d.getDay();
  const weekday = day >= 1 && day <= 5;
  if (weekday && d.getHours() < 15) {
    d.setHours(Math.max(d.getHours() + 2, 10), 0, 0, 0);
    if (d.getHours() > 17) d.setHours(17, 0, 0, 0);
    return d.toISOString();
  }
  do {
    d.setDate(d.getDate() + 1);
  } while (d.getDay() === 0 || d.getDay() === 6);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
}
