import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout } from "@/site/Layout";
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
  { id: "general", label: "General" },
] as const;

function Contact() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [reason, setReason] = useState<string>("guest");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: reason,
        name: String(f.get("name")),
        email: String(f.get("email")),
        message: String(f.get("message") || ""),
        details: { neighborhood: String(f.get("neighborhood") || ""), reason, source: "contact" },
      });
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <Layout>
      <div className="wrap">
        <div className="sheet reveal">
          <div className="col c5">
            <p className="kicker">Letters to the stoop</p>
            <h1 className="h1">Write to the show.</h1>
            <p className="deck" style={{ marginTop: "1rem" }}>
              Pitch a story, suggest a neighbor or ask about sponsorship. Every note gets read.
            </p>
            <dl style={{ marginTop: "2rem", fontFamily: "var(--display)" }}>
              {BRAND.email && (
                <>
                  <dt className="byline">Email</dt>
                  <dd style={{ margin: "0 0 1rem" }}>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </dd>
                </>
              )}
              {BRAND.phone && (
                <>
                  <dt className="byline">Phone</dt>
                  <dd style={{ margin: "0 0 1rem" }}>{BRAND.phone}</dd>
                </>
              )}
              <dt className="byline">Recording in</dt>
              <dd style={{ margin: 0 }}>{BRAND.borough}</dd>
            </dl>
          </div>
          <div className="col c7">
            {state === "done" ? (
              <div className="notice" role="status">
                <h3>Thank you. Your note is in.</h3>
                <p style={{ margin: 0 }}>The reply will come by email.</p>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <fieldset className="reasons">
                  <legend>What is this about?</legend>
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
                </fieldset>
                <div className="two">
                  <label>
                    Your name
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" required autoComplete="email" />
                  </label>
                </div>
                <label>
                  Neighborhood (optional)
                  <input name="neighborhood" placeholder="Bed-Stuy, Flatbush, Sunset Park..." />
                </label>
                <label>
                  Your message
                  <textarea name="message" required />
                </label>
                {state === "error" && (
                  <div className="notice err" role="alert">
                    <h3>That didn't send.</h3>
                    <p style={{ margin: 0 }}>
                      Please try again
                      {BRAND.email && `, or email ${BRAND.email} directly`}.
                    </p>
                  </div>
                )}
                <div>
                  <button className="btn brick" disabled={state === "busy"}>
                    {state === "busy" ? "Sending" : "Send your note"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
