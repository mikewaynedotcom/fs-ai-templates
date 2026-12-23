import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout from "@/site/Layout";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

const REASONS = [
  { id: "guest", label: "Be a guest" },
  { id: "sponsor", label: "Sponsor the show" },
  { id: "speaking", label: "Speaking" },
  { id: "general", label: "Something else" },
] as const;

function Contact() {
  const [reason, setReason] = useState<string>("guest");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await submitLead({
        kind: reason,
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        message: String(f.get("message") ?? ""),
        details: { reason, link: String(f.get("link") ?? "") },
      });
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="sw-row">
        <p className="sw-note">
          Contact
          <i>Every note gets read</i>
        </p>
        <div className="sw-main">
          <h1>
            Write to <em>us</em>.
          </h1>
          <p className="sw-lede">
            Guest ideas, sponsor questions and speaking requests all come here. We reply by email.
          </p>
          {state === "ok" ? (
            <div className="sw-ok" role="status">
              <h3>Thank you. Your note arrived.</h3>
              <p>We'll reply to the email you gave.</p>
            </div>
          ) : (
            <form className="sw-form" onSubmit={onSubmit} style={{ marginTop: "2.5rem" }}>
              <div className="sw-field">
                <fieldset>
                  <legend>What is this about?</legend>
                  <div className="sw-radios">
                    {REASONS.map((r) => (
                      <label key={r.id}>
                        <input
                          type="radio"
                          name="reason"
                          value={r.id}
                          checked={reason === r.id}
                          onChange={() => setReason(r.id)}
                        />
                        {r.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
              <div className="sw-field">
                <label htmlFor="c-name">Your name</label>
                <input id="c-name" name="name" required autoComplete="name" />
              </div>
              <div className="sw-field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="sw-field">
                <label htmlFor="c-link">Website or show link (optional)</label>
                <input id="c-link" name="link" type="url" placeholder="https://" />
              </div>
              <div className="sw-field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" name="message" required />
              </div>
              {state === "err" ? (
                <p className="sw-err" role="alert">
                  Something went wrong sending that. Please try again.
                </p>
              ) : null}
              <div>
                <button className="sw-btn" disabled={state === "sending"}>
                  {state === "sending" ? "Sending" : "Send note"}
                </button>
              </div>
            </form>
          )}
        </div>
        <div className="sw-aside">
          <p className="sw-note" style={{ paddingTop: 0 }}>
            Direct
          </p>
          <p className="sw-small" style={{ marginTop: ".75rem" }}>
            {BRAND.email && (
              <a className="sw-link" style={{ display: "block" }} href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            )}
            {BRAND.phone && <span style={{ display: "block" }}>{BRAND.phone}</span>}
            {BRAND.instagram && BRAND.instagramUrl && (
              <a className="sw-link" style={{ display: "block" }} href={BRAND.instagramUrl}>
                {BRAND.instagram}
              </a>
            )}
            {!BRAND.email && !BRAND.phone && "Use the form and we'll write back by email."}
          </p>
        </div>
      </section>
    </Layout>
  );
}
