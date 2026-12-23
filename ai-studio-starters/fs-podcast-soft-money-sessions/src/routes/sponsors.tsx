import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout, Rule } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

// EDIT: add rows such as monthly downloads or age range once you have real figures.
const AUDIENCE = [
  {
    label: "Who the show is for",
    value: "Women who want to feel steady about money and like to take their time with it.",
  },
  {
    label: "What they come for",
    value: "One money question per conversation, explained in plain words.",
  },
  {
    label: "What fits here",
    value: "Products and services that treat a woman and her money with respect.",
  },
];

function Sponsors() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setState("busy");
    try {
      await submitLead({
        kind: "sponsor",
        name: String(f.get("name")),
        email: String(f.get("email")),
        message: String(f.get("message")),
        details: {
          company: String(f.get("company")),
          budget: String(f.get("budget")),
          timing: String(f.get("timing")),
        },
      });
      form.reset();
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="sm-hero">
        <div className="sm-wrap sm-hero-grid">
          <div>
            <p className="sm-eyebrow">Sponsor the show</p>
            <h1
              className="sm-display sm-h1"
              style={{ margin: "22px 0 28px", fontSize: "clamp(46px, 7vw, 96px)" }}
            >
              A quiet room, and a listener who trusts it.
            </h1>
            <p className="sm-lede">
              {BRAND.name} works with sponsors whose product belongs in a calm conversation. Each
              message is read in the show's own voice.
            </p>
          </div>
          <Photo
            name="ledger-lamp.webp"
            alt="A brass lamp over a ledger book and headphones"
            className="sm-hero-photo"
            style={{ aspectRatio: "1/1" }}
          />
        </div>
      </section>
      <section className="sm-section">
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">The audience</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              Who you'd be talking to.
            </h2>
          </div>
          <div className="sm-ledger">
            {AUDIENCE.map((a, i) => (
              <div className="sm-entry" key={a.label} style={{ gridTemplateColumns: "1fr 64px" }}>
                <div>
                  <h3>{a.label}</h3>
                  <p>{a.value}</p>
                </div>
                <span className="sm-no">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sm-section">
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">How it works</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              Start with a short note.
            </h2>
            <p style={{ marginTop: 16 }}>
              Tell us what you make and who it helps. If it suits the show, we'll write back about
              timing and price.
            </p>
          </div>
          <form className="sm-form" onSubmit={send}>
            <p className="sm-eyebrow">Sponsor inquiry</p>
            <Rule />
            <div className="sm-two">
              <div className="sm-field">
                <label htmlFor="s-name">Your name</label>
                <input id="s-name" name="name" required autoComplete="name" />
              </div>
              <div className="sm-field">
                <label htmlFor="s-email">Work email</label>
                <input id="s-email" name="email" type="email" required autoComplete="email" />
              </div>
            </div>
            <div className="sm-two">
              <div className="sm-field">
                <label htmlFor="s-co">Company</label>
                <input id="s-co" name="company" required autoComplete="organization" />
              </div>
              <div className="sm-field">
                <label htmlFor="s-budget">Budget range</label>
                <select id="s-budget" name="budget" defaultValue="Not sure yet">
                  <option>Not sure yet</option>
                  <option>One episode</option>
                  <option>A month of episodes</option>
                  <option>A full season</option>
                </select>
              </div>
            </div>
            <div className="sm-field">
              <label htmlFor="s-time">Ideal timing</label>
              <input id="s-time" name="timing" placeholder="e.g. spring season" />
            </div>
            <div className="sm-field">
              <label htmlFor="s-msg">What would you like listeners to know?</label>
              <textarea id="s-msg" name="message" required />
            </div>
            <div>
              <button className="sm-btn" disabled={state === "busy"}>
                {state === "busy" ? "Sending…" : "Send inquiry"}
              </button>
            </div>
            <div aria-live="polite">
              {state === "ok" && (
                <p className="sm-status ok">
                  Thank you. Your inquiry is in, and the reply will come by email.
                </p>
              )}
              {state === "err" && (
                <p className="sm-status err">
                  The inquiry didn't send. Please try again
                  {BRAND.email && `, or email ${BRAND.email}`}.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
