import { hoursAgo, type Lead } from "@/lib/leads";

// Sample rows for demo mode only. Invented names, realistic requests, no reviews.
// The "photos" are drawn placeholders, clearly labeled as samples.

function samplePhoto(label: string, shade = "#e2dacb"): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
<defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke="#2f3b2c" stroke-opacity=".07" stroke-width="2"/></pattern></defs>
<rect width="800" height="600" fill="${shade}"/><rect width="800" height="600" fill="url(#h)"/>
<rect x="40" y="40" width="720" height="520" fill="none" stroke="#2f3b2c" stroke-opacity=".35" stroke-dasharray="8 8"/>
<text x="64" y="500" font-family="Georgia, serif" font-size="30" fill="#2f3b2c" fill-opacity=".75">Sample job photo</text>
<text x="64" y="536" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#2f3b2c" fill-opacity=".6">${label}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const inDays = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString();

const base = {
  kind: "estimate",
  pipeline: "sales",
  source: "website",
  notes: null as string | null,
  follow_up_at: null as string | null,
};

export const SAMPLE: Lead[] = [
  {
    ...base,
    id: "s-01",
    created_at: hoursAgo(24 * 19),
    name: "Renata Okafor",
    email: "renata.o@example.com",
    phone: "(718) 555-0187",
    message:
      "Galley kitchen on the parlor floor. Want to open it to the dining room if the wall allows. Keep the original window trim.",
    details: {
      project: "Kitchen",
      scope:
        "Galley kitchen on the parlor floor. Want to open it to the dining room if the wall allows. Keep the original window trim.",
      budget: "$60k to $120k",
      start: "In 3 to 6 months",
      address: "Bedford-Stuyvesant",
      contact_by: "Phone call",
      quote_sent_at: hoursAgo(24 * 11),
      quote_amount: "$84,600",
    },
    photos: [
      samplePhoto("kitchen, looking toward the window"),
      samplePhoto("wall to the dining room", "#ddd2bf"),
    ],
    status: "following_up",
    follow_up_at: inDays(-1),
    notes:
      "Left a voicemail on the 2nd. She wanted to check the beam question with her engineer first.",
  },
  {
    ...base,
    id: "s-02",
    created_at: hoursAgo(24 * 22),
    name: "Priya Raman",
    email: "priya.raman@example.com",
    phone: null,
    message:
      "Cracked plaster in the parlor and stair hall, some of the crown molding is missing. Old house, want it done carefully.",
    details: {
      project: "Brownstone restoration",
      scope:
        "Cracked plaster in the parlor and stair hall, some of the crown molding is missing. Old house, want it done carefully.",
      budget: "$25k to $60k",
      start: "Later this year",
      address: "Fort Greene",
      contact_by: "Email",
      quote_sent_at: hoursAgo(24 * 14),
      quote_amount: "$38,900",
    },
    photos: [
      samplePhoto("stair hall plaster cracks"),
      samplePhoto("missing crown section", "#ddd2bf"),
      samplePhoto("parlor ceiling"),
    ],
    status: "following_up",
    follow_up_at: inDays(0),
    notes:
      "Sent the molding profile options by email. Asked whether to phase the stair hall into spring.",
  },
  {
    ...base,
    id: "s-03",
    created_at: hoursAgo(24 * 12),
    name: "Mei Lin",
    email: "mei.lin@example.com",
    phone: "(347) 555-0119",
    message:
      "Top floor bathroom. Leaking around the tub, tile is coming loose. Would like a walk-in shower instead.",
    details: {
      project: "Bathroom",
      scope:
        "Top floor bathroom. Leaking around the tub, tile is coming loose. Would like a walk-in shower instead.",
      budget: "$25k to $60k",
      start: "As soon as possible",
      address: "Park Slope",
      contact_by: "Text message",
      quote_sent_at: hoursAgo(24 * 6),
      quote_amount: "$41,250",
    },
    photos: [samplePhoto("tub surround"), samplePhoto("ceiling below the bath", "#ddd2bf")],
    status: "quote_sent",
  },
  {
    ...base,
    id: "s-04",
    created_at: hoursAgo(24 * 9),
    name: "Tomasz Wierzbicki",
    email: null,
    phone: "(718) 555-0163",
    message: "Basement gets damp after heavy rain. Want a dry room for an office and laundry.",
    details: {
      project: "Basement",
      scope: "Basement gets damp after heavy rain. Want a dry room for an office and laundry.",
      budget: "$25k to $60k",
      start: "In 1 to 3 months",
      address: "Greenpoint",
      contact_by: "Phone call",
      quote_sent_at: hoursAgo(24 * 3),
      quote_amount: "$46,800",
    },
    photos: [samplePhoto("front wall, efflorescence")],
    status: "quote_sent",
  },
  {
    ...base,
    id: "s-05",
    created_at: hoursAgo(5),
    name: "Alicia Ferreira",
    email: "alicia.ferreira@example.com",
    phone: "(929) 555-0144",
    message:
      "Original oak floors on two floors, scratched and gray in spots. One area near the radiator is soft.",
    details: {
      project: "Flooring",
      scope:
        "Original oak floors on two floors, scratched and gray in spots. One area near the radiator is soft.",
      budget: "Under $25k",
      start: "In 1 to 3 months",
      address: "Crown Heights",
      contact_by: "Email",
    },
    photos: [
      samplePhoto("living room floor"),
      samplePhoto("soft spot by radiator", "#ddd2bf"),
      samplePhoto("stair landing"),
    ],
    status: "new",
  },
  {
    ...base,
    id: "s-06",
    created_at: hoursAgo(26),
    name: "Jordan Ellis",
    email: "jordan.ellis@example.com",
    phone: null,
    message: "Small half bath under the stairs. New toilet, sink and tile, maybe a pocket door.",
    details: {
      project: "Bathroom",
      scope: "Small half bath under the stairs. New toilet, sink and tile, maybe a pocket door.",
      budget: "Under $25k",
      start: "Just planning for now",
      address: "Prospect Lefferts Gardens",
      contact_by: "Email",
    },
    photos: [samplePhoto("half bath doorway"), samplePhoto("existing sink", "#ddd2bf")],
    status: "new",
  },
  {
    ...base,
    id: "s-07",
    created_at: hoursAgo(50),
    name: "Samira Haddad",
    email: "samira.h@example.com",
    phone: "(718) 555-0175",
    message:
      "Front door sticks and lets in drafts. Stoop railing is loose. Not sure who to call for this.",
    details: {
      project: "Other",
      scope:
        "Front door sticks and lets in drafts. Stoop railing is loose. Not sure who to call for this.",
      budget: "Not sure yet",
      start: "As soon as possible",
      address: "Clinton Hill",
      contact_by: "Phone call",
    },
    photos: [],
    status: "new",
  },
  {
    ...base,
    id: "s-08",
    created_at: hoursAgo(24 * 6),
    name: "Hannah Brooks",
    email: "hannah.brooks@example.com",
    phone: "(347) 555-0108",
    message: "Kitchen in a co-op. Board approval needed. New cabinets and counters, same layout.",
    details: {
      project: "Kitchen",
      scope: "Kitchen in a co-op. Board approval needed. New cabinets and counters, same layout.",
      budget: "$25k to $60k",
      start: "In 3 to 6 months",
      address: "Windsor Terrace",
      contact_by: "Email",
    },
    photos: [samplePhoto("kitchen, existing cabinets")],
    status: "site_visit",
    follow_up_at: inDays(2),
    notes: "Site visit Thursday 10am. Bring the co-op alteration agreement checklist.",
  },
  {
    ...base,
    id: "s-09",
    created_at: hoursAgo(24 * 40),
    name: "Grace Whitfield",
    email: "grace.w@example.com",
    phone: "(718) 555-0131",
    message: "Garden floor kitchen, full renovation.",
    details: {
      project: "Kitchen",
      scope: "Garden floor kitchen, full renovation.",
      budget: "$60k to $120k",
      start: "In 1 to 3 months",
      address: "Bedford-Stuyvesant",
      contact_by: "Phone call",
      quote_sent_at: hoursAgo(24 * 30),
      quote_amount: "$92,300",
    },
    photos: [samplePhoto("garden floor kitchen")],
    status: "won",
    notes: "Signed. Demo starts the 6th.",
  },
  {
    ...base,
    id: "s-10",
    created_at: hoursAgo(24 * 35),
    name: "Oluwaseun Adeyemi",
    email: "o.adeyemi@example.com",
    phone: null,
    message: "Primary bath, double vanity, curbless shower.",
    details: {
      project: "Bathroom",
      scope: "Primary bath, double vanity, curbless shower.",
      budget: "$25k to $60k",
      start: "As soon as possible",
      address: "Ditmas Park",
      contact_by: "Email",
      quote_sent_at: hoursAgo(24 * 27),
      quote_amount: "$52,700",
    },
    photos: [],
    status: "lost",
    notes: "Went with a lower bid. Said they'd keep us in mind for the kitchen.",
  },
];
