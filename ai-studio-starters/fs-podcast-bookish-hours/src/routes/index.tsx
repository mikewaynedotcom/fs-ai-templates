import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { EPISODES, EpisodeCard, SHELVES, ShelfCard } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  const published = EPISODES.length > 0;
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
              One book at a time, read slowly and talked through honestly. There is a members club
              too, for anyone who wants to read along.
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
            {LISTEN_LINKS.length > 0 && (
              <div className="listen" aria-label="Listen on">
                <span className="muted">Listen on</span>
                {LISTEN_LINKS.map((l) => (
                  <a key={l.label} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <figure className="hero-photo" style={{ margin: 0 }}>
            <Photo
              name="reader-armchair.webp"
              alt="A woman reading in an armchair by lamp light, headphones around her neck, books stacked beside her"
            />
            <figcaption>
              <span>{BRAND.host ? `Hosted by ${BRAND.host}` : "A chair, a lamp, a good book"}</span>
            </figcaption>
          </figure>
        </section>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">{published ? "Recently shelved" : "From our shelves"}</div>
              <h2 className="display h-lg" style={{ marginTop: 10 }}>
                {published ? "Latest episodes" : "What we read"}
              </h2>
            </div>
            <p className="muted" style={{ margin: 0, maxWidth: "48ch" }}>
              Everything here is filed like a library card. Pick a shelf you love, or start at the
              top.
            </p>
          </div>
          <ul className="catalog">
            {EPISODES.slice(0, 3).map((ep) => (
              <EpisodeCard key={ep.no} ep={ep} />
            ))}
            {!published && SHELVES.slice(0, 3).map((s) => <ShelfCard key={s.shelf} item={s} />)}
          </ul>
          <p style={{ marginTop: 28 }}>
            <Link to="/episodes" className="link-arrow">
              {published ? "See the full catalog" : "See every shelf"}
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
              Read along with us
            </h2>
            <p className="muted" style={{ maxWidth: "46ch" }}>
              Members hear about the next book early and join the live discussion at the end. There
              is a quiet place to share notes in between.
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
            <div className="eyebrow">Your turn to pick</div>
            <h2 className="display h-md" style={{ margin: "10px 0 12px" }}>
              Which book should we read?
            </h2>
            <p className="muted" style={{ maxWidth: "46ch" }}>
              Tell us the one you keep pressing on your friends, and why you can't let it go.
            </p>
            <Link to="/contact" className="link-arrow">
              Suggest a book
            </Link>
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
        <strong>You're on the list.</strong> Thank you for reading along.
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
