import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout, Rule } from "@/site/Layout";
import { Ledger, SubjectLedger } from "@/site/Ledger";
import { EPISODES, pad } from "@/site/episodes";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { BRAND, LISTEN_LINKS } from "@/brand";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  const latest = EPISODES[0];
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "subscribe",
        name: String(f.get("name") || "Listener"),
        email: String(f.get("email")),
        details: { source: "home" },
      });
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
            <p className="sm-eyebrow">A podcast for women</p>
            <h1 className="sm-display sm-h1" style={{ margin: "22px 0 28px" }}>
              Money, talked about quietly.
            </h1>
            <p className="sm-lede">
              {BRAND.name} is a calm hour about money. One topic per episode, plain words, and room
              to think. You can listen without a spreadsheet open.
            </p>
            <div
              className="sm-player"
              style={latest ? undefined : { display: "block" }}
              aria-label={latest ? "Latest episode" : "What the show asks"}
            >
              {latest && (
                <span className="sm-play" aria-hidden="true">
                  <svg width="16" height="18" viewBox="0 0 16 18">
                    <path d="M2 1l13 8-13 8z" fill="#F4EEE2" />
                  </svg>
                </span>
              )}

              <div>
                <small>
                  {latest ? `Latest · Episode ${pad(latest.no)}` : "A question we start with"}
                </small>
                <div style={{ fontWeight: 500 }}>
                  {latest ? latest.title : "What did you learn about money at home?"}
                </div>
                {latest && <div className="sm-track" />}
              </div>
              {latest && <small className="sm-num">{latest.length}</small>}
            </div>
            <p style={{ marginTop: 22, fontSize: 15 }}>
              {LISTEN_LINKS.length > 0 ? (
                <>
                  Listen on{" "}
                  {LISTEN_LINKS.map((l, i) => (
                    <span key={l.label}>
                      {i > 0 && ", "}
                      <a className="sm-link" href={l.href}>
                        {l.label}
                      </a>
                    </span>
                  ))}
                </>
              ) : (
                <Link to="/episodes" className="sm-link">
                  See what we talk about
                </Link>
              )}
            </p>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="host-desk.webp"
              alt="A woman at a sunlit desk reviewing paper notes with a pen"
              className="sm-hero-photo"
            />
            <figcaption className="sm-caption">
              <span>{BRAND.host ? `${BRAND.host}, host` : "Paper, a pen and an hour"}</span>
              <span className="sm-num">Vol. 01</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sm-section">
        <div className="sm-wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: 24,
              flexWrap: "wrap",
              marginBottom: 28,
            }}
          >
            <div>
              <p className="sm-eyebrow">{latest ? "Recent entries" : "What we talk about"}</p>
              <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
                The ledger
              </h2>
            </div>
            <Link to="/episodes" className="sm-link">
              {latest ? "Every episode" : "Every topic"}
            </Link>
          </div>
          <Rule />
          <div style={{ height: 18 }} />
          {latest ? <Ledger items={EPISODES.slice(0, 4)} /> : <SubjectLedger limit={4} />}
        </div>
      </section>

      <section className="sm-section">
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">How the show works</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              A slower way to learn about money.
            </h2>
          </div>
          <div className="sm-rows">
            <div className="sm-row">
              <span className="sm-num">01</span>
              <div>
                <b>One topic, all the way through</b>
                <p>Each episode stays with a single question until it feels settled.</p>
              </div>
            </div>
            <div className="sm-row">
              <span className="sm-num">02</span>
              <div>
                <b>Guests who explain without talking down</b>
                <p>Planners, writers and women who have done the thing themselves.</p>
              </div>
            </div>
            <div className="sm-row">
              <span className="sm-num">03</span>
              <div>
                <b>A small next step at the end</b>
                <p>Every conversation closes with one thing you can do this week.</p>
              </div>
            </div>
            <div className="sm-row">
              <span className="sm-num">04</span>
              <div>
                <b>No shame in the room</b>
                <p>Where you start is fine. The show meets you there.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sm-band">
        <div className="sm-wrap sm-split" style={{ alignItems: "end" }}>
          <div>
            <p className="sm-eyebrow">The Sunday letter</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              A calm note about money.
            </h2>
            <p className="sm-lede" style={{ marginTop: 18 }}>
              One email from the show, with notes from the conversation and a small step to try.
            </p>
          </div>
          <form className="sm-form" onSubmit={subscribe} aria-describedby="sub-status">
            <div className="sm-two">
              <div className="sm-field">
                <label htmlFor="sub-name" style={{ color: "var(--sm-cream)" }}>
                  First name
                </label>
                <input
                  id="sub-name"
                  name="name"
                  autoComplete="given-name"
                  style={{ color: "var(--sm-cream)", borderColor: "#6b7590" }}
                />
              </div>
              <div className="sm-field">
                <label htmlFor="sub-email" style={{ color: "var(--sm-cream)" }}>
                  Email
                </label>
                <input
                  id="sub-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  style={{ color: "var(--sm-cream)", borderColor: "#6b7590" }}
                />
              </div>
            </div>
            <div>
              <button
                className="sm-btn"
                disabled={state === "busy"}
                style={{
                  background: "var(--sm-brass)",
                  borderColor: "var(--sm-brass)",
                  color: "var(--sm-navy)",
                }}
              >
                {state === "busy" ? "Adding you…" : "Get the letter"}
              </button>
            </div>
            <div id="sub-status" aria-live="polite">
              {state === "ok" && (
                <p className="sm-status ok">You're on the list. Thank you for being here.</p>
              )}
              {state === "err" && (
                <p className="sm-status err">
                  That didn't go through. Please try again in a moment.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <section className="sm-section">
        <div className="sm-wrap">
          <Photo
            name="ledger-lamp.webp"
            alt="A brass desk lamp over an open ledger book beside headphones"
            className="sm-wide-photo"
            loading="lazy"
          />
          <div className="sm-caption">
            <span>A lamp, a ledger and time to think</span>
            <span className="sm-num">p. 02</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
