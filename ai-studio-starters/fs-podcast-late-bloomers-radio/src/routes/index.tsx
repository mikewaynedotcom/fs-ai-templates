import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Layout, Wave } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { EPISODES } from "@/site/episodes";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Subscribe() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      await submitLead({
        kind: "subscribe",
        name: String(fd.get("name") || "Listener"),
        email: String(fd.get("email") || ""),
      });
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Please try again.");
      setState("error");
    }
  }
  if (state === "done")
    return (
      <p className="lb-success-title" role="status">
        You are on the list. The next letter arrives Sunday.
      </p>
    );
  return (
    <form className="lb-sub" onSubmit={onSubmit}>
      <label className="lb-field">
        <span>First name</span>
        <input name="name" autoComplete="given-name" />
      </label>
      <label className="lb-field">
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <button className="lb-btn" disabled={state === "sending"}>
        {state === "sending" ? "Adding…" : "Get the Sunday letter"}
      </button>
      {state === "error" && (
        <p className="lb-error" role="alert">
          {msg}
        </p>
      )}
    </form>
  );
}

function Home() {
  const latest = EPISODES[0]!;
  return (
    <Layout>
      <section className="lb-hero">
        <div className="lb-hero-copy">
          <p className="lb-kicker">A weekly podcast · Hosted by {BRAND.host}</p>
          <h1 className="lb-display">
            Some of us <em>bloom late.</em> We bloom anyway.
          </h1>
          <p className="lb-lede">
            Conversations with women who changed careers after forty. The leap, the money, the
            doubt, and what the second act actually looks like from the inside.
          </p>
          <div className="lb-listen">
            <span className="lb-label">Listen on</span>
            <a href={BRAND.listen.apple}>Apple Podcasts</a>
            <a href={BRAND.listen.spotify}>Spotify</a>
            <a href={BRAND.listen.youtube}>YouTube</a>
          </div>
        </div>
        <figure className="lb-hero-photo">
          <Photo
            name="host-kitchen-table.webp"
            alt="A woman in her fifties recording at a kitchen table in morning light"
            width={1024}
            height={1536}
          />
          <figcaption>Recorded at a kitchen table, most Tuesdays.</figcaption>
        </figure>
      </section>

      <section className="lb-now">
        <p className="lb-label">Newest episode · No. {latest.n}</p>
        <div className="lb-player" aria-label="Episode player (design element)">
          <span className="lb-play" aria-hidden="true" />
          <div>
            <p className="lb-player-title">{latest.title}</p>
            <p className="lb-player-meta">
              {latest.guest} · {latest.minutes} min
            </p>
          </div>
          <Wave className="lb-player-wave" />
        </div>
      </section>

      <Wave className="lb-rule" />

      <section className="lb-spine-wrap">
        <div className="lb-spine-intro">
          <h2 className="lb-h2">Recent episodes</h2>
          <p>Every guest started something new after forty. Each one tells it plainly.</p>
          <Link to="/episodes" className="lb-arrow">
            All episodes
          </Link>
        </div>
        <ol className="lb-spine">
          {EPISODES.slice(0, 4).map((e) => (
            <li key={e.n} className="lb-spine-item">
              <span className="lb-spine-n">{String(e.n).padStart(2, "0")}</span>
              <div>
                <p className="lb-spine-topic">{e.topic}</p>
                <h3 className="lb-spine-title">{e.title}</h3>
                <p className="lb-spine-meta">
                  {e.guest} · {e.minutes} min
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="lb-host">
        <Photo
          name="notebook-still-life.webp"
          alt="A notebook, headphones and coffee on linen"
          className="lb-host-photo"
          width={1536}
          height={1024}
        />
        <div className="lb-host-copy">
          <p className="lb-label">From the host</p>
          <p className="lb-quote">
            I changed careers at forty-something with no map. This show is the map I wanted. Real
            women, real numbers, and the parts nobody posts about.
          </p>
          <p className="lb-sign">{BRAND.host}</p>
          <Link to="/about" className="lb-arrow">
            Read the longer story
          </Link>
        </div>
      </section>

      <section className="lb-notes">
        <div className="lb-placeholder">Add a real listener note here, with her permission.</div>
        <div className="lb-placeholder">Add a second listener note here.</div>
      </section>

      <section className="lb-letter">
        <div>
          <h2 className="lb-h2">The Sunday letter</h2>
          <p>One short email each week with the new episode and one useful idea from it.</p>
        </div>
        <Subscribe />
      </section>
    </Layout>
  );
}
