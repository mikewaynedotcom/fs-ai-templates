// PLACEHOLDER episodes. Replace with your real episodes (or load them from your RSS feed).
export type Episode = {
  no: number;
  title: string;
  summary: string;
  topic: string;
  length: string;
  street: string;
};

export const TOPICS = ["Family", "Food", "Housing", "Work", "Faith", "Change"] as const;

export const EPISODES: Episode[] = [
  {
    no: 12,
    title: "Sample episode: The bakery that kept the block awake",
    summary:
      "Placeholder summary. A neighbor talks about forty years of early mornings and who came by for bread.",
    topic: "Food",
    length: "41 min",
    street: "Placeholder Ave",
  },
  {
    no: 11,
    title: "Sample episode: Three generations, one lease",
    summary:
      "Placeholder summary. A mother and daughter on staying put when the rent keeps climbing.",
    topic: "Housing",
    length: "38 min",
    street: "Sample St",
  },
  {
    no: 10,
    title: "Sample episode: Sunday choir, weekday nurse",
    summary:
      "Placeholder summary. Faith, long shifts and the church basement that fed half the street.",
    topic: "Faith",
    length: "45 min",
    street: "Example Pl",
  },
  {
    no: 9,
    title: "Sample episode: The block party committee",
    summary:
      "Placeholder summary. Who plans it, who pays for it and who always brings too much potato salad.",
    topic: "Family",
    length: "36 min",
    street: "Placeholder Ave",
  },
  {
    no: 8,
    title: "Sample episode: Opening a shop at sixty",
    summary:
      "Placeholder summary. A first business, started late, on a corner everyone said was too quiet.",
    topic: "Work",
    length: "44 min",
    street: "Sample St",
  },
  {
    no: 7,
    title: "Sample episode: What the new building replaced",
    summary: "Placeholder summary. Memories of the lot, the garden and the people who tended it.",
    topic: "Change",
    length: "39 min",
    street: "Example Pl",
  },
  {
    no: 6,
    title: "Sample episode: Grandmother's recipe, my kitchen",
    summary: "Placeholder summary. Cooking from memory and teaching it to the kids next door.",
    topic: "Food",
    length: "33 min",
    street: "Placeholder Ave",
  },
  {
    no: 5,
    title: "Sample episode: The hair salon as town hall",
    summary:
      "Placeholder summary. Every piece of neighborhood news passes through one chair first.",
    topic: "Work",
    length: "42 min",
    street: "Sample St",
  },
];
