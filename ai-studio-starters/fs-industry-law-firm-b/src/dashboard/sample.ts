// Sample inquiries shown in demo mode only (clearly labeled "Sample data" on the dashboard).
// Invented names and situations. Replace or delete freely.
import { hoursAgo, type Lead } from "@/lib/leads";

const inDays = (d: number) => {
  const t = new Date(Date.now() + d * 86400_000);
  return t.toISOString().slice(0, 10);
};

const row = (
  id: string,
  hours: number,
  name: string,
  practiceArea: string,
  message: string,
  extra: {
    deadline?: string;
    urgency: string;
    bestTime: string;
    phone?: string;
    email?: string;
    status?: string;
    notes?: string;
    follow?: string | null;
  },
): Lead => ({
  id,
  created_at: hoursAgo(hours),
  kind: "consultation",
  pipeline: "sales",
  name,
  phone: extra.phone ?? null,
  email: extra.email ?? null,
  message,
  details: {
    practiceArea,
    deadline: extra.deadline ?? "",
    urgency: extra.urgency,
    bestTime: extra.bestTime,
  },
  photos: [],
  status: extra.status ?? "new",
  follow_up_at: extra.follow ?? null,
  notes: extra.notes ?? null,
  source: "website",
});

export const SAMPLE: Lead[] = [
  row(
    "s-01",
    31,
    "Renata Okafor",
    "housing",
    "Got papers from my landlord saying I owe two months. I paid one of them by money order and have the receipt. There is a court date on the papers.",
    {
      deadline: inDays(6),
      urgency: "this-week",
      bestTime: "morning",
      phone: "(718) 555-0187",
    },
  ),
  row(
    "s-02",
    27,
    "Daniel Ferreira",
    "closings",
    "Buying a co-op in Ditmas Park. The seller's attorney sent a contract and our broker wants it signed this week. Need someone to review it.",
    {
      deadline: inDays(24),
      urgency: "this-week",
      bestTime: "midday",
      phone: "(347) 555-0119",
      email: "dferreira@example.com",
    },
  ),
  row(
    "s-03",
    19,
    "Mei Lin Zhao",
    "estates",
    "My mother passed in March and left a will. My brother and I are named. We don't know if we need to go to Surrogate's Court for her apartment.",
    {
      urgency: "this-month",
      bestTime: "evening",
      email: "meilin.zhao@example.com",
    },
  ),
  row(
    "s-04",
    9,
    "Abena Mensah",
    "immigration",
    "My green card expires in four months. I also want to ask about applying for citizenship instead. Prefer to talk after work.",
    {
      urgency: "planning",
      bestTime: "evening",
      phone: "(929) 555-0164",
    },
  ),
  row(
    "s-05",
    5,
    "Lucia Herrera",
    "family",
    "Separated for a year, want to file for an uncontested divorce. We have one daughter and mostly agree on custody.",
    {
      urgency: "this-month",
      bestTime: "afternoon",
      phone: "(718) 555-0102",
      email: "lucia.h@example.com",
    },
  ),
  row(
    "s-06",
    2,
    "Tamar Weiss",
    "business",
    "Opening a ceramics studio with a friend. We want an LLC and something in writing about who owns what. Lease signing soon.",
    {
      deadline: inDays(17),
      urgency: "this-month",
      bestTime: "morning",
      email: "tamar@example.com",
    },
  ),
  row(
    "s-07",
    1,
    "Grace Adeyemi",
    "family",
    "Ex is asking to change the visitation schedule and filed something in family court. The hearing date is on the letter.",
    {
      deadline: inDays(3),
      urgency: "this-week",
      bestTime: "midday",
      phone: "(347) 555-0141",
    },
  ),
  row(
    "s-08",
    44,
    "Paul Nguyen",
    "estates",
    "Want to make wills for me and my wife and name a guardian for our two kids.",
    {
      urgency: "planning",
      bestTime: "afternoon",
      phone: "(718) 555-0175",
      status: "called",
      notes: "Left a voicemail Tuesday. Try again in the afternoon.",
      follow: inDays(1),
    },
  ),
  row(
    "s-09",
    70,
    "Sofia Romano",
    "closings",
    "Selling my late aunt's house in Bay Ridge. Estate is already settled. Buyer has a lender lined up.",
    {
      deadline: inDays(40),
      urgency: "this-month",
      bestTime: "morning",
      email: "sromano@example.com",
      status: "booked",
      notes:
        "Consultation booked for Thursday 10am, in office. Asked her to bring letters testamentary.",
      follow: inDays(3),
    },
  ),
  row(
    "s-10",
    120,
    "Hannah Brooks",
    "housing",
    "Small landlord, two-family house. Tenant upstairs stopped paying rent in the summer.",
    {
      urgency: "this-month",
      bestTime: "evening",
      phone: "(917) 555-0133",
      status: "retained",
      notes: "Engagement letter signed. Opened file.",
    },
  ),
  row("s-11", 96, "Ines Duarte", "business", "Question about a trademark for my bakery name.", {
    urgency: "planning",
    bestTime: "midday",
    email: "ines.d@example.com",
    status: "referred",
    notes: "Trademark work is outside our practice. Referred to an IP attorney.",
  }),
];
