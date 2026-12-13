// Sample requests shown in demo mode only (clearly labelled "Sample data" in the dashboard).
// Invented names and businesses. Replace or delete freely.
import { hoursAgo, type Lead } from "@/lib/leads";
import { QUADRANTS, isoDay, scoreAnswers } from "@/site/assessment";

const dayFromNow = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  // keep sample calls on weekdays
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + (n < 0 ? -1 : 1));
  return isoDay(d);
};
const followIn = (hours: number) => new Date(Date.now() + hours * 3600_000).toISOString();

function row(
  id: string,
  p: {
    name: string;
    email: string;
    phone?: string;
    business: string;
    values: number[];
    status: string;
    ago: number;
    callDay?: number | null;
    callWindow?: string | null;
    followUp?: number | null;
    notes?: string;
    message?: string;
  },
): Lead {
  const { answers, scores, quadrant } = scoreAnswers(p.values);
  return {
    id,
    created_at: hoursAgo(p.ago),
    kind: "assessment",
    pipeline: "sales",
    name: p.name,
    email: p.email,
    phone: p.phone ?? null,
    message: p.message ?? null,
    details: {
      answers,
      scores,
      quadrant,
      quadrantLabel: QUADRANTS[quadrant].label,
      recommendedService: QUADRANTS[quadrant].service,
      callDay: p.callDay === undefined || p.callDay === null ? null : dayFromNow(p.callDay),
      callWindow: p.callWindow ?? null,
      business: p.business,
    },
    photos: [],
    status: p.status,
    follow_up_at: p.followUp === undefined || p.followUp === null ? null : followIn(p.followUp),
    notes: p.notes ?? null,
    source: "website",
  };
}

export const SAMPLE: Lead[] = [
  row("s1", {
    name: "Renata Okafor",
    email: "renata@example.com",
    phone: "(718) 555-0190",
    business: "Okafor Ceramics Studio",
    values: [2, 1, 0, 0, 1, 2],
    status: "booked",
    ago: 5,
    callDay: 1,
    callWindow: "Morning, 9 to 12",
    followUp: 2,
    message: "Two wholesale accounts came in this year and the studio can't keep up with orders.",
  }),
  row("s2", {
    name: "Dana Whitcombe",
    email: "dana.w@example.com",
    business: "Whitcombe Physical Therapy",
    values: [1, 1, 2, 2, 3, 0],
    status: "held",
    ago: 70,
    callDay: -1,
    callWindow: "Afternoon, 2 to 5",
    followUp: -4,
    notes: "Good call. Wants a plan for a second location or not. Send summary + proposal outline.",
  }),
  row("s3", {
    name: "Priya Raman",
    email: "priya@example.com",
    phone: "(347) 555-0127",
    business: "Raman & Lowe Bookkeeping",
    values: [3, 3, 2, 3, 3, 2],
    status: "booked",
    ago: 26,
    callDay: 2,
    callWindow: "Midday, 12 to 2",
    followUp: 20,
    message: "We haven't raised prices in three years.",
  }),
  row("s4", {
    name: "Marisol Vega",
    email: "marisol@example.com",
    business: "Vega Family Bakery",
    values: [1, 0, 0, 0, 0, 1],
    status: "assessment",
    ago: 3,
    callDay: null,
    followUp: 0,
    message: "Not ready for a call yet. Please send the read.",
  }),
  row("s5", {
    name: "Hannah Lindqvist",
    email: "hannah@example.com",
    business: "Lindqvist Interiors",
    values: [2, 2, 3, 2, 2, 1],
    status: "proposal",
    ago: 190,
    callDay: -5,
    callWindow: "Morning, 9 to 12",
    followUp: 24,
    notes: "Proposal sent for growth planning, fixed fee. Check in Thursday if no reply.",
  }),
  row("s6", {
    name: "Teresa Abubakar",
    email: "teresa@example.com",
    phone: "(929) 555-0168",
    business: "Abubakar Pediatric Dental",
    values: [3, 2, 1, 0, 1, 3],
    status: "booked",
    ago: 14,
    callDay: 3,
    callWindow: "Afternoon, 2 to 5",
    followUp: 30,
  }),
  row("s7", {
    name: "Grace Kowalczyk",
    email: "grace@example.com",
    business: "Kowalczyk Framing",
    values: [0, 1, 1, 0, 1, 0],
    status: "held",
    ago: 120,
    callDay: -3,
    callWindow: "Midday, 12 to 2",
    followUp: -20,
    notes: "Owner is doing everything. Interested in leadership work, worried about cost.",
  }),
  row("s8", {
    name: "Leah Brennan",
    email: "leah@example.com",
    business: "Brennan Tailoring",
    values: [2, 3, 2, 2, 2, 3],
    status: "client",
    ago: 400,
    callDay: -12,
    callWindow: "Morning, 9 to 12",
    notes: "Signed. Pricing and offers, kickoff booked.",
  }),
  row("s9", {
    name: "Aiko Tanaka",
    email: "aiko@example.com",
    business: "Tanaka Language School",
    values: [1, 2, 3, 3, 2, 1],
    status: "notnow",
    ago: 300,
    callDay: -9,
    callWindow: "Afternoon, 2 to 5",
    notes: "Timing isn't right. Check back in spring.",
  }),
  row("s10", {
    name: "Simone Achterberg",
    email: "simone@example.com",
    phone: "(718) 555-0133",
    business: "Achterberg Florals",
    values: [3, 2, 0, 1, 1, 2],
    status: "booked",
    ago: 40,
    callDay: 0,
    callWindow: "Afternoon, 2 to 5",
    followUp: 6,
  }),
];
