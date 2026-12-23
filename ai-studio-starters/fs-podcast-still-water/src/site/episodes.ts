// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
export type Episode = { n: number; title: string; topic: string; minutes: number; summary: string };
export const TOPICS = ["All", "Rest", "Prayer", "Seasons", "Scripture"] as const;
export const EPISODES: Episode[] = [];

type Subject = { topic: string; title: string; summary: string };

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS: [Subject, ...Subject[]] = [
  {
    topic: "Rest",
    title: "The Sabbath you keep on a Tuesday",
    summary: "Finding an hour that belongs to God when the weekend is already spoken for.",
  },
  {
    topic: "Prayer",
    title: "Praying when you have nothing left",
    summary: "Short prayers for tired days, and permission to sit in silence.",
  },
  {
    topic: "Seasons",
    title: "Winter is a season too",
    summary: "Staying close to God through the months when very little seems to grow.",
  },
  {
    topic: "Scripture",
    title: "Reading Psalm 23 slowly",
    summary: "One line at a time, with room to notice what it says to you today.",
  },
];
