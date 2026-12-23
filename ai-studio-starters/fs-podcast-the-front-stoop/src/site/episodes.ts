// Published episodes, newest first. While this list is empty, Home and /episodes show the
// subjects the show covers (SUBJECTS below). Add an episode and the episode layouts take over.
export type Episode = {
  no: number;
  title: string;
  summary: string;
  topic: string;
  length: string;
  street: string;
};

export const TOPICS = ["Family", "Food", "Housing", "Work", "Faith", "Change"] as const;

export const EPISODES: Episode[] = [];

/** What neighbors talk about on the show. True with or without published episodes. */
export const SUBJECTS = [
  {
    topic: "Food",
    title: "The shop everybody walks past the long way for",
    summary: "Who opens it, how early she gets up, and what the block smells like by six.",
  },
  {
    topic: "Housing",
    title: "Staying put when the rent keeps climbing",
    summary: "Leases, landlords and the families who found a way to hold on to home.",
  },
  {
    topic: "Faith",
    title: "What happens in the church basement",
    summary: "Choir practice, hot meals and the women who keep the kitchen running.",
  },
  {
    topic: "Work",
    title: "The salon chair as town hall",
    summary: "Neighborhood news passes through a few good listeners first. We sit down with them.",
  },
  {
    topic: "Family",
    title: "Grandmother's recipe in a new kitchen",
    summary: "The dishes and habits that made it to the next generation.",
  },
  {
    topic: "Change",
    title: "What stood here before the new building",
    summary: "The corner as it used to be, from the women who remember it.",
  },
];
