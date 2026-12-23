// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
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
export const EPISODES: Episode[] = [];

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS = [
  {
    topic: "The leap",
    title: "Leaving work you were good at",
    note: "How a woman knows it is time to go, and who she tells first.",
  },
  {
    topic: "Money",
    title: "What a career change costs",
    note: "Savings, a smaller paycheck, and planning a runway you can live with.",
  },
  {
    topic: "Starting a business",
    title: "Opening the doors at fifty-something",
    note: "The first lease or the first client, and getting through a slow month.",
  },
  {
    topic: "Going back to school",
    title: "Back in a classroom with a full calendar",
    note: "Choosing a program and finding hours to study in a house that still needs you.",
  },
  {
    topic: "Confidence",
    title: "When the doubt shows up",
    note: "What to do with the voice that says you started too late.",
  },
];
