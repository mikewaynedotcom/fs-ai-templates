// Sample bookings shown in demo mode only (marked "Sample data" in the dashboard).
// Invented names and requests that look like real salon bookings. Not testimonials.
import { hoursAgo, type Lead } from "@/lib/leads";
import { isoDay } from "@/site/menu";

const day = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return isoDay(d);
};

const row = (
  id: string,
  createdHoursAgo: number,
  name: string,
  contact: { phone?: string; email?: string },
  d: {
    service: string;
    stylist: string;
    date: string;
    time: string;
    reminder: "text" | "email";
    source: string;
  },
  status: string,
  extra: Partial<Lead> = {},
): Lead => ({
  id,
  created_at: hoursAgo(createdHoursAgo),
  kind: "booking",
  pipeline: "appointments",
  name,
  phone: contact.phone ?? null,
  email: contact.email ?? null,
  message: null,
  details: d,
  photos: [],
  status,
  follow_up_at: null,
  notes: null,
  source: d.source,
  ...extra,
});

export const SAMPLE: Lead[] = [
  row(
    "s-01",
    50,
    "Danielle Okafor",
    { phone: "(718) 555-0167" },
    {
      service: "Wash and go",
      stylist: "Nadia",
      date: day(0),
      time: "10:00 AM",
      reminder: "text",
      source: "Instagram",
    },
    "reminder_sent",
  ),
  row(
    "s-02",
    74,
    "Priya Raman",
    { email: "priya.r@example.com" },
    {
      service: "Gel manicure",
      stylist: "Yolanda",
      date: day(0),
      time: "11:30 AM",
      reminder: "email",
      source: "Instagram",
    },
    "reminder_sent",
  ),
  row(
    "s-03",
    30,
    "Marisol Vega",
    { phone: "(347) 555-0118" },
    {
      service: "Silk press",
      stylist: "Bea",
      date: day(0),
      time: "1:00 PM",
      reminder: "text",
      source: "A friend told me",
    },
    "booked",
    {
      notes: "First visit. Asked about heat protection for fine ends.",
    },
  ),
  row(
    "s-04",
    96,
    "Tasha Greene",
    { phone: "(929) 555-0144" },
    {
      service: "Twists and braids",
      stylist: "First available",
      date: day(0),
      time: "2:30 PM",
      reminder: "text",
      source: "Rebooking link",
    },
    "reminder_sent",
    {
      notes: "Wants mid-back length. Bring her own hair? Confirmed no.",
    },
  ),
  row(
    "s-05",
    20,
    "Hannah Weiss",
    { phone: "(718) 555-0109", email: "hweiss@example.com" },
    {
      service: "Pedicure",
      stylist: "Yolanda",
      date: day(0),
      time: "5:30 PM",
      reminder: "text",
      source: "Walking by",
    },
    "booked",
  ),
  row(
    "s-06",
    6,
    "Keisha Morgan",
    { phone: "(347) 555-0183" },
    {
      service: "Color and gloss",
      stylist: "Nadia",
      date: day(1),
      time: "11:30 AM",
      reminder: "text",
      source: "Instagram",
    },
    "booked",
  ),
  row(
    "s-07",
    12,
    "Lena Kowalski",
    { email: "lena.k@example.com" },
    {
      service: "Cut and shape",
      stylist: "Bea",
      date: day(1),
      time: "4:00 PM",
      reminder: "email",
      source: "Google",
    },
    "booked",
  ),
  row(
    "s-08",
    220,
    "Aaliyah Brooks",
    { phone: "(718) 555-0126" },
    {
      service: "Silk press",
      stylist: "Bea",
      date: day(-2),
      time: "10:00 AM",
      reminder: "text",
      source: "Instagram",
    },
    "visited",
  ),
  row(
    "s-09",
    260,
    "Rosa Delgado",
    { phone: "(646) 555-0172" },
    {
      service: "Gel manicure",
      stylist: "Yolanda",
      date: day(-4),
      time: "2:30 PM",
      reminder: "text",
      source: "A friend told me",
    },
    "visited",
    {
      notes: "Loved the saffron gel. Usually comes every three weeks.",
    },
  ),
  row(
    "s-10",
    300,
    "Monique Charles",
    { phone: "(929) 555-0151" },
    {
      service: "Wash and go",
      stylist: "Nadia",
      date: day(-6),
      time: "1:00 PM",
      reminder: "text",
      source: "Instagram",
    },
    "rebook_sent",
    {
      follow_up_at: new Date(Date.now() + 24 * 3600_000).toISOString(),
    },
  ),
  row(
    "s-11",
    420,
    "Grace Liu",
    { email: "grace.liu@example.com" },
    {
      service: "Classic manicure",
      stylist: "Yolanda",
      date: day(-9),
      time: "11:30 AM",
      reminder: "email",
      source: "Google",
    },
    "rebooked",
  ),
  row(
    "s-12",
    200,
    "Simone Batiste",
    { phone: "(347) 555-0190" },
    {
      service: "Cut and shape",
      stylist: "First available",
      date: day(-1),
      time: "4:00 PM",
      reminder: "text",
      source: "Instagram",
    },
    "no_show",
  ),
];
