// PLACEHOLDER episodes. Replace with your real episode titles, dates and links.
export type Episode = { n: number; title: string; topic: string; minutes: number; summary: string };
export const TOPICS = ["All", "Rest", "Prayer", "Seasons", "Scripture"] as const;
export const EPISODES: Episode[] = [
  {
    n: 6,
    title: "Sample episode: The Sabbath you keep on a Tuesday",
    topic: "Rest",
    minutes: 32,
    summary: "A placeholder summary. Describe what this episode helps a listener do or feel.",
  },
  {
    n: 5,
    title: "Sample episode: Praying when you have nothing left",
    topic: "Prayer",
    minutes: 28,
    summary: "A placeholder summary. Two sentences about the conversation and who it is for.",
  },
  {
    n: 4,
    title: "Sample episode: Winter is a season too",
    topic: "Seasons",
    minutes: 35,
    summary: "A placeholder summary. Replace with your own episode notes.",
  },
  {
    n: 3,
    title: "Sample episode: Reading Psalm 23 slowly",
    topic: "Scripture",
    minutes: 24,
    summary: "A placeholder summary. Keep it short and plain.",
  },
  {
    n: 2,
    title: "Sample episode: Rest without earning it",
    topic: "Rest",
    minutes: 30,
    summary: "A placeholder summary. Describe the main idea in your own voice.",
  },
  {
    n: 1,
    title: "Sample episode: Why this show exists",
    topic: "Seasons",
    minutes: 18,
    summary: "A placeholder summary for your first episode.",
  },
];
