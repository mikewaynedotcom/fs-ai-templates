// EDIT: the services shown in the switcher on the site. The dashboard reads the same list
// for its call-script hints, so a new service here shows up in both places.
export type Service = {
  id: string;
  label: string; // saved on each request as details.service
  short: string; // tab label
  lede: string;
  body: string;
  steps: string[];
  note: string; // handwritten comfort note
  urgent?: boolean;
  script: string; // dashboard: what to say on the callback
};

export const SERVICES: Service[] = [
  {
    id: "cleanings",
    label: "Cleanings and checkups",
    short: "Cleanings & checkups",
    lede: "The visit most people put off. We keep it slow and easy.",
    body: "A full cleaning with a hygienist, an exam with the dentist, and X-rays only when they are due. If it has been a few years, that is fine. We start wherever you are and tell you what we see in plain words.",
    steps: ["About an hour the first time", "Gentle polish, no rushing", "You leave knowing what, if anything, comes next"],
    note: "Been a while? Most of our new patients say the same.",
    script:
      "Ask when their last cleaning was, without judgment. Offer the first open hygiene slot plus an exam. Check insurance before you hang up.",
  },
  {
    id: "whitening",
    label: "Whitening",
    short: "Whitening",
    lede: "A brighter smile without the sensitivity horror stories.",
    body: "We check your teeth and gums first, then talk through in-office whitening and take-home trays. We'll tell you honestly how much lighter your teeth are likely to get and which option suits sensitive teeth.",
    steps: ["Quick check before anything starts", "In-office or take-home trays", "A shade chart so you can see the change"],
    note: "Sensitive teeth? Tell us. We go slower.",
    script:
      "Ask if they have an event date in mind and whether their teeth are sensitive. Most whitening starts after a recent cleaning, so ask about that too.",
  },
  {
    id: "aligners",
    label: "Clear aligners",
    short: "Clear aligners",
    lede: "Straighter teeth with trays you take out to eat.",
    body: "Your first visit is a consult: photos, a 3D scan instead of goopy impressions, and a talk about what you want to change. You'll see a preview of the plan and a full cost before you decide anything.",
    steps: ["Consult and 3D scan", "A preview of your new smile", "Cost and timeline in writing"],
    note: "No goopy impressions. Just a quick scan.",
    script:
      "Book a consult slot (allow 45 minutes). Ask what bothers them about their smile so the dentist can prepare. Mention payment plans if they ask about cost.",
  },
  {
    id: "implants",
    label: "Implants",
    short: "Implants",
    lede: "Replacing a missing tooth, planned carefully and explained fully.",
    body: "We start with a consult and a 3D scan to see the bone and the space. Then we walk you through each stage, how long healing takes, and the full cost. Nothing happens on the first visit except talking and planning.",
    steps: ["Consult and 3D scan", "A stage-by-stage plan", "Full cost before any treatment"],
    note: "Day one is only a conversation. Promise.",
    script:
      "Ask which tooth and how long it has been missing. Book a consult with scan. Ask them to bring any recent X-rays from another office.",
  },
  {
    id: "emergency",
    label: "Emergency visits",
    short: "Emergency visit",
    lede: "Toothache, a broken tooth, a swollen jaw. We keep time open for this.",
    body: "We hold a few same-day spots for patients in pain, new or existing. If you can't reach us by phone, leave a request below and we'll call back as fast as we can.",
    steps: ["Same-day spots when we have them", "Pain relief first, plan second", "We'll tell you what it costs before we start"],
    note: "Breathe. We'll get you seen.",
    urgent: true,
    script:
      "Call right away. Ask where it hurts, any swelling or fever, and when it started. Swelling with fever or trouble swallowing: send them to urgent care or the ER now.",
  },
];

export const serviceByLabel = (label: unknown) => SERVICES.find((s) => s.label === label);
