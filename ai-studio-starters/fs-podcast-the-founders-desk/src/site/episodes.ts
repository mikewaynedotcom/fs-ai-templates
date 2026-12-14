// PLACEHOLDER episodes. Replace every entry with your real episodes.
export type Episode = {
  n: number;
  title: string;
  guest: string;
  topic: string;
  length: string;
  summary: string;
};

export const TOPICS = [
  "All",
  "First customers",
  "Money",
  "Hiring",
  "Leadership",
  "Product",
] as const;

export const EPISODES: Episode[] = [
  {
    n: 12,
    title: "Sample episode: the year the first ten customers came in",
    guest: "Guest name",
    topic: "First customers",
    length: "54 min",
    summary:
      "Placeholder summary. Add two plain sentences on what the guest built and what listeners will take away.",
  },
  {
    n: 11,
    title: "Sample episode: raising a small round on her own terms",
    guest: "Guest name",
    topic: "Money",
    length: "61 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 10,
    title: "Sample episode: the first hire who changed the company",
    guest: "Guest name",
    topic: "Hiring",
    length: "47 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 9,
    title: "Sample episode: leading a team through a hard quarter",
    guest: "Guest name",
    topic: "Leadership",
    length: "58 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 8,
    title: "Sample episode: building the product customers asked for",
    guest: "Guest name",
    topic: "Product",
    length: "52 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 7,
    title: "Sample episode: pricing, and the day she doubled it",
    guest: "Guest name",
    topic: "Money",
    length: "44 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 6,
    title: "Sample episode: selling to people who already trust you",
    guest: "Guest name",
    topic: "First customers",
    length: "50 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
  {
    n: 5,
    title: "Sample episode: writing the job description she wished she had",
    guest: "Guest name",
    topic: "Hiring",
    length: "39 min",
    summary: "Placeholder summary. Describe the conversation in your own words.",
  },
];

export const LATEST = EPISODES[0] as Episode;

export const pad = (n: number) => String(n).padStart(2, "0");
