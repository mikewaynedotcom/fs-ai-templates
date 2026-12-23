import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { EPISODES, SUBJECTS } from "@/site/episodes";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Subscribe() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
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
      setState("done");
    } catch {
      setState("error");
    }
  }
  return (
    <section className="strip" aria-labelledby="sub-h">
      <div className="wrap">
        <div>
          <p className="kicker" style={{ color: "#e9b4a8" }}>
            The Sunday edition
          </p>
          <h2 className="h2" id="sub-h">
            A story from the stoop, in your inbox.
          </h2>
          <p style={{ margin: 0 }}>
            A short letter from the show about a block and the people who hold it together.
          </p>
        </div>
        {state === "done" ? (
          <p role="status" style={{ fontFamily: "var(--display)", fontWeight: 700 }}>
            You're on the list. Thank you for pulling up a step.
          </p>
        ) : (
          <form onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="sub-name">
              First name
            </label>
            <input id="sub-name" name="name" placeholder="First name" autoComplete="given-name" />
            <label className="sr-only" htmlFor="sub-email">
              Email
            </label>
            <input
              id="sub-email"
              name="email"
              type="email"
              required
              placeholder="Email address"
              autoComplete="email"
            />
            <button className="btn" disabled={state === "busy"}>
              {state === "busy" ? "Adding you" : "Subscribe"}
            </button>
            {state === "error" && (
              <p role="alert" style={{ width: "100%", margin: 0 }}>
                That didn't go through. Please try again in a moment.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

function Home() {
  const lead = EPISODES[0];
  const rest = EPISODES.slice(1);
  return (
    <Layout>
      <div className="wrap">
        <div className="sheet reveal">
          <article className="col c8">
            <p className="kicker">Brooklyn stories, told from the steps</p>
            <h1 className="h1">The block remembers everything. We just sit down and ask.</h1>
            <p className="deck" style={{ marginTop: "1.2rem" }}>
              {BRAND.name} is a podcast of Brooklyn neighborhood stories, told by the women who live
              them and recorded where the talking already happens.
            </p>
            <figure className="fig" style={{ marginTop: "1.6rem" }}>
              <Photo
                name="stoop-golden-hour.webp"
                alt="Two women talking on a brownstone stoop in late golden light"
                fetchPriority="high"
              />
              <figcaption>Late light on a stoop, a good hour for talking.</figcaption>
            </figure>
          </article>
          <aside className="col c4">
            {lead ? (
              <>
                <p className="kicker">Latest episode</p>
                <span className="sign">{lead.street}</span>
                <h2 className="h3" style={{ marginTop: ".8rem", fontSize: "1.6rem" }}>
                  {lead.title}
                </h2>
                <p style={{ color: "var(--ink-soft)" }}>{lead.summary}</p>
                <div className="player">
                  <span className="player-btn" aria-hidden="true" />
                  <div className="player-bar" />
                  <div className="player-meta">
                    <span>Ep. {lead.no}</span>
                    <span>{lead.length}</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="kicker">Pull up a step</p>
                <span className="sign">{BRAND.borough}</span>
                <h2 className="h3" style={{ marginTop: ".8rem", fontSize: "1.6rem" }}>
                  Who on your block knows everybody's story?
                </h2>
                <p style={{ color: "var(--ink-soft)" }}>
                  She remembers who lived upstairs and what used to be on the corner. She is exactly
                  who this show wants to sit down with.
                </p>
                <Link to="/contact" className="btn brick">
                  Tell us about her
                </Link>
              </>
            )}
            <div className="links-row" style={{ marginTop: "1.2rem" }}>
              {BRAND.listen.map((l) => (
                <a key={l.label} className="btn" href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
              ))}
            </div>
          </aside>
        </div>

        <div className="section-head">
          <h2>{lead ? "From the back issues" : "What we talk about"}</h2>
          <Link to="/episodes">{lead ? "All episodes" : "All topics"}</Link>
        </div>
        <div className="sheet" style={{ paddingTop: "1.4rem" }}>
          {rest.slice(0, 3).map((ep, i) => (
            <article key={ep.no} className={`col ${i === 0 ? "c5" : "c3"}`}>
              <span className={`sign${i === 0 ? " brick" : ""}`}>{ep.topic}</span>
              <h3 className="h3" style={{ marginTop: ".8rem" }}>
                {ep.title}
              </h3>
              <p style={{ color: "var(--ink-soft)", margin: 0 }}>{ep.summary}</p>
              <p className="byline" style={{ marginTop: ".6rem" }}>
                Episode {ep.no} · {ep.length}
              </p>
            </article>
          ))}
          {!lead &&
            SUBJECTS.slice(0, 3).map((s, i) => (
              <article key={s.topic} className={`col ${i === 0 ? "c5" : "c3"}`}>
                <span className={`sign${i === 0 ? " brick" : ""}`}>{s.topic}</span>
                <h3 className="h3" style={{ marginTop: ".8rem" }}>
                  {s.title}
                </h3>
                <p style={{ color: "var(--ink-soft)", margin: 0 }}>{s.summary}</p>
              </article>
            ))}
          <aside className="col c4" style={{ gridColumn: "span 4" }}>
            <figure className="fig tall">
              <Photo
                name="brownstone-corner.webp"
                alt="A quiet Brooklyn corner lined with brownstones and a street tree"
                loading="lazy"
              />
              <figcaption>Every block has a few people who know its whole story.</figcaption>
            </figure>
          </aside>
        </div>

        <div className="section-head">
          <h2>Why we sit down and ask</h2>
          <Link to="/about">About {BRAND.host || "the show"}</Link>
        </div>
        <div className="sheet">
          <div className="col c8 cols-text">
            <p className="dropcap">
              Every stoop in this borough has a woman on it who knows who moved in, who moved out
              and what the corner looked like before the new building went up. Those stories rarely
              get written down.
            </p>
            <p>
              This show records them. Each episode is one conversation with one guest, about the
              block she knows best.
            </p>
            <p>
              Some weeks it is about food. Some weeks it is about rent, faith or a business that
              started at the kitchen table. It is always about a place, and the people who hold it
              together.
            </p>
            <p>If you have a neighbor who should be on the show, send her name our way.</p>
          </div>
          <aside className="col c4">
            <h3 className="h3">Know a good storyteller?</h3>
            <p style={{ color: "var(--ink-soft)" }}>
              A first name, the block and one story she tells well is plenty to start with.
            </p>
            <div style={{ marginTop: "1.2rem" }}>
              <Link to="/contact" className="btn brick">
                Suggest a neighbor
              </Link>
            </div>
          </aside>
        </div>
      </div>
      <Subscribe />
    </Layout>
  );
}
