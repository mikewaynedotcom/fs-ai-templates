// EDIT: the services on the site. Each one gets its own page (#service-<id>) that ends with
// the appointment-card callback form. The dashboard reads the same list for its call-script
// hints, so a new service here shows up in both places. `label` is saved on every request
// as details.service, so keep it stable once you go live.
export type Service = {
  id: string;
  label: string; // saved on each request as details.service
  lede: string; // one quiet sentence under the page title
  body: string[]; // paragraphs on the service page
  expect: [string, string][]; // "What to expect" rows: title, detail
  length: string; // how long the first visit takes
  deskNote: string; // a short note from the front desk, shown in a sage panel
  urgent?: boolean;
  script: string; // dashboard: what to say on the callback
};

export const SERVICES: Service[] = [
  {
    id: "cleanings",
    label: "Cleanings and checkups",
    lede: "The visit most people put off. We keep it slow and easy.",
    body: [
      "A full cleaning with a hygienist and an exam with the dentist. We take X-rays only when they are due, and we tell you why before we take them.",
      "If it has been a few years, that is fine. We start where you are and explain what we see in plain words.",
    ],
    expect: [
      ["About an hour", "The first visit runs longer so nobody rushes you."],
      ["A gentle polish", "Tell us if anything feels sore and we slow down."],
      ["A clear next step", "You leave knowing what, if anything, comes next."],
    ],
    length: "About 60 minutes",
    deskNote: "Been a while? Most of our new patients say the same thing on the phone.",
    script:
      "Ask when their last cleaning was, without judgment. Offer the first open hygiene slot plus an exam. Check insurance before you hang up.",
  },
  {
    id: "whitening",
    label: "Whitening",
    lede: "A brighter smile, planned around sensitive teeth.",
    body: [
      "We check your teeth and gums first. Then we talk through in-office whitening and take-home trays, and which one suits you.",
      "We will tell you honestly how much lighter your teeth are likely to get before you spend anything.",
    ],
    expect: [
      ["A quick check first", "Whitening starts on healthy teeth and gums."],
      ["Your choice of method", "In the chair in one visit, or trays you use at home."],
      ["A shade chart", "So you can see the change for yourself."],
    ],
    length: "About 30 minutes to start",
    deskNote: "Sensitive teeth? Mention it when we call and we will plan for it.",
    script:
      "Ask if they have an event date in mind and whether their teeth are sensitive. Most whitening starts after a recent cleaning, so ask about that too.",
  },
  {
    id: "aligners",
    label: "Clear aligners",
    lede: "Straighter teeth with trays you take out to eat.",
    body: [
      "Your first visit is a consult. We take photos and a 3D scan instead of messy impressions, and we ask what you would like to change.",
      "You see a preview of the plan and the full cost in writing before you decide anything.",
    ],
    expect: [
      ["Consult and 3D scan", "No impression trays. The scan takes a few minutes."],
      ["A preview of the plan", "You see where your teeth could end up."],
      ["Cost and timeline in writing", "Take it home and think it over."],
    ],
    length: "About 45 minutes",
    deskNote: "Ask us about payment plans. We are happy to walk through them on the call.",
    script:
      "Book a consult slot (allow 45 minutes). Ask what bothers them about their smile so the dentist can prepare. Mention payment plans if they ask about cost.",
  },
  {
    id: "implants",
    label: "Implants",
    lede: "Replacing a missing tooth, planned carefully and explained fully.",
    body: [
      "We start with a consult and a 3D scan to see the bone and the space. Then we walk you through each stage and how long healing takes.",
      "Nothing happens at the first visit except talking and planning. You get the full cost before any treatment.",
    ],
    expect: [
      ["Consult and 3D scan", "We look at the space and the bone around it."],
      ["A stage-by-stage plan", "What happens, in what order, and how long it takes."],
      ["The full cost first", "Before any treatment begins."],
    ],
    length: "About 45 minutes",
    deskNote: "Day one is only a conversation. Bring any recent X-rays if you have them.",
    script:
      "Ask which tooth and how long it has been missing. Book a consult with scan. Ask them to bring any recent X-rays from another office.",
  },
  {
    id: "emergency",
    label: "Emergency visits",
    lede: "Toothache, a broken tooth or a swollen jaw. We keep time open for this.",
    body: [
      "We hold a few same-day spots for patients in pain, new or existing. Pain relief comes first and the longer plan comes later.",
      "Please call us first. If you can't get through, leave a request below and we will call back as fast as we can.",
    ],
    expect: [
      ["Same-day spots when we have them", "We check today's openings while you are on the phone."],
      ["Relief first", "We deal with the pain before anything else."],
      ["The cost before we start", "Even on a hard day, no surprises."],
    ],
    length: "Usually 30 to 45 minutes",
    deskNote: "Swelling with a fever, or trouble swallowing? Go to urgent care or the ER now.",
    urgent: true,
    script:
      "Call right away. Ask where it hurts, any swelling or fever, and when it started. Swelling with fever or trouble swallowing: send them to urgent care or the ER now.",
  },
];

export const serviceByLabel = (label: unknown) => SERVICES.find((s) => s.label === label);
export const serviceById = (id: string | null | undefined) => SERVICES.find((s) => s.id === id);
