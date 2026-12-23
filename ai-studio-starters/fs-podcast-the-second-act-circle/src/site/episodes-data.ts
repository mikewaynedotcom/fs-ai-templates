// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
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

export const EPISODES: Episode[] = [];

type Subject = { topic: string; title: string; summary: string };

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS: [Subject, ...Subject[]] = [
  {
    topic: "Starting over",
    title: "The first ninety days of something new",
    summary: "What to do first, what can wait, and how to tell that it is working.",
  },
  {
    topic: "Money",
    title: "Pricing your work when you feel new",
    summary: "Charging for what you already know, even when the business card is brand new.",
  },
  {
    topic: "Confidence",
    title: "Telling your family you are changing course",
    summary: "How to say it plainly, and what to do when the people you love are nervous.",
  },
  {
    topic: "Work",
    title: "Leaving a long career on good terms",
    summary: "Timing, goodbyes and the relationships worth carrying with you.",
  },
  {
    topic: "Body and energy",
    title: "Building a week that leaves room for rest",
    summary: "Planning around the energy you have now, with rest already on the calendar.",
  },
];
