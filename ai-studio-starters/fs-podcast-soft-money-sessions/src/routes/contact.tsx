import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout, Rule } from "@/site/Layout";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

const REASONS = [
  { value: "guest", label: "Be a guest" },
  { value: "sponsor", label: "Sponsor the show" },
  { value: "speaking", label: "Speaking" },
  { value: "general", label: "General" },
];

function Contact() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setState("busy");
    try {
      await submitLead({
        kind: String(f.get("reason") || "general"),
        name: String(f.get("name")),
        email: String(f.get("email")),
        message: String(f.get("message")),
        details: { website: String(f.get("website") || ""), page: "contact" },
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
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">Contact</p>
            <h1
              className="sm-display sm-h1"
              style={{ margin: "22px 0 28px", fontSize: "clamp(46px, 7vw, 92px)" }}
            >
              Write to the show.
            </h1>
            <p className="sm-lede">
              Pitch a guest, ask about sponsoring, or send in a money question. Replies come by
              email.
            </p>
            <div className="sm-rows" style={{ marginTop: 40 }}>
              {BRAND.email && (
                <div className="sm-row">
                  <span className="sm-num">E</span>
                  <div>
                    <b>Email</b>
                    <p>{BRAND.email}</p>
                  </div>
                </div>
              )}
              {BRAND.phone && (
                <div className="sm-row">
                  <span className="sm-num">P</span>
                  <div>
                    <b>Phone</b>
                    <p>{BRAND.phone}</p>
                  </div>
                </div>
              )}
              {BRAND.instagram && (
                <div className="sm-row">
                  <span className="sm-num">I</span>
                  <div>
                    <b>Instagram</b>
                    <p>{BRAND.instagram}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <form className="sm-form" onSubmit={send}>
            <Rule />
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="sm-legend">What is this about?</legend>
              <div className="sm-reasons">
                {REASONS.map((r, i) => (
                  <label key={r.value}>
                    <input
                      type="radio"
                      name="reason"
                      value={r.value}
                      defaultChecked={i === 0}
                      required
                    />
                    {r.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sm-two">
              <div className="sm-field">
                <label htmlFor="c-name">Your name</label>
                <input id="c-name" name="name" required autoComplete="name" />
              </div>
              <div className="sm-field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" />
              </div>
            </div>
            <div className="sm-field">
              <label htmlFor="c-web">Website or show link (optional)</label>
              <input id="c-web" name="website" type="url" placeholder="https://" />
            </div>
            <div className="sm-field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" required />
            </div>
            <div>
              <button className="sm-btn" disabled={state === "busy"}>
                {state === "busy" ? "Sending…" : "Send message"}
              </button>
            </div>
            <div aria-live="polite">
              {state === "ok" && (
                <p className="sm-status ok">
                  Thank you. Your message is in. You'll hear back by email.
                </p>
              )}
              {state === "err" && (
                <p className="sm-status err">
                  Your message didn't send. Please try again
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
