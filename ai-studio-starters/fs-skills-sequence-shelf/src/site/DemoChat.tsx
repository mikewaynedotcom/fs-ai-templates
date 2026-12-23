// A drawn Claude conversation that plays when it scrolls into view.
// Replace with a real screen recording by setting DEMO_VIDEO_URL in src/brand.ts.
import { useEffect, useState } from "react";
import { useInView, reducedMotion } from "./hooks";

type Line =
  | { who: "you"; text: string }
  | { who: "claude"; text: string; tag?: string }
  | { who: "email"; n: number; subject: string; preview: string };

// EDIT freely. The caption under it says this is an illustration.
const SCRIPT: Line[] = [
  { who: "you", text: "Write my welcome sequence." },
  {
    who: "claude",
    tag: "Loaded skill: Welcome sequence",
    text: "Let's write it. First, what do you sell, what does it cost, and who is it for?",
  },
  { who: "you", text: "A $19 meal-prep planner for nurses who work night shifts." },
  { who: "claude", text: "Got it. Here's the sequence. Four emails over six days." },
  {
    who: "email",
    n: 1,
    subject: "You made it (and your first plan is inside)",
    preview: "Day 0 · Hello",
  },
  { who: "email", n: 2, subject: "Why I started cooking at 7 a.m.", preview: "Day 1 · Your story" },
  {
    who: "email",
    n: 3,
    subject: "The 20-minute Sunday that feeds your whole week",
    preview: "Day 3 · Best free thing",
  },
  { who: "email", n: 4, subject: "Ready for the full planner?", preview: "Day 6 · First offer" },
];

export function DemoChat() {
  const { ref, seen } = useInView<HTMLDivElement>(0.35);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) {
      setShown(SCRIPT.length);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      i = i >= SCRIPT.length + 3 ? 0 : i + 1; // hold on the full sequence, then replay
      setShown(Math.min(i, SCRIPT.length));
      t = setTimeout(step, i === 0 ? 600 : i <= SCRIPT.length ? 1100 : 1800);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [seen]);

  return (
    <div className="chat" ref={ref} aria-label="A conversation with the Welcome sequence skill">
      <div className="chat-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <b>Welcome sequence</b>
      </div>
      <ol className="chat-log">
        {SCRIPT.map((l, i) => (
          <li
            key={i}
            className={`cl cl-${l.who} ${i < shown ? "is-in" : ""}`}
            aria-hidden={i >= shown}
          >
            {l.who === "email" ? (
              <div className="cl-mail">
                <span className="cl-mail-n">Email {l.n}</span>
                <span className="cl-mail-s">{l.subject}</span>
                <span className="cl-mail-p">{l.preview}</span>
              </div>
            ) : (
              <>
                {"tag" in l && l.tag && <span className="cl-tag">{l.tag}</span>}
                <p>{l.text}</p>
              </>
            )}
          </li>
        ))}
      </ol>
      <div className="chat-input" aria-hidden="true">
        <span>Reply</span>
        <i />
      </div>
    </div>
  );
}
