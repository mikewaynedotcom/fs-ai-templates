import { hoursAgo, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";

// SAMPLE DATA for demo mode only. Every person below is fictional.

function row(
  id: string,
  hours: number,
  status: string,
  name: string,
  button: string,
  picked = "",
  notes: string | null = null,
  followInDays: number | null = null,
): Lead {
  return {
    id,
    created_at: hoursAgo(hours),
    kind: "checkout",
    pipeline: "sales",
    source: "sales page",
    photos: [],
    status,
    name,
    email: `${name.split(" ")[0]!.toLowerCase()}@example.com`,
    phone: null,
    message: null,
    notes,
    follow_up_at:
      followInDays === null ? null : new Date(Date.now() + followInDays * 86_400_000).toISOString(),
    details: {
      product: BRAND.product,
      price_shown: "$12",
      button,
      ...(picked ? { picked_sequence: picked } : {}),
    },
  };
}

export const SAMPLE: Lead[] = [
  row("s01", 3, "started", "Renata Ives", "hero"),
  row("s02", 20, "started", "Joy Abernathy", "matcher", "Launch sequence"),
  row(
    "s03",
    52,
    "following_up",
    "Priya Castellanos",
    "sticky bar",
    "",
    "Asked if it works with her email tool. Replied with the FAQ answer.",
    1,
  ),
  row("s04", 78, "started", "Dana Whitfield", "offer card"),
  row("s05", 30, "paid", "Marisol Greene", "matcher", "Welcome sequence"),
  row("s06", 96, "paid", "Hannah Osei", "final"),
  row("s07", 130, "paid", "Teresa Vu", "hero"),
  row(
    "s08",
    160,
    "refunded",
    "Colette Marsh",
    "why now",
    "",
    "Didn't have a paid Claude plan. Refunded same day.",
  ),
  row("s09", 210, "lost", "Gwen Talbot", "who it's for"),
];
