import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout } from "@/site/Layout";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

const OPTIONS = [
  {
    title: "One episode",
    body: "A short read by the host at the top of one episode, written with you.",
  },
  {
    title: "A season of Sundays",
    body: "Your business on every episode for a season, plus a line in the letter to listeners.",
  },
  {
    title: "A block takeover",
    body: "An episode built around your street, with a neighbor of your choosing as guest.",
  },
];

function Sponsors() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "sponsor",
        name: String(f.get("name")),
        email: String(f.get("email")),
        message: String(f.get("message") || ""),
        details: {
          business: String(f.get("business")),
          neighborhood: String(f.get("neighborhood") || ""),
          interest: String(f.get("interest")),
          source: "sponsors",
        },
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
          <div className="col c7">
            <p className="kicker">Classifieds · Local business</p>
            <h1 className="h1">
              Put your shop in front of the neighbors who already walk past it.
            </h1>
            <p className="deck" style={{ marginTop: "1rem" }}>
              {BRAND.name} is a home for Brooklyn businesses that know their customers by name, from
              the bakery on the corner to the salon two doors down.
            </p>
          </div>
          <div className="col c5">
            <h2 className="h3">Who is listening</h2>
            <p style={{ color: "var(--ink-soft)" }}>
              People who love this borough and like hearing it described by the women who know it
              best. If your customers live nearby, they'll feel at home here.
            </p>
          </div>
        </div>
        <div className="section-head">
          <h2>Ways to sponsor</h2>
        </div>
        <div className="sheet" style={{ paddingTop: "1.4rem" }}>
          {OPTIONS.map((o, i) => (
            <div key={o.title} className={`col ${i === 0 ? "c5" : i === 1 ? "c4" : "c3"}`}>
              <span className={`sign${i === 1 ? " brick" : ""}`}>{`Option ${i + 1}`}</span>
              <h2 className="h3" style={{ marginTop: ".8rem" }}>
                {o.title}
              </h2>
              <p style={{ color: "var(--ink-soft)", margin: 0 }}>{o.body}</p>
            </div>
          ))}
        </div>
        <div className="section-head">
          <h2>Sponsorship inquiry</h2>
        </div>
        <div className="sheet">
          <div className="col c4">
            <p style={{ marginTop: 0 }}>
              Tell us about your business and the neighborhood you serve. We reply by email with
              dates and rates.
            </p>
          </div>
          <div className="col c8">
            {state === "done" ? (
              <div className="notice" role="status">
                <h3>Thank you. We have your inquiry.</h3>
                <p style={{ margin: 0 }}>The reply will come by email, with dates and rates.</p>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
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
                <div className="two">
                  <label>
                    Business name
                    <input name="business" required autoComplete="organization" />
                  </label>
                  <label>
                    Neighborhood
                    <input name="neighborhood" />
                  </label>
                </div>
                <label>
                  Which option interests you?
                  <select name="interest" defaultValue="One episode">
                    {OPTIONS.map((o) => (
                      <option key={o.title}>{o.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label>
                  Anything we should know
                  <textarea name="message" />
                </label>
                {state === "error" && (
                  <div className="notice err" role="alert">
                    <h3>That didn't send.</h3>
                    <p style={{ margin: 0 }}>
                      Please try again
                      {BRAND.email && `, or email ${BRAND.email}`}.
                    </p>
                  </div>
                )}
                <div>
                  <button className="btn brick" disabled={state === "busy"}>
                    {state === "busy" ? "Sending" : "Send inquiry"}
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
