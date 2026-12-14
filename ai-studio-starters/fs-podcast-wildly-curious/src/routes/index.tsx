import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { Mark, Stamp } from "@/site/Layout";
import { EPISODES } from "@/site/episodes";
import { EpisodeRow } from "@/site/Transcript";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Subscribe() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    if (!email) return;
    setState("busy");
    try {
      await submitLead({
        kind: "subscribe",
        name: email.split("@")[0] ?? email,
        email,
        details: { source: "home" },
      });
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done")
    return (
      <div className="wc-note" role="status">
        <h3>You are on the list.</h3>
        <p>New episodes and field notes will reach your inbox.</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="wc-form">
      <div className="wc-field">
        <label htmlFor="sub-email">Email address</label>
        <div className="wc-inline">
          <input
            id="sub-email"
            name="email"
            type="email"
            required
            className="wc-input"
            autoComplete="email"
          />
          <button className="wc-btn" disabled={state === "busy"}>
            {state === "busy" ? "Sending" : "Subscribe"}
          </button>
        </div>
      </div>
      {state === "error" && (
        <p className="wc-error" role="alert">
          That did not go through. Please try again.
        </p>
      )}
    </form>
  );
}

function Home() {
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text">
            <p className="wc-eyebrow">
              <Stamp t="00:00:01" /> A science and nature podcast
            </p>
            <h1 className="wc-display">
              Wildly <em>Curious</em>
            </h1>
            <p className="wc-hero-lede">
              One question, taken out into the field and brought back home. Every episode comes with
              the <Mark>full transcript</Mark> and timestamps, so you can find the moment you loved.
            </p>
            <div className="wc-listen">
              <a href={BRAND.listen.apple}>Apple Podcasts</a>
              <a href={BRAND.listen.spotify}>Spotify</a>
              <a href={BRAND.listen.youtube}>YouTube</a>
            </div>
          </div>
          <figure className="wc-hero-fig">
            <Photo
              name="host-meadow.webp"
              alt="The host kneeling in a meadow, writing in a field notebook"
              width={1024}
              height={1536}
            />
            <figcaption>
              <Stamp t="Fig. 1" /> {BRAND.host}, in the field.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Latest, from the transcript</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">
              Read the <Mark>good part</Mark> first.
            </h2>
          </div>
        </div>
        <div className="wc-wrap">
          <div className="wc-eps">
            {EPISODES.slice(0, 3).map((ep) => (
              <EpisodeRow key={ep.n} ep={ep} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link to="/episodes" className="wc-textlink">
              Every episode
            </Link>
          </p>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <figure className="wc-fig" style={{ gridColumn: "1 / span 7" }}>
            <Photo
              name="fern-unfurling.webp"
              alt="A fern frond unfurling in a tight spiral"
              width={1536}
              height={1024}
            />
            <figcaption>
              <Stamp t="00:12:40" /> Episode 12, the fern that opens on its own schedule.
            </figcaption>
          </figure>
          <div className="wc-prose" style={{ gridColumn: "9 / span 4", alignSelf: "end" }}>
            <p className="wc-lead">
              The show is made for people who still stop on a walk to look closer.
            </p>
            <p>
              {BRAND.host} is a field scientist. She brings the notebook, the questions and the
              guests who spend their lives with plants, animals, water and weather.
            </p>
            <Link to="/about" className="wc-textlink">
              Meet the host
            </Link>
          </div>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Listener notes</p>
          </div>
          <div className="wc-main">
            <div className="wc-ph">Add a real listener note here, with their permission.</div>
          </div>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Field notes by email</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">One letter when a new episode is out.</h2>
            <Subscribe />
          </div>
        </div>
      </section>
    </Layout>
  );
}
