// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
export type Episode = { no: number; title: string; summary: string; topic: string; length: string };
export const TOPICS = ["Rest", "Work life", "Family", "Money", "Stories"] as const;
export const EPISODES: Episode[] = [];

type Subject = { topic: string; title: string; summary: string };

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS: [Subject, ...Subject[]] = [
  {
    topic: "Rest",
    title: "Sleeping when the sun is up",
    summary: "Blackout curtains, a wind-down routine and letting go of the guilt about napping.",
  },
  {
    topic: "Work life",
    title: "What a good handoff sounds like",
    summary: "Passing on what matters at the end of a shift, and why it protects you.",
  },
  {
    topic: "Family",
    title: "Missing the school play",
    summary:
      "Raising kids on a rotating schedule, and the small rituals that hold a week together.",
  },
  {
    topic: "Money",
    title: "Night differential and your budget",
    summary: "Planning around shift pay that changes from month to month.",
  },
  {
    topic: "Stories",
    title: "Three in the morning on the floor",
    summary: "The moments night workers remember, told with every patient's privacy kept.",
  },
];
