// PLACEHOLDER episodes. Replace with your real episodes (or load them from your RSS feed).
export type Episode = {
  no: number;
  title: string;
  topic: string;
  minutes: number;
  summary: string;
};

export const TOPICS = [
  "All",
  "Starting over",
  "Money",
  "Confidence",
  "Work",
  "Body and energy",
] as const;

export const EPISODES: Episode[] = [
  {
    no: 12,
    title: "Sample episode: the first ninety days of something new",
    topic: "Starting over",
    minutes: 42,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 11,
    title: "Sample episode: pricing your work when you feel new",
    topic: "Money",
    minutes: 38,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 10,
    title: "Sample episode: telling your family you are changing course",
    topic: "Confidence",
    minutes: 35,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 9,
    title: "Sample episode: leaving a long career on good terms",
    topic: "Work",
    minutes: 47,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 8,
    title: "Sample episode: building a week that leaves room for rest",
    topic: "Body and energy",
    minutes: 31,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 7,
    title: "Sample episode: a guest conversation about starting at sixty",
    topic: "Starting over",
    minutes: 51,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 6,
    title: "Sample episode: the savings conversation nobody has",
    topic: "Money",
    minutes: 40,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
  {
    no: 5,
    title: "Sample episode: going back to school as the oldest in the room",
    topic: "Work",
    minutes: 44,
    summary: "Placeholder summary. Replace with one or two plain sentences about the episode.",
  },
];
