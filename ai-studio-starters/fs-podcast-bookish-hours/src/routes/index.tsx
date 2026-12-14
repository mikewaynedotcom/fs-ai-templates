import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { EPISODES, EpisodeCard } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      <div className="wrap">
        <section className="hero">
          <div>
            <div className="plate">
              <span className="corner c1" />
              <span className="corner c2" />
              <span className="corner c3" />
              <span className="corner c4" />
              <div className="plate-label">Ex libris</div>
              <h1 className="plate-name">{BRAND.name}</h1>
              <div className="plate-rule">A book club podcast</div>
            </div>
            <p className="lede" style={{ marginTop: 40 }}>
              One book at a time, read slowly and talked through honestly. New episodes every week,
              and a members club that reads along each month.
            </p>
            <div
              style={{
                display: "flex",
                gap: 24,
                alignItems: "center",
                flexWrap: "wrap",
                marginTop: 28,
              }}
            >
              <Link to="/episodes" className="btn">
                Browse the catalog
              </Link>
              <Link to="/members" className="link-arrow">
                Join the reading club
              </Link>
            </div>
            <div className="listen" aria-label="Listen on">
              <span className="muted">Listen on</span>
              <a href={BRAND.listen.apple}>Apple Podcasts</a>
              <a href={BRAND.listen.spotify}>Spotify</a>
              <a href={BRAND.listen.youtube}>YouTube</a>
            </div>
          </div>
          <figure className="hero-photo" style={{ margin: 0 }}>
            <Photo
              name="reader-armchair.webp"
              alt="A woman reading in an armchair by lamp light, headphones around her neck, books stacked beside her"
            />
            <figcaption>
              <span>Hosted by {BRAND.host}</span>
              <span>New episodes weekly</span>
            </figcaption>
          </figure>
        </section>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Recently shelved</div>
              <h2 className="display h-lg" style={{ marginTop: 10 }}>
                Latest episodes
              </h2>
            </div>
            <p className="muted" style={{ margin: 0, maxWidth: "48ch" }}>
              Every episode is filed like a library card, by number and shelf. Pick a shelf you love
              or start at the top.
            </p>
          </div>
          <ul className="catalog">
            {EPISODES.slice(0, 3).map((ep) => (
              <EpisodeCard key={ep.no} ep={ep} />
            ))}
          </ul>
          <p style={{ marginTop: 28 }}>
            <Link to="/episodes" className="link-arrow">
              See the full catalog
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo
            name="shelf-plant.webp"
            alt="A shelf of well-worn books beside a small trailing plant"
            loading="lazy"
          />
          <div>
            <div className="eyebrow">The reading club</div>
            <h2 className="display h-lg" style={{ margin: "10px 0 18px" }}>
              Read along with us each month
            </h2>
            <p className="muted" style={{ maxWidth: "46ch" }}>
              Members get the next book a month early, a monthly live discussion, and a quiet place
              to share notes in the margins.
            </p>
            <Link to="/members" className="btn" style={{ marginTop: 18 }}>
              See membership
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Listener notes</div>
            <div className="dashed" style={{ marginTop: 16 }}>
              Add a real listener note here, with their name and permission.
            </div>
          </div>
          <Subscribe />
        </div>
      </section>
    </Layout>
  );
}

function Subscribe() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "subscribe",
        name: String(f.get("name") || "Reader"),
        email: String(f.get("email") || ""),
        details: { source: "home" },
      });
      setState("ok");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("err");
    }
  }
  if (state === "ok")
    return (
      <div className="ok" role="status">
        <strong>You're on the list.</strong> The next book announcement lands in your inbox first.
      </div>
    );
  return (
    <form className="form" onSubmit={onSubmit}>
      <h2 className="display h-md">Get the next book first</h2>
      <p className="muted" style={{ margin: 0 }}>
        One short letter when we pick a new book. Nothing else.
      </p>
      <div className="row2">
        <div className="field">
          <label htmlFor="s-name">First name</label>
          <input id="s-name" name="name" autoComplete="given-name" />
        </div>
        <div className="field">
          <label htmlFor="s-email">Email</label>
          <input id="s-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>
      {state === "err" && (
        <p className="err" role="alert">
          {msg}
        </p>
      )}
      <div>
        <button className="btn" disabled={state === "busy"}>
          {state === "busy" ? "Saving..." : "Subscribe"}
        </button>
      </div>
    </form>
  );
}
