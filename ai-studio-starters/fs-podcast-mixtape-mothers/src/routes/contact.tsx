import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";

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
  const [err, setErr] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const kind = String(fd.get("reason") || "general");
    setState("busy");
    try {
      await submitLead({
        kind,
        name: String(fd.get("name") || ""),
        email: String(fd.get("email") || ""),
        message: String(fd.get("message") || ""),
        details: {
          reason: REASONS.find((r) => r.value === kind)?.label ?? kind,
          song: String(fd.get("song") || ""),
        },
      });
      setState("ok");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="mm-phero">
        <div className="mm-wrap">
          <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
            Contact
          </p>
          <h1 className="mm-d">Send us a note.</h1>
          <p className="lede">
            Guest pitches, sponsorships, speaking requests or a simple hello. Every message gets
            read.
          </p>
        </div>
      </section>
      <section className="mm-sec">
        <div className="mm-wrap mm-two">
          <div className="mm-prose">
            <p className="mm-eyebrow">
              {BRAND.email || BRAND.phone ? "Other ways to reach us" : "What to send"}
            </p>
            {BRAND.email && (
              <p>
                <a className="mm-link" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </p>
            )}
            {BRAND.phone && <p>{BRAND.phone}</p>}
            {BRAND.instagram && BRAND.instagramUrl && (
              <p>
                <a className="mm-link" href={BRAND.instagramUrl}>
                  {BRAND.instagram}
                </a>
              </p>
            )}
            {!BRAND.email && !BRAND.phone && (
              <p>One song, and a line or two about where you were when it mattered.</p>
            )}
          </div>
          {state === "ok" ? (
            <div className="mm-alert ok" role="status">
              <p className="mm-d" style={{ fontSize: "1.6rem", marginBottom: ".5rem" }}>
                Got it. Thank you.
              </p>
              <p style={{ margin: 0 }}>Your note is in. We reply by email.</p>
            </div>
          ) : (
            <form className="mm-form" onSubmit={onSubmit}>
              <div className="mm-field">
                <fieldset>
                  <legend>Reason</legend>
                  <div className="mm-chips">
                    {REASONS.map((r, i) => (
                      <label key={r.value}>
                        <input
                          type="radio"
                          name="reason"
                          value={r.value}
                          defaultChecked={i === 0}
                        />
                        {r.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
              <div className="row2">
                <div className="mm-field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" name="name" required autoComplete="name" />
                </div>
                <div className="mm-field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>
              <div className="mm-field">
                <label htmlFor="c-song">One song that shaped your motherhood (optional)</label>
                <input id="c-song" name="song" />
              </div>
              <div className="mm-field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" name="message" required />
              </div>
              {state === "err" && (
                <p className="mm-alert err" role="alert">
                  {err}
                </p>
              )}
              <div>
                <button className="mm-btn" disabled={state === "busy"}>
                  {state === "busy" ? "Sending" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
