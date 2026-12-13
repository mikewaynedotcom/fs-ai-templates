// Sample requests for demo mode only. Invented people and cars, shown with a "Sample data" label.
// EDIT: replace or remove once the shop is live (real requests come from the site's form).
import { hoursAgo, type Lead } from "@/lib/leads";

const dayAt = (offsetDays: number, hour = 9) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

type Row = {
  id: string;
  h: number;
  name: string;
  phone?: string;
  email?: string;
  year: string;
  make: string;
  model: string;
  mileage: string;
  services: string[];
  symptoms: string;
  dropOff: string;
  preferredDay: string;
  status: string;
  follow?: string | null;
  notes?: string | null;
};

const rows: Row[] = [
  {
    id: "s1d4wh7k",
    h: 11,
    name: "Dana Whitfield",
    phone: "(718) 555-0188",
    year: "2014",
    make: "Honda",
    model: "CR-V",
    mileage: "98400",
    services: ["Brakes", "Strange noise"],
    symptoms:
      "Grinding from the front right when I stop. Worse first thing in the morning. Started about a week ago.",
    dropOff: "Leave car and key overnight",
    preferredDay: "First opening you have",
    status: "new",
  },
  {
    id: "s2mo8rt3",
    h: 9.5,
    name: "Marisol Ortega",
    phone: "(347) 555-0123",
    email: "marisol.o@example.com",
    year: "2011",
    make: "Subaru",
    model: "Outback",
    mileage: "142000",
    services: ["Check engine light"],
    symptoms:
      "Light came on yesterday on the BQE. It's steady, not flashing. Car drives the same. I checked the gas cap.",
    dropOff: "Drop off at 9:00 am",
    preferredDay: "Tuesday",
    status: "new",
  },
  {
    id: "s3kb2nq9",
    h: 7,
    name: "Keisha Brown",
    phone: "(929) 555-0167",
    year: "2016",
    make: "Nissan",
    model: "Rogue",
    mileage: "77500",
    services: ["AC / heat"],
    symptoms:
      "Heat blows cold at red lights and warms up a little once I'm moving. Need it fixed before my kids' early pickups.",
    dropOff: "Leave car and key overnight",
    preferredDay: "First opening you have",
    status: "new",
  },
  {
    id: "s4pr6vz1",
    h: 4,
    name: "Priya Raman",
    email: "priya.raman@example.com",
    phone: "(718) 555-0109",
    year: "2019",
    make: "Toyota",
    model: "Camry",
    mileage: "41200",
    services: ["Oil change", "Inspection"],
    symptoms:
      "Inspection sticker runs out at the end of the month. Oil light reminder came on too.",
    dropOff: "Wait at the shop",
    preferredDay: "Saturday",
    status: "new",
  },
  {
    id: "s5hf3jx8",
    h: 1.5,
    name: "Hannah Feld",
    email: "hfeld@example.com",
    year: "2020",
    make: "Hyundai",
    model: "Elantra",
    mileage: "28900",
    services: ["Tires"],
    symptoms:
      "Slow leak in the rear left tire. I've been filling it at the gas station every few days.",
    dropOff: "Drop off at 8:00 am",
    preferredDay: "Monday",
    status: "new",
  },
  {
    id: "s6ap5cw2",
    h: 30,
    name: "Ana Lucía Paredes",
    phone: "(347) 555-0141",
    year: "2008",
    make: "Honda",
    model: "Fit",
    mileage: "156300",
    services: ["Strange noise", "Other: rear wiper stopped working"],
    symptoms: "Rattle from underneath on bumpy streets, mostly on the passenger side.",
    dropOff: "Wait at the shop",
    preferredDay: "Wednesday",
    status: "called",
    follow: dayAt(0, 12),
    notes: "Left a voicemail at 9:10. Texted back: free after 12. Try again then.",
  },
  {
    id: "s7go4dm6",
    h: 52,
    name: "Grace Okafor",
    phone: "(718) 555-0176",
    email: "grace.okafor@example.com",
    year: "2017",
    make: "Ford",
    model: "Escape",
    mileage: "64000",
    services: ["Brakes"],
    symptoms: "Squeal when braking at low speed. No grinding.",
    dropOff: "Leave car and key overnight",
    preferredDay: "First opening you have",
    status: "estimate",
    follow: dayAt(0, 10),
    notes:
      "Front pads at 3 mm, rotors within spec. Sent estimate for front pads and labor. Waiting on the OK.",
  },
  {
    id: "s8lm1ty4",
    h: 27,
    name: "Lauren Mitchell",
    email: "lauren.m@example.com",
    phone: "(917) 555-0152",
    year: "2015",
    make: "Mazda",
    model: "3",
    mileage: "88200",
    services: ["Oil change", "Tires"],
    symptoms: "Due for oil. Tires look worn on the inside edge.",
    dropOff: "Drop off at 10:00 am",
    preferredDay: "Thursday",
    status: "appointment",
    follow: dayAt(1, 10),
    notes: "Booked Thursday 10 am. Check alignment while it's up.",
  },
  {
    id: "s9tr7sn5",
    h: 49,
    name: "Rosa Delgado",
    phone: "(718) 555-0135",
    year: "2013",
    make: "Toyota",
    model: "Sienna",
    mileage: "171000",
    services: ["Check engine light", "Inspection"],
    symptoms:
      "Check engine light on for a month. Needs inspection, so I know it has to be fixed first.",
    dropOff: "Leave car and key overnight",
    preferredDay: "First opening you have",
    status: "in-shop",
    notes: "Code P0420. Testing the oxygen sensors before we quote a catalytic converter.",
  },
  {
    id: "s0jc9ke2",
    h: 120,
    name: "Joy Chen",
    email: "joy.chen@example.com",
    year: "2018",
    make: "Kia",
    model: "Soul",
    mileage: "52000",
    services: ["AC / heat"],
    symptoms: "AC blows warm on hot days.",
    dropOff: "Wait at the shop",
    preferredDay: "Friday",
    status: "done",
    notes: "Recharged AC, dye test showed no leak. Asked Joy to come back if it blows warm again.",
  },
];

export const SAMPLE: Lead[] = rows.map((r) => ({
  id: r.id,
  created_at: hoursAgo(r.h),
  kind: "service-request",
  pipeline: "service",
  name: r.name,
  email: r.email ?? null,
  phone: r.phone ?? null,
  message: r.symptoms,
  details: {
    year: r.year,
    make: r.make,
    model: r.model,
    mileage: r.mileage,
    services: r.services,
    symptoms: r.symptoms,
    dropOff: r.dropOff,
    preferredDay: r.preferredDay,
  },
  photos: [],
  status: r.status,
  follow_up_at: r.follow ?? null,
  notes: r.notes ?? null,
  source: "website",
}));
