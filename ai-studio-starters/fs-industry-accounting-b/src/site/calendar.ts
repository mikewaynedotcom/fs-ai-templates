// The year-at-a-glance calendar: month grids and the key dates circled on it.
// EDIT: KEY_DATES holds typical federal and New York dates with plain labels.
// A date that lands on a Saturday or Sunday is shown on the next Monday. Holidays
// can move a date too, which is why the site says to check this year's dates.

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
];

export type KeyDate = { month: number; day: number; label: string; who: string };

export const KEY_DATES: KeyDate[] = [
  { month: 0, day: 15, label: "Quarterly estimate due", who: "Self-employed" },
  { month: 0, day: 31, label: "W-2s and 1099s go out", who: "Employers" },
  { month: 2, day: 15, label: "Partnership and S-corp returns due", who: "Businesses" },
  { month: 2, day: 20, label: "Sales tax return due", who: "New York sellers" },
  { month: 3, day: 15, label: "Personal returns and quarterly estimate due", who: "Everyone" },
  { month: 5, day: 15, label: "Quarterly estimate due", who: "Self-employed" },
  { month: 5, day: 20, label: "Sales tax return due", who: "New York sellers" },
  { month: 8, day: 15, label: "Quarterly estimate due", who: "Self-employed" },
  { month: 8, day: 20, label: "Sales tax return due", who: "New York sellers" },
  { month: 9, day: 15, label: "Extended returns due", who: "Anyone who filed an extension" },
  { month: 11, day: 20, label: "Sales tax return due", who: "New York sellers" },
];

/** One line per month: what the office is doing for you. EDIT freely. */
export const MONTH_NOTES = [
  "Your document checklist arrives",
  "Returns in progress",
  "Business returns wrap up",
  "Personal returns wrap up",
  "A quiet month for your books",
  "Mid-year check on estimates",
  "Books reviewed, nothing owed",
  "Planning for the fall",
  "Third estimate, third sales tax",
  "Extensions close out",
  "Year-end planning call",
  "We book next season",
];

/** The tax year the calendar shows: next year from October on, this year before that. */
export function calendarYear(now = new Date()) {
  return now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
}

/** The date a deadline is shown on: Saturday and Sunday roll to Monday. */
export function shownDay(year: number, k: KeyDate) {
  // Clamp the 31st in shorter months, then roll weekends forward.
  const last = new Date(year, k.month + 1, 0).getDate();
  const d = new Date(year, k.month, Math.min(k.day, last));
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  return d;
}

/** Weeks of a month as arrays of day numbers (null for blanks). Weeks start on Sunday. */
export function monthWeeks(year: number, month: number): (number | null)[][] {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array.from({ length: first }, () => null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** Key dates that land in a given month of a given year, with the day they are shown on. */
export function datesIn(year: number, month: number) {
  return KEY_DATES.map((k) => ({ ...k, shown: shownDay(year, k) }))
    .filter((k) => k.shown.getMonth() === month)
    .sort((a, b) => a.shown.getDate() - b.shown.getDate());
}
