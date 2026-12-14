import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

const STATS = [
  { v: "00K", l: "Monthly downloads (add your real numbers)" },
  { v: "00%", l: "Listeners who are women (add your real numbers)" },
  { v: "00", l: "Episodes published (add your real numbers)" },
  { v: "00%", l: "Newsletter open rate (add your real numbers)" },
];

function Sponsors() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "sponsor",
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        message: String(f.get("message") || ""),
        details: {
          company: String(f.get("company") || ""),
          budget: String(f.get("budget") || ""),
          timing: String(f.get("timing") || ""),
          source: "sponsors page",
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
        <div className="fd-wrap fd-hero-grid">
          <div className="fd-numeral" data-num="$">
            <p className="fd-kicker">Media kit</p>
            <h1 className="fd-h1">Sponsor a show women founders finish.</h1>
            <p className="fd-lede" style={{ marginTop: 28 }}>
              One sponsor per episode, read by the host, in a show built for people making real
              decisions about their companies.
            </p>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="interview-table.webp"
              alt="Two women recording an interview in the studio"
              className="fd-photo"
              style={{ aspectRatio: "4 / 5" }}
            />
          </figure>
        </div>
      </section>
      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <p className="fd-kicker">The audience · placeholders, add your real numbers</p>
          <div className="fd-stats">
            {STATS.map((s) => (
              <div className="fd-stat" key={s.l}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div>
            <p className="fd-kicker">Ways to partner</p>
            <h2 className="fd-h2">Placements</h2>
          </div>
          <div className="fd-col-rule">
            <ol className="fd-list">
              <li>
                <div>
                  <h3 className="fd-h3">Host-read mid-roll</h3>Sixty seconds in the host&rsquo;s own
                  words, recorded fresh for each episode. Rate: add your price.
                </div>
              </li>
              <li>
                <div>
                  <h3 className="fd-h3">Presenting sponsor for a season</h3>Your name on every
                  episode in the season, plus the Friday letter. Rate: add your price.
                </div>
              </li>
              <li>
                <div>
                  <h3 className="fd-h3">Newsletter feature</h3>A short paragraph in the Friday
                  letter with one link. Rate: add your price.
                </div>
              </li>
            </ol>
            <div className="fd-ph" style={{ marginTop: 32 }}>
              <strong>Your sponsor&rsquo;s logo</strong>Past partners go here once you have
              permission to name them.
            </div>
          </div>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div className="fd-numeral is-small" data-num="Q">
            <h2 className="fd-h2">Ask about dates.</h2>
            <p className="fd-lede">
              Tell me about your company and what you hope listeners do next. I reply with open
              dates and the full media kit.
            </p>
          </div>
          <div className="fd-col-rule">
            {state === "ok" ? (
              <div className="fd-ok" role="status">
                <h3>Inquiry received.</h3>
                <p style={{ margin: 0 }}>
                  You&rsquo;ll hear back within three business days with dates and rates.
                </p>
              </div>
            ) : (
              <form className="fd-form" onSubmit={onSubmit}>
                <div className="fd-row">
                  <div className="fd-field">
                    <label htmlFor="s-name">Your name</label>
                    <input
                      id="s-name"
                      name="name"
                      className="fd-input"
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="fd-field">
                    <label htmlFor="s-email">Work email</label>
                    <input
                      id="s-email"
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
                    <label htmlFor="s-co">Company</label>
                    <input
                      id="s-co"
                      name="company"
                      className="fd-input"
                      required
                      autoComplete="organization"
                    />
                  </div>
                  <div className="fd-field">
                    <label htmlFor="s-budget">Budget range</label>
                    <select id="s-budget" name="budget" className="fd-input" defaultValue="">
                      <option value="" disabled>
                        Choose one
                      </option>
                      <option>Under $2,500</option>
                      <option>$2,500 to $10,000</option>
                      <option>Over $10,000</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>
                <div className="fd-field">
                  <label htmlFor="s-time">When would you like to run?</label>
                  <input
                    id="s-time"
                    name="timing"
                    className="fd-input"
                    placeholder="Month or quarter"
                  />
                </div>
                <div className="fd-field">
                  <label htmlFor="s-msg">About your company</label>
                  <textarea id="s-msg" name="message" className="fd-input" required />
                </div>
                {state === "err" && (
                  <p className="fd-err" role="alert">
                    That didn&rsquo;t send. Please try again, or email {BRAND.email}.
                  </p>
                )}
                <div>
                  <button className="fd-btn" disabled={state === "busy"}>
                    {state === "busy" ? "Sending" : "Send inquiry"}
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
