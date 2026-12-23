// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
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
export const EPISODES: Episode[] = [];

/** What the show talks about. True with or without published episodes. */
export const SUBJECTS = [
  {
    side: "A",
    topic: "New mothers",
    title: "What was playing when the baby came home?",
    blurb: "The song from the first long nights, and the woman you were while it played.",
    color: "tomato",
  },
  {
    side: "A",
    topic: "Joy",
    title: "Which song starts a kitchen dance?",
    blurb: "The one that gets everybody up, even with dinner on the stove.",
    color: "mustard",
  },
  {
    side: "A",
    topic: "Work",
    title: "What did you play on the way back to work?",
    blurb: "The commute, the pump bag and the track that got you through the door.",
    color: "teal",
  },
  {
    side: "B",
    topic: "Teens",
    title: "What do you two still agree on in the car?",
    blurb: "A shared playlist can keep a mother and her teenager talking.",
    color: "teal",
  },
  {
    side: "B",
    topic: "Grief",
    title: "Which song do you skip, and why?",
    blurb: "The hymn or the record that belongs to someone you miss.",
    color: "tomato",
  },
] as const;
