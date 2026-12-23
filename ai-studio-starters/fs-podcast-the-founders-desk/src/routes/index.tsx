import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";
import { EPISODES, SUBJECTS, pad } from "@/site/episodes";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  const latest = EPISODES[0];
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap fd-hero-grid">
          <div className="fd-numeral fd-rise" data-num={pad(latest?.n ?? 1)}>
            <p className="fd-kicker">
              {BRAND.host ? `A podcast hosted by ${BRAND.host}` : "A podcast for women founders"}
            </p>
            <h1 className="fd-h1">Women who build companies, in their own words.</h1>
            <p className="fd-lede" style={{ marginTop: 32 }}>
              Long conversations with founders about the decisions behind the work. How the first
              customers came in, <em>what the money looked like</em>, and what they would do again.
            </p>
            <div className="fd-hero-meta">
              <Link to="/episodes" className="fd-btn">
                {latest ? "Listen to the latest" : "See what we ask"}
              </Link>
              {LISTEN_LINKS.map((l) => (
                <a key={l.label} className="fd-link" href={l.href}>
                  {l.label}
                </a>
              ))}
              {LISTEN_LINKS.length === 0 && (
                <Link to="/contact" className="fd-link">
                  Suggest a guest
                </Link>
              )}
            </div>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="founder-studio.webp"
              alt="A founder standing in her studio office in natural light"
              className="fd-photo"
              style={{ aspectRatio: "2 / 3" }}
            />
          </figure>
        </div>
      </section>

      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div className="fd-numeral is-small" data-num={pad(latest?.n ?? 2)}>
            <p className="fd-kicker">
              {latest ? `Latest episode · No. ${pad(latest.n)}` : "The first question"}
            </p>
            <h2 className="fd-h2">{latest ? latest.title : SUBJECTS[0].title}</h2>
          </div>
          <div className="fd-col-rule">
            <p className="fd-drop">
              {latest
                ? latest.summary
                : "Every company has a first customer, and she usually remembers the day. It might have been a friend of a friend, or a stranger who took a chance on a website made over one weekend. We start there because the first yes says a lot about everything that follows."}
            </p>
            {latest && (
              <div className="fd-player">
                <span className="fd-play" aria-hidden="true" />
                <div>
                  <strong style={{ fontFamily: "var(--fd-display)" }}>
                    {`Episode ${pad(latest.n)}`}
                  </strong>{" "}
                  <small>· {latest.length}</small>
                  <div className="fd-wave" aria-hidden="true" />
                </div>
              </div>
            )}

            <p style={{ marginTop: 28 }}>
              <Link to="/episodes" className="fd-link">
                {latest ? "All episodes" : "All questions"}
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
          </figure>
          <figure className="fd-pull" style={{ alignSelf: "center" }}>
            <blockquote>What would you do again, exactly the same way?</blockquote>
            <figcaption>The question we close with</figcaption>
          </figure>
        </div>
      </section>

      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <p className="fd-kicker">{latest ? "From the archive" : "More of what we ask"}</p>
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
            {!latest &&
              SUBJECTS.slice(1, 4).map((s, i) => (
                <li className="fd-ep" key={s.topic}>
                  <span className="fd-ep-n" aria-hidden="true">
                    {i + 2}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </div>
                  <div className="fd-ep-meta">{s.topic}</div>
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
        <div className="fd-numeral is-small" data-num="@">
          <h2 className="fd-h2">A letter worth opening.</h2>
        </div>
        <div className="fd-col-rule">
          <p className="fd-lede">
            Notes from the show, and a question to take into your own company. Unsubscribe any time.
          </p>
          {state === "ok" ? (
            <div className="fd-ok" role="status">
              <h3>You&rsquo;re on the list.</h3>
              <p style={{ margin: 0 }}>Thank you for reading along.</p>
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
