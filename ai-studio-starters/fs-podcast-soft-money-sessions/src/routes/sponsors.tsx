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

const AUDIENCE = [
  { label: "Who listens", value: "Add a plain description of your listener." },
  { label: "Monthly downloads", value: "Add your real number from your host." },
  { label: "Age range", value: "Add from your listener survey." },
  { label: "Where they live", value: "Add top regions from your host." },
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
              {BRAND.name} takes a small number of sponsors each season. Every read is written and
              voiced by {BRAND.host}.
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
            <p className="sm-placeholder-note" style={{ marginTop: 16 }}>
              Fill in real figures only. Leave a row out rather than guess.
            </p>
          </div>
          <div className="sm-ledger">
            {AUDIENCE.map((a, i) => (
              <div className="sm-entry" key={a.label} style={{ gridTemplateColumns: "1fr 64px" }}>
                <div>
                  <h3>{a.label}</h3>
                  <p className="sm-ph" style={{ padding: "10px 14px", marginTop: 8 }}>
                    {a.value}
                  </p>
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
            <p className="sm-eyebrow">Past partners</p>
            <div className="sm-ph" style={{ marginTop: 16, minHeight: 120 }}>
              Your sponsor's logo. Add only partners who have agreed to be listed.
            </div>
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
                  Thank you. Your inquiry is in, and a reply with the media kit will follow by
                  email.
                </p>
              )}
              {state === "err" && (
                <p className="sm-status err">
                  The inquiry didn't send. Please try again, or email {BRAND.email}.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
