// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
export type Episode = { no: number; title: string; summary: string; topic: string; length: string };

export const TOPICS = ["All", "Spending", "Saving", "Debt", "Family", "Investing"] as const;

export const EPISODES: Episode[] = [];

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS = [
  {
    title: "The money talk you keep postponing",
    summary: "How to open it with a partner or a parent, and what to say first.",
    topic: "Family",
  },
  {
    title: "A spending plan that feels kind",
    summary: "Deciding where the money goes before the month decides for you.",
    topic: "Spending",
  },
  {
    title: "Paying down a balance without panic",
    summary: "Picking an order, keeping a little breathing room, and staying with it.",
    topic: "Debt",
  },
  {
    title: "An emergency fund you can live with",
    summary: "What it is for, and how to build one on an ordinary paycheck.",
    topic: "Saving",
  },
  {
    title: "Index funds and retirement accounts in plain words",
    summary: "What each one does, and the questions to ask before you open one.",
    topic: "Investing",
  },
];

export const pad = (n: number) => String(n).padStart(3, "0");
