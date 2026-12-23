import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Band, Layout } from "@/site/Layout";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

const REASONS = [
  { kind: "guest", label: "Be a guest" },
  { kind: "sponsor", label: "Sponsor the show" },
  { kind: "speaking", label: "Speaking" },
  { kind: "general", label: "General" },
];

function Contact() {
  const [kind, setKind] = useState("guest");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await submitLead({
        kind,
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        message: String(f.get("message") ?? ""),
        details: {
          reason: REASONS.find((r) => r.kind === kind)?.label,
          role: String(f.get("role") ?? ""),
        },
      });
      setState("done");
    } catch {
      setState("error");
    }
  }
  return (
    <Layout>
      <Band time="19:00" label="Contact">
        <div className="ns-split">
          <div>
            <p className="ns-eyebrow">Contact</p>
            <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
              Write to the show.
            </h1>
            <p className="ns-prose ns-muted">
              Pitch a story, ask about sponsoring or invite the show to speak. We reply by email.
            </p>
            {(BRAND.email || BRAND.phone) && (
              <p className="ns-muted">
                {BRAND.email}
                {BRAND.email && BRAND.phone && <br />}
                {BRAND.phone}
              </p>
            )}
          </div>
          {state === "done" ? (
            <div className="ns-status" role="status">
              <p className="ns-display" style={{ fontSize: "1.5rem", margin: "0 0 .5rem" }}>
                Thank you. Your note is in.
              </p>
              <p style={{ margin: 0 }}>
                We read every message and will reply to the email you gave.
              </p>
            </div>
          ) : (
            <form className="ns-form" onSubmit={onSubmit}>
              <fieldset className="ns-reasons">
                <legend className="ns-legend" style={{ marginBottom: ".5rem" }}>
                  What is this about?
                </legend>
                {REASONS.map((r) => (
                  <label key={r.kind}>
                    <input
                      type="radio"
                      name="reason"
                      value={r.kind}
                      checked={kind === r.kind}
                      onChange={() => setKind(r.kind)}
                    />
                    <span>{r.label}</span>
                  </label>
                ))}
              </fieldset>
              <div className="ns-field">
                <label htmlFor="c-name">Your name</label>
                <input id="c-name" name="name" className="ns-input" required autoComplete="name" />
              </div>
              <div className="ns-field">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  className="ns-input"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="ns-field">
                <label htmlFor="c-role">Your work or company (optional)</label>
                <input id="c-role" name="role" className="ns-input" />
              </div>
              <div className="ns-field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" name="message" className="ns-input" required />
              </div>
              {state === "error" && (
                <p className="ns-status err" role="alert">
                  Your message didn't send. Please try again
                  {BRAND.email && `, or email ${BRAND.email}`}.
                </p>
              )}
              <div>
                <button className="ns-btn primary" disabled={state === "sending"}>
                  {state === "sending" ? "Sending" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </Band>
    </Layout>
  );
}
