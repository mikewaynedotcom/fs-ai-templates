// SAMPLE EPISODES: placeholders to show the layout. Replace with your real episodes.
export type Episode = {
  n: number;
  title: string;
  guest: string;
  topic: string;
  minutes: number;
  summary: string;
};
export const TOPICS = [
  "All",
  "The leap",
  "Money",
  "Starting a business",
  "Going back to school",
  "Confidence",
] as const;
export const EPISODES: Episode[] = [
  {
    n: 12,
    title: "Sample episode: from nurse to landscape designer",
    guest: "Guest name",
    topic: "The leap",
    minutes: 48,
    summary:
      "Placeholder summary. Two sentences about the guest's turn and the one decision that made it real.",
  },
  {
    n: 11,
    title: "Sample episode: the money talk nobody had with us",
    guest: "Guest name",
    topic: "Money",
    minutes: 41,
    summary:
      "Placeholder summary. What a career change costs, and how to plan a runway you can live with.",
  },
  {
    n: 10,
    title: "Sample episode: opening a bakery at fifty-two",
    guest: "Guest name",
    topic: "Starting a business",
    minutes: 55,
    summary: "Placeholder summary. The first lease, the first hire and the first slow month.",
  },
  {
    n: 9,
    title: "Sample episode: back in a classroom at forty-six",
    guest: "Guest name",
    topic: "Going back to school",
    minutes: 39,
    summary: "Placeholder summary. Studying with teenagers at home and a full calendar.",
  },
  {
    n: 8,
    title: "Sample episode: when the doubt arrives on day ninety",
    guest: "Guest name",
    topic: "Confidence",
    minutes: 44,
    summary: "Placeholder summary. What to do with the voice that says you started too late.",
  },
  {
    n: 7,
    title: "Sample episode: leaving law for a pottery studio",
    guest: "Guest name",
    topic: "The leap",
    minutes: 51,
    summary: "Placeholder summary. Telling the family, and the year that followed.",
  },
];
