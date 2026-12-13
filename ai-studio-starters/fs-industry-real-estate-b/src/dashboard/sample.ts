// Sample requests shown in demo mode only (before AI Studio Cloud is on, and in previews).
// They are invented guest-book sign-ins and showing requests, never testimonials.
import { hoursAgo, type Lead } from "@/lib/leads";

const slotIn = (days: number, time: string) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const label = `${d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}, ${time}`;
  return { slot: `${key} ${time}`, slot_label: label };
};
const dayFromNow = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const PARLOR = {
  listing: "Brownstone floor-through, Bed-Stuy",
  listing_slug: "bedstuy-floor-through",
  host_agent: "Tamsin Okafor",
};
const GARDEN = {
  listing: "Top-floor walk-up two-bedroom, Park Slope",
  listing_slug: "slope-walkup-two-bed",
  host_agent: "Delia Marchetti",
};
const TOPFLOOR = {
  listing: "Garden-level one-bedroom, Crown Heights",
  listing_slug: "crown-heights-garden-one-bed",
  host_agent: "Tamsin Okafor",
};

const base = {
  pipeline: "sales",
  message: null,
  photos: [] as string[],
  notes: null as string | null,
  follow_up_at: null as string | null,
  source: "open house",
};

export const SAMPLE: Lead[] = [
  {
    ...base,
    id: "s-01",
    created_at: hoursAgo(2.5),
    kind: "showing",
    name: "Amara Diallo",
    email: "amara.d@example.com",
    phone: "(718) 555-0161",
    details: { ...TOPFLOOR, ...slotIn(1, "5:30 pm"), booked_from: "website" },
    status: "new",
    source: "website",
  },
  {
    ...base,
    id: "s-02",
    created_at: hoursAgo(20.6),
    kind: "showing",
    name: "Priya Raman",
    email: "priya.raman@example.com",
    phone: "(347) 555-0118",
    details: { ...PARLOR, ...slotIn(2, "11:00 am"), booked_from: "open-house" },
    status: "new",
  },
  {
    ...base,
    id: "s-03",
    created_at: hoursAgo(20.9),
    kind: "open-house",
    name: "Priya Raman",
    email: "priya.raman@example.com",
    phone: "(347) 555-0118",
    details: { ...PARLOR, agent: "No", preapproved: "Yes", timeline: "Within 3 months" },
    status: "new",
  },
  {
    ...base,
    id: "s-04",
    created_at: hoursAgo(21.3),
    kind: "open-house",
    name: "Elena Kowalczyk",
    email: "elena.k@example.com",
    phone: null,
    details: {
      ...PARLOR,
      agent: "Yes: Dana Reyes",
      preapproved: "Not yet",
      timeline: "3 to 6 months",
    },
    status: "listing_sent",
    follow_up_at: dayFromNow(3),
    notes: "Sent the sheet Sunday night. Her agent may call about the back bedroom.",
  },
  {
    ...base,
    id: "s-05",
    created_at: hoursAgo(21.8),
    kind: "open-house",
    name: "Ines Ferreira",
    email: "ines.ferreira@example.com",
    phone: "(929) 555-0174",
    details: { ...PARLOR, agent: "No", preapproved: "Paying cash", timeline: "Within 3 months" },
    status: "new",
  },
  {
    ...base,
    id: "s-06",
    created_at: hoursAgo(22.2),
    kind: "open-house",
    name: "Grace Oyelaran",
    email: "grace.oye@example.com",
    phone: "(718) 555-0139",
    details: { ...PARLOR, agent: "No", preapproved: "Yes", timeline: "Within 3 months" },
    status: "showing_booked",
    notes: "Booked for Thursday evening. Wants to see the back rooms in daylight too.",
  },
  {
    ...base,
    id: "s-07",
    created_at: hoursAgo(22.6),
    kind: "open-house",
    name: "Hannah Feld",
    email: "hfeld@example.com",
    phone: null,
    details: { ...PARLOR, agent: "No", preapproved: "Not yet", timeline: "Just looking for now" },
    status: "not_now",
    notes: "Renting nearby, curious about prices. Check back in spring.",
  },
  {
    ...base,
    id: "s-08",
    created_at: hoursAgo(40),
    kind: "showing",
    name: "Leah Brandt",
    email: "leah.brandt@example.com",
    phone: "(347) 555-0190",
    details: { ...GARDEN, ...slotIn(-1, "6:30 pm"), booked_from: "website" },
    status: "showing_booked",
    source: "website",
  },
  {
    ...base,
    id: "s-09",
    created_at: hoursAgo(170),
    kind: "open-house",
    name: "Marisol Vega",
    email: "marisol.vega@example.com",
    phone: "(718) 555-0127",
    details: { ...GARDEN, agent: "No", preapproved: "Yes", timeline: "Within 3 months" },
    status: "talking_offers",
    follow_up_at: dayFromNow(0),
    notes: "Asked about the co-op board's financing rules. Sent the financials.",
  },
  {
    ...base,
    id: "s-10",
    created_at: hoursAgo(171),
    kind: "open-house",
    name: "Keiko Tanaka",
    email: "keiko.t@example.com",
    phone: null,
    details: { ...GARDEN, agent: "No", preapproved: "Not yet", timeline: "6 months or more" },
    status: "listing_sent",
    follow_up_at: dayFromNow(-1),
  },
  {
    ...base,
    id: "s-11",
    created_at: hoursAgo(172),
    kind: "open-house",
    name: "Ruth Abernathy",
    email: "ruth.abernathy@example.com",
    phone: "(929) 555-0102",
    details: { ...GARDEN, agent: "Yes", preapproved: "Yes", timeline: "3 to 6 months" },
    status: "new",
  },
];
