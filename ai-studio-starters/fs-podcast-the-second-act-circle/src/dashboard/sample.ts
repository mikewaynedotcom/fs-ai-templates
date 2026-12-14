// Sample inbox rows shown in demo mode only (marked "Sample data" in the dashboard).
// Obviously invented names. Not testimonials.
import { hoursAgo, type Lead } from "@/lib/leads";

const row = (
  id: string,
  h: number,
  kind: string,
  name: string,
  message: string,
  status = "new",
): Lead => ({
  id,
  created_at: hoursAgo(h),
  kind,
  pipeline: "sales",
  name,
  email: `${name.split(" ")[0]?.toLowerCase() ?? "sample"}@example.com`,
  phone: null,
  message,
  details: { sample: true },
  photos: [],
  status,
  follow_up_at: null,
  notes: null,
  source: "website",
});

export const SAMPLE_LEADS: Lead[] = [
  row(
    "s1",
    2,
    "guest",
    "Sample Guest One",
    "Sample pitch: I left nursing at 55 and opened a bakery. Happy to talk about it.",
  ),
  row("s2", 6, "member", "Sample Member Two", "Starting a design studio."),
  row(
    "s3",
    20,
    "sponsor",
    "Sample Brand Contact",
    "Sample sponsor question about a three-episode run.",
    "replied",
  ),
  row(
    "s4",
    30,
    "speaking",
    "Sample Event Planner",
    "Sample request: a 30-minute talk at a spring conference.",
  ),
  row("s5", 48, "subscribe", "Sample Listener", ""),
  row(
    "s6",
    72,
    "general",
    "Sample Listener Two",
    "Sample note: thank you for the episode on money.",
    "done",
  ),
];
