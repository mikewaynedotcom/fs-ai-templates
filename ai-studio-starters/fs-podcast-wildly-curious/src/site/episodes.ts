// SAMPLE episodes. Replace every entry with your real shows. Quotes are placeholders.
export type Episode = {
  n: number;
  title: string;
  topic: "Plants" | "Animals" | "Water" | "Sky" | "Fieldwork";
  length: string;
  quote: string;
  stamp: string;
  marks: string[];
};

export const EPISODES: Episode[] = [
  {
    n: 12,
    title: "How a fern decides to open",
    topic: "Plants",
    length: "48 min",
    quote: "The spiral is a promise. The plant keeps its newest cells safest, right at the center.",
    stamp: "00:12:40",
    marks: ["newest cells"],
  },
  {
    n: 11,
    title: "What the meadow hears at dawn",
    topic: "Animals",
    length: "52 min",
    quote: "We put a microphone in the grass and learned the chorus starts before the light does.",
    stamp: "00:08:15",
    marks: ["before the light"],
  },
  {
    n: 10,
    title: "Where a river goes in winter",
    topic: "Water",
    length: "44 min",
    quote: "Under the ice the river is still working. It just stopped performing for us.",
    stamp: "00:21:03",
    marks: ["still working"],
  },
  {
    n: 9,
    title: "Reading clouds like a field guide",
    topic: "Sky",
    length: "39 min",
    quote: "Every cloud is a record of what the air was doing a few minutes ago.",
    stamp: "00:05:52",
    marks: ["a record"],
  },
  {
    n: 8,
    title: "Notebooks, mud and the first data",
    topic: "Fieldwork",
    length: "57 min",
    quote: "Write down what you see before you decide what it means. That habit saved my thesis.",
    stamp: "00:33:10",
    marks: ["before you decide"],
  },
  {
    n: 7,
    title: "The quiet work of mosses",
    topic: "Plants",
    length: "41 min",
    quote: "Moss holds water like a sponge holds a secret. Slowly, and then all at once.",
    stamp: "00:17:28",
    marks: ["holds water"],
  },
];

export const TOPICS = ["All", "Plants", "Animals", "Water", "Sky", "Fieldwork"] as const;
