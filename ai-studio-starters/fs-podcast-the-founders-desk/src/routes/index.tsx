import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";
import { EPISODES, LATEST, pad } from "@/site/episodes";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  const latest = LATEST;
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap fd-hero-grid">
          <div className="fd-numeral fd-rise" data-num={pad(latest.n)}>
            <p className="fd-kicker">A podcast hosted by {BRAND.host}</p>
            <h1 className="fd-h1">Women who build companies, in their own words.</h1>
            <p className="fd-lede" style={{ marginTop: 32 }}>
              Long conversations with founders about the decisions behind the work. How the first
              customers came in, <em>what the money looked like</em>, and what they would do again.
            </p>
            <div className="fd-hero-meta">
              <Link to="/episodes" className="fd-btn">
                Listen to the latest
              </Link>
              <a className="fd-link" href={BRAND.listen.apple}>
                Apple
              </a>
              <a className="fd-link" href={BRAND.listen.spotify}>
                Spotify
              </a>
              <a className="fd-link" href={BRAND.listen.youtube}>
                YouTube
              </a>
            </div>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="founder-studio.webp"
              alt="A founder standing in her studio office in natural light"
              className="fd-photo"
              style={{ aspectRatio: "2 / 3" }}
            />
            <figcaption className="fd-cap">
              Photo placeholder. Swap in your own portrait.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div className="fd-numeral is-small" data-num={pad(latest.n)}>
            <p className="fd-kicker">Latest episode · No. {pad(latest.n)}</p>
            <h2 className="fd-h2">{latest.title}</h2>
          </div>
          <div className="fd-col-rule">
            <p className="fd-drop">
              {latest.summary} This block is the place for a short paragraph that sets the scene:
              who the guest is, the company she built, and the moment the conversation turns.
            </p>
            <div className="fd-player" aria-label="Episode player design">
              <span className="fd-play" aria-hidden="true" />
              <div>
                <strong style={{ fontFamily: "var(--fd-display)" }}>Episode {pad(latest.n)}</strong>{" "}
                <small>· {latest.length}</small>
                <div className="fd-wave" aria-hidden="true" />
              </div>
            </div>
            <p style={{ marginTop: 28 }}>
              <Link to="/episodes" className="fd-link">
                All episodes
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="fd-sec">
        <div className="fd-wrap fd-spread is-flip">
          <figure style={{ margin: 0 }}>
            <Photo
              name="interview-table.webp"
              alt="Two women recording an interview across a table with microphones"
              className="fd-photo"
              style={{ aspectRatio: "3 / 2" }}
              loading="lazy"
            />
            <figcaption className="fd-cap">In the studio. Photo placeholder.</figcaption>
          </figure>
          <figure className="fd-pull" style={{ alignSelf: "center" }}>
            <blockquote>
              &ldquo;Add a short line from a real guest here. One sentence that stopped you
              mid-interview.&rdquo;
            </blockquote>
            <figcaption>Placeholder pull quote · Guest name, Episode 00</figcaption>
          </figure>
        </div>
      </section>

      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <p className="fd-kicker">From the archive</p>
          <ol className="fd-eps">
            {EPISODES.slice(1, 4).map((e) => (
              <li className="fd-ep" key={e.n}>
                <span className="fd-ep-n" aria-hidden="true">
                  {pad(e.n)}
                </span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.guest}</p>
                </div>
                <div className="fd-ep-meta">
                  {e.topic}
                  <br />
                  {e.length}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Subscribe />
    </Layout>
  );
}

function Subscribe() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      await submitLead({
        kind: "subscribe",
        name: email.split("@")[0] || "Subscriber",
        email,
        details: { source: "home" },
      });
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <section className="fd-sec">
      <div className="fd-wrap fd-spread">
        <div className="fd-numeral is-small" data-num="Fri">
          <h2 className="fd-h2">One letter on Friday.</h2>
        </div>
        <div className="fd-col-rule">
          <p className="fd-lede">
            The week&rsquo;s episode, the notes I kept from it, and a question for you to sit with.
            Unsubscribe any time.
          </p>
          {state === "ok" ? (
            <div className="fd-ok" role="status">
              <h3>You&rsquo;re on the list.</h3>
              <p style={{ margin: 0 }}>The next letter arrives Friday.</p>
            </div>
          ) : (
            <form className="fd-form" onSubmit={onSubmit} style={{ maxWidth: 520 }}>
              <div className="fd-field">
                <label htmlFor="sub-email">Email address</label>
                <input
                  id="sub-email"
                  className="fd-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
              {state === "err" && (
                <p className="fd-err" role="alert">
                  That didn&rsquo;t go through. Please try again.
                </p>
              )}
              <div>
                <button className="fd-btn" disabled={state === "busy"}>
                  {state === "busy" ? "Sending" : "Subscribe"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
