// Sample inbox rows shown in demo mode only (marked "Sample data" in the dashboard).
// Obviously sample names. Not testimonials.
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
  email: `${(name.split(" ")[0] ?? "sample").toLowerCase()}@example.com`,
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
    "I'm a librarian and would love to talk about reading slumps.",
  ),
  row("s2", 5, "member", "Sample Member One", "I read mostly mysteries and memoir."),
  row(
    "s3",
    9,
    "sponsor",
    "Sample Sponsor Co",
    "We make reading lamps and would like to talk about a season.",
  ),
  row("s4", 20, "subscribe", "Sample Reader", "", "done"),
  row(
    "s5",
    30,
    "speaking",
    "Sample Library Events",
    "Would you host a live book talk at our branch?",
    "replied",
  ),
  row(
    "s6",
    50,
    "general",
    "Sample Listener",
    "What edition did you read for episode 10?",
    "replied",
  ),
];
