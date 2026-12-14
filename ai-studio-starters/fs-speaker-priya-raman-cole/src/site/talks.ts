// EDIT: the talks. Each segment is [start time, what happens]. Total is the talk length in minutes.
export type Talk = {
  slug: string;
  title: string;
  promise: string;
  forWho: string;
  formats: string;
  total: number;
  segments: [string, string][];
};

export const TALKS: Talk[] = [
  {
    slug: "the-quiet-shift",
    title: "The Quiet Shift",
    promise:
      "What AI is already changing in your week, and the three habits that keep you ahead of it.",
    forWho: "Conference openers, all-hands, women's leadership summits",
    formats: "Keynote, 45 or 60 minutes. Virtual keynote.",
    total: 45,
    segments: [
      ["00:00", "Opening story: one ordinary Tuesday, timed by AI"],
      ["06:30", "Where the work is moving, role by role"],
      ["18:00", "Live demo: a real task, start to finish"],
      ["31:00", "The habits that hold their value"],
      ["40:00", "Questions from the room"],
    ],
  },
  {
    slug: "seat-at-the-model",
    title: "A Seat at the Model",
    promise:
      "Why women leaders belong in the room where AI decisions get made, and how to get there this quarter.",
    forWho: "Leadership programs, ERGs, board and executive retreats",
    formats: "Keynote, 50 minutes. Fireside chat.",
    total: 50,
    segments: [
      ["00:00", "Who is choosing the tools your team uses"],
      ["12:30", "The decisions that shape careers for a decade"],
      ["25:00", "A one-page AI brief any leader can write"],
      ["38:00", "Your first ask, rehearsed in the room"],
      ["45:00", "Questions"],
    ],
  },
  {
    slug: "the-ai-working-session",
    title: "The AI Working Session",
    promise:
      "A hands-on half day where every attendee leaves with three tasks handed to AI and checked.",
    forWho: "Teams of 15 to 60, operations and client service groups",
    formats: "Workshop, 3 hours in person or 2 x 90 minutes virtual",
    total: 180,
    segments: [
      ["00:00", "Set up: one shared prompt sheet per table"],
      ["20:00", "Round one: email and meeting notes"],
      ["65:00", "Round two: reports and first drafts"],
      ["110:00", "Round three: checking AI's work"],
      ["150:00", "Team playbook and next steps"],
    ],
  },
  {
    slug: "careers-after-the-copilot",
    title: "Careers After the Copilot",
    promise:
      "A calm, honest look at which skills grow in value, for people planning the next five years of their work.",
    forWho: "Professional associations, alumni events, career weeks",
    formats: "Keynote, 40 minutes. Virtual session, 30 minutes.",
    total: 40,
    segments: [
      ["00:00", "The question everyone is quietly asking"],
      ["08:00", "Skills that rise, skills that flatten"],
      ["21:00", "Three careers, before and after"],
      ["31:00", "Your five-year sketch, on one card"],
    ],
  },
];

export const toMin = (t: string) => {
  const [m, s] = t.split(":").map(Number);
  return (m ?? 0) + (s ?? 0) / 60;
};
