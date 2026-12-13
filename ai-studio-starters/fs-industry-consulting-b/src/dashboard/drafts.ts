// Follow-up email drafts, one per recommended service. Staff edit and copy them from the drawer.
// EDIT: rewrite these in your own voice.
import { QUADRANTS, formatDay, type QuadrantKey, type Topic } from "@/site/assessment";
import { BRAND } from "@/brand";

const OPENERS: Record<string, string> = {
  "Operations reset":
    "From your answers, the business knows where it's going and the work is there. What's struggling is the way the work gets done, which is why growth has started to feel heavier than it should.",
  "Growth planning":
    "From your answers, the base of the business is in good shape. The part that looked less settled was direction: where the next two years go, and what to stop doing to get there.",
  "Leadership and team":
    "From your answers, a lot of the business still runs through you. That makes it hard to step back far enough to decide where it should go next.",
  "Pricing and offers":
    "From your answers, the business has a clear direction and a solid base. At that point the quickest gains usually come from what you sell and how it's priced.",
};

const NEXT: Record<string, string> = {
  "Operations reset":
    "What we'd suggest is a short operations reset: we map how work moves through the business, pick the three or four places it gets stuck, and rebuild those with your team.",
  "Growth planning":
    "What we'd suggest is a growth planning engagement: a few working sessions that end with a one-page plan, the numbers behind it, and a short list of what to stop.",
  "Leadership and team":
    "What we'd suggest starts with people: who decides what, a simple weekly rhythm, and coaching for the two or three people who should be carrying more.",
  "Pricing and offers":
    "What we'd suggest is a pricing and offers review: we look at what you sell, who buys it and what it costs to deliver, then test changes with a few real customers.",
};

export function draftEmail(p: {
  name: string;
  service: string;
  quadrant: QuadrantKey | null;
  weakest: Topic | null;
  callDay: string | null;
  status: string;
}) {
  const first = p.name.trim().split(/\s+/)[0] || "there";
  const quad = p.quadrant ? QUADRANTS[p.quadrant].label.toLowerCase() : null;
  const opener = OPENERS[p.service] ?? "Thank you for taking the assessment.";
  const next = NEXT[p.service] ?? "We'd be glad to talk through what we'd do first.";
  const held = p.status === "held" || p.status === "proposal";
  const lines = [
    `Subject: ${held ? "Following up on our call" : "Your assessment, and what we'd look at first"}`,
    "",
    `Hi ${first},`,
    "",
    held
      ? `Thank you for the time on ${p.callDay ? formatDay(p.callDay, "long") : "our call"}. I've been thinking about what you shared.`
      : `Thank you for working through the six cards${quad ? `. Your answers put the business in the "${quad}" region of our field map` : ""}.`,
    "",
    opener,
    p.weakest
      ? `\nThe answer I'd most like to talk about is the one on ${p.weakest.toLowerCase()}.`
      : "",
    "",
    next,
    "",
    held
      ? "I'll put a short written proposal together with a fixed fee. If anything has changed since we spoke, just reply and tell me."
      : p.callDay
        ? `I have us down for ${formatDay(p.callDay, "long")}. I'll send the exact time shortly. If it no longer suits, reply and we'll move it.`
        : "If a 30-minute call would help, reply with a couple of days that work and I'll send a time.",
    "",
    "Warmly,",
    `[Your name]`,
    BRAND.name,
  ];
  return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");
}
