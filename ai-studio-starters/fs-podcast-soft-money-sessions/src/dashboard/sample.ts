// Sample inbox rows shown in demo mode only (marked "Sample data" in the dashboard).
// Obviously invented names. Not testimonials, not real sponsors.
import { hoursAgo, type Lead } from "@/lib/leads";

const row = (
  id: string,
  h: number,
  kind: string,
  name: string,
  email: string,
  message: string,
  status: string,
  details: Record<string, unknown> = {},
): Lead => ({
  id,
  created_at: hoursAgo(h),
  kind,
  pipeline: "sales",
  name,
  email,
  phone: null,
  message,
  details,
  photos: [],
  status,
  notes: null,
  source: "sample",
});

export const SAMPLE: Lead[] = [
  row(
    "s1",
    2,
    "guest",
    "Sample Guest A",
    "guest-a@example.com",
    "Sample pitch: I'd like to talk about budgeting after a divorce.",
    "new",
  ),
  row(
    "s2",
    6,
    "sponsor",
    "Sample Sponsor B",
    "sponsor-b@example.com",
    "Sample inquiry about a spring season read.",
    "new",
    { company: "Sample Company", budget: "A month of episodes" },
  ),
  row("s3", 20, "subscribe", "Sample Listener C", "listener-c@example.com", "", "replied"),
  row(
    "s4",
    30,
    "speaking",
    "Sample Organizer D",
    "organizer-d@example.com",
    "Sample request for a panel in the fall.",
    "in_progress",
  ),
  row(
    "s5",
    52,
    "general",
    "Sample Listener E",
    "listener-e@example.com",
    "Sample note asking for an episode on joint accounts.",
    "new",
  ),
  row(
    "s6",
    80,
    "waitlist",
    "Sample Listener F",
    "listener-f@example.com",
    "Sample waitlist sign-up.",
    "closed",
  ),
];
