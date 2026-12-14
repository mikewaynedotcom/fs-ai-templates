// PLACEHOLDER episodes. Replace with your real episode list.
export type Episode = { no: number; title: string; summary: string; topic: string; length: string };

export const TOPICS = ["All", "Spending", "Saving", "Debt", "Family", "Investing"] as const;

export const EPISODES: Episode[] = [
  {
    no: 12,
    title: "Sample episode: the money talk you keep postponing",
    summary: "Placeholder summary. Write two plain sentences on what a listener will take away.",
    topic: "Family",
    length: "38 min",
  },
  {
    no: 11,
    title: "Sample episode: a spending plan that feels kind",
    summary: "Placeholder summary. Describe the one idea this conversation turns on.",
    topic: "Spending",
    length: "42 min",
  },
  {
    no: 10,
    title: "Sample episode: paying down a balance without panic",
    summary: "Placeholder summary. Name the guest and her area of work if there is one.",
    topic: "Debt",
    length: "35 min",
  },
  {
    no: 9,
    title: "Sample episode: your first index fund, slowly",
    summary: "Placeholder summary. Keep it to what the episode covers.",
    topic: "Investing",
    length: "47 min",
  },
  {
    no: 8,
    title: "Sample episode: an emergency fund you can live with",
    summary: "Placeholder summary. A short note on why this matters.",
    topic: "Saving",
    length: "31 min",
  },
  {
    no: 7,
    title: "Sample episode: splitting costs in a partnership",
    summary: "Placeholder summary. Replace with your own description.",
    topic: "Family",
    length: "44 min",
  },
  {
    no: 6,
    title: "Sample episode: the monthly money date",
    summary: "Placeholder summary. Replace with your own description.",
    topic: "Spending",
    length: "29 min",
  },
  {
    no: 5,
    title: "Sample episode: retirement accounts in plain words",
    summary: "Placeholder summary. Replace with your own description.",
    topic: "Investing",
    length: "51 min",
  },
];

export const pad = (n: number) => String(n).padStart(3, "0");
