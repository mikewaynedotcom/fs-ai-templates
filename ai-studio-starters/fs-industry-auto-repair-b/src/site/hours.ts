import { SCHEDULE } from "@/brand";

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** 18 -> "6 pm", 9.5 -> "9:30 am", 12 -> "noon" */
export function hourLabel(h: number): string {
  if (h === 12) return "noon";
  const whole = Math.floor(h);
  const min = Math.round((h - whole) * 60);
  const suffix = whole >= 12 && whole < 24 ? "pm" : "am";
  const twelve = whole % 12 === 0 ? 12 : whole % 12;
  return `${twelve}${min ? `:${String(min).padStart(2, "0")}` : ""} ${suffix}`;
}

export type ShopStatus = { open: boolean; word: string; line: string };

/** Is the shop open right now, and what should the sign say? */
export function shopStatus(now: Date): ShopStatus {
  const today = SCHEDULE[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  if (today && h >= today[0] && h < today[1]) {
    return { open: true, word: "Open", line: `Open now, until ${hourLabel(today[1])}` };
  }
  // Find the next opening, starting later today.
  for (let i = 0; i < 8; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const s = SCHEDULE[d.getDay()];
    if (!s) continue;
    if (i === 0 && h >= s[0]) continue;
    const when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_LONG[d.getDay()];
    return {
      open: false,
      word: "After hours",
      line: `Closed now. We open ${when} at ${hourLabel(s[0])}`,
    };
  }
  return { open: false, word: "After hours", line: "Closed now" };
}

/** Week rows for the footer and the hours strip, Monday first. */
export function weekRows(): { day: number; short: string; hours: string }[] {
  return [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const s = SCHEDULE[d];
    return {
      day: d,
      short: DAY[d]!,
      hours: s ? `${hourLabel(s[0])} to ${hourLabel(s[1])}` : "Closed",
    };
  });
}
