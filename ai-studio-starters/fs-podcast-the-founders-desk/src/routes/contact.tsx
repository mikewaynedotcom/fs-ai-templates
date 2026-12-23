import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

const REASONS = [
  { v: "guest", label: "Be a guest" },
  { v: "sponsor", label: "Sponsor the show" },
  { v: "speaking", label: "Speaking" },
  { v: "general", label: "General" },
];

function Contact() {
  const [reason, setReason] = useState("guest");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: reason,
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        message: String(f.get("message") || ""),
        details: {
          reason,
          company: String(f.get("company") || ""),
          link: String(f.get("link") || ""),
        },
      });
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap fd-spread">
          <div className="fd-numeral" data-num="@">
            <p className="fd-kicker">Contact</p>
            <h1 className="fd-h1">Write to the desk.</h1>
            <p className="fd-lede" style={{ marginTop: 28 }}>
              Guest pitches, sponsorships, speaking requests and notes from listeners all land here.
              Every one gets read, and we reply by email.
            </p>
            <p style={{ marginTop: 32, color: "var(--fd-mute)", fontSize: 16 }}>
              {[BRAND.email, BRAND.phone].filter(Boolean).map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </p>
          </div>
          <div className="fd-col-rule">
            {state === "ok" ? (
              <div className="fd-ok" role="status">
                <h3>Thank you. It&rsquo;s here.</h3>
                <p style={{ margin: 0 }}>Your note is in. We reply by email.</p>
              </div>
            ) : (
              <form className="fd-form" onSubmit={onSubmit}>
                <fieldset className="fd-reasons">
                  <legend className="fd-legend">What is this about?</legend>
                  {REASONS.map((r) => (
                    <label key={r.v}>
                      <input
                        type="radio"
                        name="reason"
                        value={r.v}
                        checked={reason === r.v}
                        onChange={() => setReason(r.v)}
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="fd-row">
                  <div className="fd-field">
                    <label htmlFor="c-name">Your name</label>
                    <input
                      id="c-name"
                      name="name"
                      className="fd-input"
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="fd-field">
                    <label htmlFor="c-email">Email</label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      className="fd-input"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="fd-row">
                  <div className="fd-field">
                    <label htmlFor="c-company">Company</label>
                    <input
                      id="c-company"
                      name="company"
                      className="fd-input"
                      autoComplete="organization"
                    />
                  </div>
                  <div className="fd-field">
                    <label htmlFor="c-link">Website or link</label>
                    <input
                      id="c-link"
                      name="link"
                      className="fd-input"
                      type="url"
                      placeholder="https://"
                    />
                  </div>
                </div>
                <div className="fd-field">
                  <label htmlFor="c-msg">
                    {reason === "guest" ? "Who should we hear from, and why now?" : "Your message"}
                  </label>
                  <textarea id="c-msg" name="message" className="fd-input" required />
                </div>
                {state === "err" && (
                  <p className="fd-err" role="alert">
                    Something went wrong sending that. Please try again
                    {BRAND.email && `, or email ${BRAND.email}`}.
                  </p>
                )}
                <div>
                  <button className="fd-btn" disabled={state === "busy"}>
                    {state === "busy" ? "Sending" : "Send it"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
