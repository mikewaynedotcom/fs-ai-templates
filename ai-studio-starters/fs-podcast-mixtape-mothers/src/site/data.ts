// SAMPLE episodes. Every title, guest and run time here is a placeholder: replace with your real episodes.
export type Episode = {
  n: number;
  title: string;
  guest: string;
  topic: string;
  side: "A" | "B";
  runtime: string;
  blurb: string;
  color: "mustard" | "teal" | "tomato";
};
export const TOPICS = ["All", "New mothers", "Teens", "Grief", "Work", "Joy"] as const;
export const EPISODES: Episode[] = [
  {
    n: 12,
    title: "The song on repeat in the delivery room",
    guest: "Sample guest name",
    topic: "New mothers",
    side: "A",
    runtime: "48:12",
    blurb:
      "Placeholder episode. A first-time mother on the one song she played for nineteen hours.",
    color: "tomato",
  },
  {
    n: 11,
    title: "Car rides were our only real talks",
    guest: "Sample guest name",
    topic: "Teens",
    side: "A",
    runtime: "52:40",
    blurb: "Placeholder episode. How a shared playlist kept a mother and her son speaking.",
    color: "teal",
  },
  {
    n: 10,
    title: "My mother's records, after",
    guest: "Sample guest name",
    topic: "Grief",
    side: "B",
    runtime: "41:05",
    blurb: "Placeholder episode. Sorting a parent's collection and keeping six albums.",
    color: "mustard",
  },
  {
    n: 9,
    title: "Back to work with headphones on",
    guest: "Sample guest name",
    topic: "Work",
    side: "A",
    runtime: "38:27",
    blurb: "Placeholder episode. The commute soundtrack that carried a return from leave.",
    color: "teal",
  },
  {
    n: 8,
    title: "Kitchen dancing counts",
    guest: "Sample guest name",
    topic: "Joy",
    side: "B",
    runtime: "44:50",
    blurb: "Placeholder episode. A family's Friday night song and why nobody skips it.",
    color: "tomato",
  },
  {
    n: 7,
    title: "Lullabies I made up at 3 a.m.",
    guest: "Sample guest name",
    topic: "New mothers",
    side: "B",
    runtime: "36:18",
    blurb:
      "Placeholder episode. Half-remembered tunes, invented lyrics and the sleep that followed.",
    color: "mustard",
  },
  {
    n: 6,
    title: "She stole my band T-shirt",
    guest: "Sample guest name",
    topic: "Teens",
    side: "B",
    runtime: "50:02",
    blurb: "Placeholder episode. When your daughter discovers the music you loved at her age.",
    color: "mustard",
  },
  {
    n: 5,
    title: "The hymn I still can't sing",
    guest: "Sample guest name",
    topic: "Grief",
    side: "A",
    runtime: "47:33",
    blurb: "Placeholder episode. Faith, loss and the verse that stays unsung.",
    color: "teal",
  },
];
