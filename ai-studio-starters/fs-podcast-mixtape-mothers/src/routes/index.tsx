import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { Layout, ListenLinks } from "@/site/Layout";
import { JCard, QuestionCard } from "@/site/JCard";
import { EPISODES, SUBJECTS } from "@/site/data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Subscribe() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [err, setErr] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "subscribe",
        name: String(fd.get("name") || "Listener"),
        email: String(fd.get("email") || ""),
        message: "Newsletter sign-up",
      });
      setState("ok");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setState("err");
    }
  }
  if (state === "ok")
    return (
      <p className="mm-alert ok" role="status">
        You're on the list. Thank you for pressing play.
      </p>
    );
  return (
    <form className="mm-form" onSubmit={onSubmit} aria-label="Newsletter">
      <div className="mm-inline-form">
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
        <button className="mm-btn" disabled={state === "busy"}>
          {state === "busy" ? "Saving" : "Get the liner notes"}
        </button>
      </div>
      {state === "err" && (
        <p className="mm-alert err" role="alert">
          {err}
        </p>
      )}
    </form>
  );
}

function Home() {
  const published = EPISODES.length > 0;
  const sideA = EPISODES.filter((e) => e.side === "A").slice(0, 4);
  const sideB = EPISODES.filter((e) => e.side === "B").slice(0, 4);
  return (
    <Layout>
      <section className="mm-hero">
        <div className="mm-wrap mm-hero-grid">
          <div>
            <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
              {BRAND.host
                ? `A podcast hosted by ${BRAND.host}`
                : "A podcast about motherhood and music"}
            </p>
            <h1 className="mm-d">
              Every mother has a <em>mixtape.</em>
            </h1>
            <p className="mm-hero-lede">
              Conversations about motherhood and the songs that shaped us. Each guest brings the
              tracks that carried her through, and we listen to the life around them.
            </p>
            <ListenLinks />
          </div>
          <figure className="mm-hero-photo" style={{ margin: 0 }}>
            <Photo
              name="sofa-headphones.webp"
              alt="A mother and her teenage daughter laughing on a sofa, sharing one pair of headphones"
              width={1536}
              height={1024}
            />
            <figcaption>One pair of headphones, two generations.</figcaption>
          </figure>
        </div>
        <div className="mm-wrap">
          <div className="mm-sides">
            <div className="mm-side">
              <div className="mm-side-tag">
                <h2 className="mm-d">Side A</h2>
                <small>The early years</small>
              </div>
              <ol className="mm-tracks">
                {sideA.map((e) => (
                  <li key={e.n}>
                    <span className="n">{String(e.n).padStart(2, "0")}</span>
                    <span className="t">
                      {e.title}
                      <small>{e.topic}</small>
                    </span>
                    <span className="rt">{e.runtime}</span>
                  </li>
                ))}
                {!published &&
                  SUBJECTS.filter((q) => q.side === "A").map((q, i) => (
                    <li key={q.title}>
                      <span className="n">{i + 1}</span>
                      <span className="t">{q.title}</span>
                      <span className="rt">{q.topic}</span>
                    </li>
                  ))}
              </ol>
            </div>
            <div className="mm-side">
              <div className="mm-side-tag">
                <h2 className="mm-d">Side B</h2>
                <small>Letting them go</small>
              </div>
              <ol className="mm-tracks">
                {sideB.map((e) => (
                  <li key={e.n}>
                    <span className="n">{String(e.n).padStart(2, "0")}</span>
                    <span className="t">
                      {e.title}
                      <small>{e.topic}</small>
                    </span>
                    <span className="rt">{e.runtime}</span>
                  </li>
                ))}
                {!published &&
                  SUBJECTS.filter((q) => q.side === "B").map((q, i) => (
                    <li key={q.title}>
                      <span className="n">{i + 1}</span>
                      <span className="t">{q.title}</span>
                      <span className="rt">{q.topic}</span>
                    </li>
                  ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="mm-sec">
        <div className="mm-wrap">
          <div className="mm-sec-head">
            <h2 className="mm-d">{published ? "Recent tapes" : "Questions we ask"}</h2>
            <p>
              {published
                ? "One mother and her songs, a conversation at a time."
                : "Guests build their mixtape by answering these. Which one would you start with?"}
            </p>
          </div>
          <div className="mm-jgrid">
            {EPISODES.slice(0, 5).map((e) => (
              <JCard key={e.n} ep={e} />
            ))}
            {!published &&
              SUBJECTS.map((q, i) => <QuestionCard key={q.title} item={q} n={i + 1} />)}
          </div>
          <p style={{ marginTop: "2.5rem" }}>
            <Link className="mm-link" to="/episodes">
              {published ? "See every episode" : "See all the questions"}
            </Link>
          </p>
        </div>
      </section>

      <section className="mm-sec mm-band-mustard">
        <div className="mm-wrap mm-split">
          <Photo
            name="tapes-flatlay.webp"
            alt="Cassette tapes, an open notebook and a mug of coffee on a linen cloth"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div>
            <p className="mm-eyebrow">The liner notes</p>
            <h2 className="mm-d">A short letter with a good song in it.</h2>
            <p style={{ maxWidth: "40ch" }}>
              A few lines from the show, and a song worth playing while you make dinner.
            </p>
            <Subscribe />
          </div>
        </div>
      </section>

      <section className="mm-sec">
        <div className="mm-wrap mm-two">
          <div>
            <p className="mm-eyebrow" style={{ color: "var(--mm-tomato-ink)" }}>
              Your turn
            </p>
            <h2 className="mm-d" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Which song is yours?
            </h2>
          </div>
          <div style={{ display: "grid", gap: "1rem" }}>
            <p style={{ margin: 0 }}>
              Somewhere there is a song that takes you straight back to a crib, a carpool line or a
              hospital hallway. Tell us which one, and what was happening while it played.
            </p>
            <p>
              <Link className="mm-link" to="/contact">
                Bring your own mixtape to the show
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
