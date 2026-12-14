import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Band, Layout } from "@/site/Layout";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

const SLOTS = [
  {
    time: "Opening",
    text: "A short read before the conversation starts, in the host's own words.",
  },
  { time: "Midpoint", text: "A longer read at the natural break, with a link in the show notes." },
  { time: "Series", text: "One partner across a run of episodes on a single theme." },
];

function Sponsors() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await submitLead({
        kind: "sponsor",
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        message: String(f.get("message") ?? ""),
        details: {
          company: String(f.get("company") ?? ""),
          placement: String(f.get("placement") ?? ""),
        },
      });
      setState("done");
    } catch {
      setState("error");
    }
  }
  return (
    <Layout>
      <Band time="19:00" label="Sponsors">
        <p className="ns-eyebrow">Partner with the show</p>
        <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
          Reach people who work while others sleep.
        </h1>
        <p className="ns-prose ns-muted">
          We work with brands that make night work easier: sleep, food, comfort, care and money.
          Every read is in the host's voice.
        </p>
      </Band>
      <Band time="23:00" label="Placements" alt>
        <ul className="ns-eps">
          {SLOTS.map((s) => (
            <li key={s.time} className="ns-ep" style={{ gridTemplateColumns: "9rem 1fr" }}>
              <span className="ns-ep-no">{s.time}</span>
              <p style={{ color: "var(--ns-moon)" }}>{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="ns-placeholder" style={{ marginTop: "2rem" }}>
          Your sponsor's logo
        </div>
        <p className="ns-muted" style={{ fontSize: "1rem" }}>
          Add your real audience numbers and rates here when you share a media kit.
        </p>
      </Band>
      <Band time="03:00" label="Inquire">
        {state === "done" ? (
          <p className="ns-status" role="status">
            Thank you. We'll send the media kit to your email.
          </p>
        ) : (
          <form className="ns-form" onSubmit={onSubmit}>
            <h2 className="ns-display" style={{ fontSize: "2rem", margin: 0 }}>
              Request the media kit
            </h2>
            <div className="ns-field">
              <label htmlFor="s-name">Your name</label>
              <input id="s-name" name="name" className="ns-input" required />
            </div>
            <div className="ns-field">
              <label htmlFor="s-email">Work email</label>
              <input id="s-email" name="email" type="email" className="ns-input" required />
            </div>
            <div className="ns-field">
              <label htmlFor="s-co">Company</label>
              <input id="s-co" name="company" className="ns-input" required />
            </div>
            <div className="ns-field">
              <label htmlFor="s-place">Placement you're interested in</label>
              <select id="s-place" name="placement" className="ns-input">
                {SLOTS.map((s) => (
                  <option key={s.time}>{s.time}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="ns-field">
              <label htmlFor="s-msg">Anything else</label>
              <textarea id="s-msg" name="message" className="ns-input" />
            </div>
            {state === "error" && (
              <p className="ns-status err" role="alert">
                That didn't send. Please try again.
              </p>
            )}
            <div>
              <button className="ns-btn primary" disabled={state === "sending"}>
                {state === "sending" ? "Sending" : "Send inquiry"}
              </button>
            </div>
          </form>
        )}
      </Band>
    </Layout>
  );
}
