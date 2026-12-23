import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { Mark, Stamp } from "@/site/Layout";
import { EPISODES, QUESTIONS } from "@/site/episodes";
import { EpisodeRow, QuestionRow } from "@/site/Transcript";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { BRAND, LISTEN_LINKS } from "@/brand";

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
        <p>Thank you. Keep looking closely.</p>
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
  const published = EPISODES.length > 0;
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
              One question, taken out into the field and brought back home. We follow it
              <Mark>slowly</Mark>, in words anyone can use on their next walk.
            </p>
            <div className="wc-listen">
              {LISTEN_LINKS.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
              {LISTEN_LINKS.length === 0 && (
                <>
                  <Link to="/episodes">Questions we follow</Link>
                  <Link to="/contact">Send us yours</Link>
                </>
              )}
            </div>
          </div>
          <figure className="wc-hero-fig">
            <Photo
              name="host-meadow.webp"
              alt="A woman kneeling in a meadow, writing in a field notebook"
              width={1024}
              height={1536}
            />
            <figcaption>
              <Stamp t="Fig. 1" /> A meadow and an empty page.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">
              {published ? "Latest, from the transcript" : "On our list"}
            </p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">
              {published ? "Read the " : "It starts with a "}
              <Mark>{published ? "good part" : "good question"}</Mark>
              {published ? " first." : "."}
            </h2>
          </div>
        </div>
        <div className="wc-wrap">
          <div className="wc-eps">
            {EPISODES.slice(0, 3).map((ep) => (
              <EpisodeRow key={ep.n} ep={ep} />
            ))}
            {!published &&
              QUESTIONS.slice(0, 3).map((item, i) => (
                <QuestionRow key={item.title} item={item} n={i + 1} />
              ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link to="/episodes" className="wc-textlink">
              {published ? "Every episode" : "Every question"}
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
              <Stamp t="Fig. 2" /> A fern, opening on its own schedule.
            </figcaption>
          </figure>
          <div className="wc-prose" style={{ gridColumn: "9 / span 4", alignSelf: "end" }}>
            <p className="wc-lead">
              The show is made for people who still stop on a walk to look closer.
            </p>
            <p>
              Guests spend their working lives with plants, animals, water and weather. They bring
              what they know, and they answer the questions you were too shy to ask on the tour.
            </p>
            <Link to="/about" className="wc-textlink">
              {BRAND.host ? "Meet the host" : "About the show"}
            </Link>
          </div>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Your turn</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">Seen something you can't explain?</h2>
            <Link to="/contact" className="wc-textlink">
              Send us your question
            </Link>
          </div>
        </div>
      </section>

      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Field notes by email</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">A short letter from the field.</h2>
            <Subscribe />
          </div>
        </div>
      </section>
    </Layout>
  );
}
