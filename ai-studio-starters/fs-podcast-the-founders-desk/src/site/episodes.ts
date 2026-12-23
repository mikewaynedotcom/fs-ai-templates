// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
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

export const EPISODES: Episode[] = [];

type Subject = { topic: string; title: string; summary: string };

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS: [Subject, ...Subject[]] = [
  {
    topic: "First customers",
    title: "Who bought first, and why?",
    summary: "The people who said yes before there was much to look at.",
  },
  {
    topic: "Money",
    title: "How did you set your price?",
    summary: "The first number, the nervous email, and the day it went up.",
  },
  {
    topic: "Hiring",
    title: "Which hire changed the company?",
    summary: "What the job was on paper, and what it became.",
  },
  {
    topic: "Leadership",
    title: "What do you do with a hard quarter?",
    summary: "What she told the team, and what she kept for the drive home.",
  },
  {
    topic: "Product",
    title: "What did customers ask you to build?",
    summary: "Listening closely, and choosing which requests to turn down.",
  },
];

export const pad = (n: number) => String(n).padStart(2, "0");
