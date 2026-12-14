// PLACEHOLDER episodes. Replace with your real episode list.
export type Episode = { no: number; title: string; summary: string; topic: string; length: string };
export const TOPICS = ["Rest", "Work life", "Family", "Money", "Stories"] as const;
export const EPISODES: Episode[] = [
  {
    no: 12,
    title: "Sample episode: sleeping when the sun is up",
    summary:
      "Placeholder summary. Blackout curtains, a wind-down routine and the guilt of napping.",
    topic: "Rest",
    length: "38 min",
  },
  {
    no: 11,
    title: "Sample episode: the handoff report",
    summary: "Placeholder summary. What a good handoff sounds like and why it protects you.",
    topic: "Work life",
    length: "44 min",
  },
  {
    no: 10,
    title: "Sample episode: missing the school play",
    summary: "Placeholder summary. Parenting on a rotating schedule without the shame spiral.",
    topic: "Family",
    length: "41 min",
  },
  {
    no: 9,
    title: "Sample episode: night differential and your budget",
    summary: "Placeholder summary. Planning around shift pay that changes month to month.",
    topic: "Money",
    length: "35 min",
  },
  {
    no: 8,
    title: "Sample episode: a 3 a.m. story from the floor",
    summary: "Placeholder summary. A guest tells the shift she still thinks about.",
    topic: "Stories",
    length: "29 min",
  },
  {
    no: 7,
    title: "Sample episode: eating well at odd hours",
    summary: "Placeholder summary. Simple food that works at midnight.",
    topic: "Rest",
    length: "33 min",
  },
  {
    no: 6,
    title: "Sample episode: speaking up to a charge nurse",
    summary: "Placeholder summary. Finding the words when something feels unsafe.",
    topic: "Work life",
    length: "47 min",
  },
  {
    no: 5,
    title: "Sample episode: friendships on the opposite clock",
    summary: "Placeholder summary. Staying close to people who work days.",
    topic: "Family",
    length: "36 min",
  },
];
