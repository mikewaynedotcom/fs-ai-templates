// The six-question assessment, its scoring, the four quadrants and the four services.
// Shared by the public site and the staff dashboard.
// EDIT: questions, answers, quadrant reads and service names all live here.

export type Topic = "Growth" | "Demand" | "Operations" | "Team" | "Cash" | "Focus";
export type Axis = "direction" | "footing";

export type Question = {
  id: string;
  topic: Topic;
  axis: Axis;
  prompt: string;
  options: string[]; // ordered from shakiest (0) to strongest (3)
};

export const QUESTIONS: Question[] = [
  {
    id: "growth",
    topic: "Growth",
    axis: "direction",
    prompt: "Over the last twelve months, revenue has…",
    options: [
      "Gone down, and I'm not sure why",
      "Stayed about flat",
      "Grown, but unevenly",
      "Grown steadily, and I know what drove it",
    ],
  },
  {
    id: "demand",
    topic: "Demand",
    axis: "direction",
    prompt: "Where does most of your new work come from?",
    options: [
      "Honestly, I couldn't say",
      "Referrals, when they happen",
      "A few channels we look after",
      "A channel we can turn up or down on purpose",
    ],
  },
  {
    id: "operations",
    topic: "Operations",
    axis: "footing",
    prompt: "If you took two weeks off, the business would…",
    options: [
      "Stop, more or less",
      "Limp along, with a lot of calls to me",
      "Run, with a short pile waiting for me",
      "Run fine. People know what to do",
    ],
  },
  {
    id: "team",
    topic: "Team",
    axis: "footing",
    prompt: "When a decision needs making, who usually makes it?",
    options: [
      "Me, almost every time",
      "Me, after someone brings it to me",
      "Two or three trusted people, within limits",
      "Whoever is closest to it, and they know their limits",
    ],
  },
  {
    id: "cash",
    topic: "Cash",
    axis: "footing",
    prompt: "How far ahead can you see your cash?",
    options: [
      "A few days, if I check the bank",
      "About a month",
      "About a quarter",
      "Six months or more, written down",
    ],
  },
  {
    id: "focus",
    topic: "Focus",
    axis: "direction",
    prompt: "How many priorities is the business working on right now?",
    options: ["Too many to count", "Six or seven, all urgent", "Three or four", "One or two, and the team could name them"],
  },
];

export type QuadrantKey = "stretched" | "drifting" | "outrunning" | "compounding";
export type ServiceName = "Operations reset" | "Growth planning" | "Leadership and team" | "Pricing and offers";

export const QUADRANTS: Record<
  QuadrantKey,
  { label: string; service: ServiceName; read: string; short: string }
> = {
  stretched: {
    label: "Stretched thin",
    service: "Leadership and team",
    short: "Owner carrying most of it; direction fuzzy.",
    read:
      "You are carrying most of the business yourself, and the direction feels fuzzy because there is no room left to think about it. This is common and it is fixable. The first move is usually people: who decides what, and what comes off your plate.",
  },
  drifting: {
    label: "Steady, but drifting",
    service: "Growth planning",
    short: "Sound base; no clear picture of what's next.",
    read:
      "The base is sound. Work gets done and cash is fine. What's missing is a clear picture of where the next two years go, so effort spreads across too many small bets. A plan you can explain in one page would change a lot.",
  },
  outrunning: {
    label: "Outrunning the base",
    service: "Operations reset",
    short: "Clear direction; operations haven't kept up.",
    read:
      "You know where you're headed and the demand is there. The way work gets done hasn't kept up, so growth arrives as stress before it arrives as profit. Steadying the routines underneath will make the next stretch feel lighter.",
  },
  compounding: {
    label: "Ready to compound",
    service: "Pricing and offers",
    short: "Clear direction and a solid base.",
    read:
      "Direction is clear and the base holds. At this stage the biggest lever is usually what you sell and what you charge for it. Small changes to your offers tend to show up quickly here.",
  },
};

export const SERVICES: { name: ServiceName; line: string; body: string; length: string }[] = [
  // EDIT: service descriptions and typical length
  {
    name: "Operations reset",
    line: "For businesses that grew faster than their routines.",
    body:
      "We map how work actually moves through the business, find the three or four places it gets stuck, and rebuild those with your team. You end with written routines people use, and fewer questions landing on you.",
    length: "Usually six to eight weeks",
  },
  {
    name: "Growth planning",
    line: "For a steady business that has lost its sense of direction.",
    body:
      "We look at where your best work and best margins come from, then agree on where the next two years should go. You leave with a one-page plan, the numbers behind it, and a short list of what to stop.",
    length: "Usually four to six weeks",
  },
  {
    name: "Leadership and team",
    line: "For owners who are the answer to every question.",
    body:
      "We sort out who decides what, set up a simple weekly rhythm, and coach the two or three people who should be carrying more. The aim is a business that can run for two weeks without you.",
    length: "Usually three months, with light check-ins after",
  },
  {
    name: "Pricing and offers",
    line: "For a business with a solid base, ready to earn more from it.",
    body:
      "We review what you sell, who buys it and what it costs you to deliver, then reshape your offers and prices with you. We test changes with a few real customers before anything goes wide.",
    length: "Usually four weeks",
  },
];

export type Answer = { id: string; topic: Topic; question: string; answer: string; value: number };
export type Scores = { direction: number; footing: number }; // 0 to 100

export function scoreAnswers(values: number[]): { answers: Answer[]; scores: Scores; quadrant: QuadrantKey } {
  const answers: Answer[] = QUESTIONS.map((q, i) => ({
    id: q.id,
    topic: q.topic,
    question: q.prompt,
    answer: q.options[values[i] ?? 0] ?? "",
    value: values[i] ?? 0,
  }));
  const sum = (axis: Axis) => answers.filter((_a, i) => QUESTIONS[i]?.axis === axis).reduce((t, a) => t + a.value, 0);
  const d = sum("direction");
  const f = sum("footing");
  const scores = { direction: Math.round((d / 9) * 100), footing: Math.round((f / 9) * 100) };
  const quadrant = quadrantFor(scores);
  return { answers, scores, quadrant };
}

export function quadrantFor(s: Scores): QuadrantKey {
  const clear = s.direction > 50;
  const solid = s.footing > 50;
  if (clear && solid) return "compounding";
  if (clear) return "outrunning";
  if (solid) return "drifting";
  return "stretched";
}

export function weakestTopic(answers: Answer[]): Topic | null {
  const [head, ...rest] = answers;
  if (!head) return null;
  return rest.reduce((min, a) => (a.value < min.value ? a : min), head).topic;
}

export const CALL_WINDOWS = ["Morning, 9 to 12", "Midday, 12 to 2", "Afternoon, 2 to 5"] as const;

/** The next `count` weekdays after today, as local YYYY-MM-DD strings. */
export function upcomingWeekdays(count = 10, from = new Date()): string[] {
  const out: string[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) out.push(isoDay(d));
  }
  return out;
}

export function isoDay(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function parseDay(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y ?? 2000, (m ?? 1) - 1, d ?? 1);
}

export function formatDay(iso: string, style: "short" | "long" = "short") {
  if (!iso) return "";
  const d = parseDay(iso);
  return d.toLocaleDateString("en-US", {
    weekday: style === "long" ? "long" : "short",
    month: style === "long" ? "long" : "short",
    day: "numeric",
  });
}
