import { hoursAgo, type Lead } from "@/lib/leads";

// SAMPLE DATA for demo mode only. Every organization, person and event below is fictional.

const inDays = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString();
const base = {
  kind: "booking",
  pipeline: "sales",
  source: "website",
  photos: [] as string[],
  notes: null as string | null,
  follow_up_at: null as string | null,
};

type Row = {
  id: string;
  h: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  audience: string;
  format: string;
  budget: string;
  status: string;
  follow?: number;
  sent?: number;
  notes?: string;
};

const rows: Row[] = [
  {
    id: "s-01",
    h: 24 * 18,
    name: "Dana Whitfield",
    email: "dana.w@example.com",
    phone: "(555) 010-2231",
    message:
      "Our nursing leadership retreat needs a closing keynote on recovery after a very hard year. Warm, practical, no lecture.",
    event: "Nurse Leaders Spring Retreat",
    organization: "Larkspur Health (sample)",
    date: "April 23",
    location: "Asheville, NC",
    audience: "150 to 300",
    format: "Keynote",
    budget: "$7.5k to $15k",
    status: "following_up",
    follow: -1,
    sent: 10,
    notes: "Sent proposal with two talk options. She is checking dates with her VP.",
  },
  {
    id: "s-02",
    h: 24 * 12,
    name: "Priya Raman",
    email: "priya.r@example.com",
    phone: "(555) 010-4410",
    message: "Looking for a half-day workshop for our women's ERG on boundaries and workload.",
    event: "Women in Ops Summit",
    organization: "Northline Logistics (sample)",
    date: "May 14",
    location: "Virtual",
    audience: "50 to 150",
    format: "Workshop",
    budget: "$5k to $7.5k",
    status: "proposal_sent",
    follow: 2,
    sent: 4,
  },
  {
    id: "s-03",
    h: 30,
    name: "Maren Cole",
    email: "maren.c@example.com",
    phone: "(555) 010-7781",
    message:
      "Annual conference for school counselors. We want a session about rest that doesn't make people feel guilty.",
    event: "State Counselors Conference",
    organization: "Counselors Association (sample)",
    date: "October 2",
    location: "Columbus, OH",
    audience: "300 to 1,000",
    format: "Keynote",
    budget: "Not sure yet",
    status: "new",
  },
  {
    id: "s-04",
    h: 8,
    name: "Talia Brooks",
    email: "talia.b@example.com",
    phone: "(555) 010-3350",
    message:
      "Lunch-and-learn for our partners. Sixty minutes, mostly women in client-facing roles.",
    event: "Partner Wellbeing Series",
    organization: "Hollis & Grant (sample)",
    date: "March 6",
    location: "Chicago, IL",
    audience: "Under 50",
    format: "Virtual talk",
    budget: "Under $5k",
    status: "new",
  },
  {
    id: "s-05",
    h: 24 * 6,
    name: "Renée Aldana",
    email: "renee.a@example.com",
    phone: "(555) 010-9012",
    message: "We'd love to talk through a keynote plus breakout for our HR leadership forum.",
    event: "People Leaders Forum",
    organization: "Cedarbrook Group (sample)",
    date: "June 11",
    location: "Denver, CO",
    audience: "150 to 300",
    format: "Keynote and workshop",
    budget: "$15k and up",
    status: "call_booked",
    follow: 1,
    notes: "Intro call on the calendar. Ask about breakout room size.",
  },
  {
    id: "s-06",
    h: 24 * 26,
    name: "Jo Kim",
    email: "jo.k@example.com",
    phone: "(555) 010-6624",
    message: "Opening keynote for a regional women's business conference.",
    event: "Women Mean Business",
    organization: "Regional Chamber (sample)",
    date: "September 18",
    location: "Portland, OR",
    audience: "300 to 1,000",
    format: "Keynote",
    budget: "$7.5k to $15k",
    status: "confirmed",
    sent: 20,
    notes: "Contract signed (sample). AV checklist sent.",
  },
  {
    id: "s-07",
    h: 24 * 15,
    name: "Nadia Ferreira",
    email: "nadia.f@example.com",
    phone: "(555) 010-1187",
    message: "Virtual session for a global team across time zones.",
    event: "Q3 Team Offsite",
    organization: "Brightwell Software (sample)",
    date: "August 8",
    location: "Virtual",
    audience: "50 to 150",
    format: "Virtual talk",
    budget: "$5k to $7.5k",
    status: "following_up",
    follow: 0,
    sent: 8,
  },
  {
    id: "s-08",
    h: 24 * 30,
    name: "Ellen Marsh",
    email: "ellen.m@example.com",
    phone: "(555) 010-5570",
    message: "Board retreat session. Budget got cut this year.",
    event: "Board Retreat",
    organization: "Hearth Foundation (sample)",
    date: "February 20",
    location: "Boston, MA",
    audience: "Under 50",
    format: "Workshop",
    budget: "Under $5k",
    status: "declined",
    notes: "Budget cut. Asked to stay in touch for next year.",
  },
  {
    id: "s-09",
    h: 3,
    name: "Simone Achebe",
    email: "simone.a@example.com",
    phone: "(555) 010-8843",
    message: "Physician wellness week, looking for an evening talk.",
    event: "Physician Wellness Week",
    organization: "Valley Medical (sample)",
    date: "November 5",
    location: "Sacramento, CA",
    audience: "150 to 300",
    format: "Keynote",
    budget: "Not sure yet",
    status: "new",
  },
];

export const SAMPLE: Lead[] = rows.map((r) => ({
  ...base,
  id: r.id,
  created_at: hoursAgo(r.h),
  name: r.name,
  email: r.email,
  phone: r.phone,
  message: r.message,
  details: {
    event: r.event,
    organization: r.organization,
    date: r.date,
    location: r.location,
    audience: r.audience,
    format: r.format,
    budget: r.budget,
    ...(r.sent ? { proposal_sent_at: hoursAgo(24 * r.sent) } : {}),
  },
  status: r.status,
  follow_up_at: r.follow === undefined ? null : inDays(r.follow),
  notes: r.notes ?? null,
}));
