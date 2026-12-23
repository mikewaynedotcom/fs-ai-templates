// Published episodes, newest first. While this list is empty, Home and /episodes show the
// questions the show follows (QUESTIONS below). Add an episode and the episode layouts take over.
export type Episode = {
  n: number;
  title: string;
  topic: "Plants" | "Animals" | "Water" | "Sky" | "Fieldwork";
  length: string;
  quote: string;
  stamp: string;
  marks: string[];
};

export const EPISODES: Episode[] = [];

export const TOPICS = ["All", "Plants", "Animals", "Water", "Sky", "Fieldwork"] as const;

/** Questions the show follows. True with or without published episodes. */
export const QUESTIONS = [
  {
    topic: "Plants",
    title: "How does a fern know when to unfurl?",
    note: "Those tight green spirals open in their own time. We go and look at what sets them off.",
  },
  {
    topic: "Animals",
    title: "Why do birds sing so early?",
    note: "The hour before sunrise can be the loudest part of the day. Bring a coat and a thermos.",
  },
  {
    topic: "Water",
    title: "What does a river leave behind?",
    note: "Reading a bank like a diary, from the smooth stones to the line of twigs.",
  },
  {
    topic: "Sky",
    title: "What are the clouds telling us?",
    note: "Old sayings about the sky, and which of them hold up when you check.",
  },
];
