import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import { Layout, ListenLinks } from "@/site/Layout";
import { JCard } from "@/site/JCard";
import { EPISODES } from "@/site/data";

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
        You're on the list. The next liner notes arrive with the next episode.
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
  const sideA = EPISODES.filter((e) => e.side === "A").slice(0, 4);
  const sideB = EPISODES.filter((e) => e.side === "B").slice(0, 4);
  return (
    <Layout>
      <section className="mm-hero">
        <div className="mm-wrap mm-hero-grid">
          <div>
            <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
              A podcast hosted by {BRAND.host}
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
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="mm-sec">
        <div className="mm-wrap">
          <div className="mm-sec-head">
            <h2 className="mm-d">Recent tapes</h2>
            <p>
              Sample episodes shown here. Swap in your own titles, guests and run times when you
              launch.
            </p>
          </div>
          <div className="mm-jgrid">
            {EPISODES.slice(0, 5).map((e) => (
              <JCard key={e.n} ep={e} />
            ))}
          </div>
          <p style={{ marginTop: "2.5rem" }}>
            <Link className="mm-link" to="/episodes">
              See every episode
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
            <h2 className="mm-d">A short letter with every new episode.</h2>
            <p style={{ maxWidth: "40ch" }}>
              The full guest playlist, a few lines from the conversation and the song {BRAND.host}{" "}
              has on repeat that week.
            </p>
            <Subscribe />
          </div>
        </div>
      </section>

      <section className="mm-sec">
        <div className="mm-wrap mm-two">
          <div>
            <p className="mm-eyebrow" style={{ color: "var(--mm-tomato-ink)" }}>
              From listeners
            </p>
            <h2 className="mm-d" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Notes from the people listening.
            </h2>
          </div>
          <div style={{ display: "grid", gap: "1rem" }}>
            <div className="mm-placeholder">
              Add a real listener note here, with her first name and permission.
            </div>
            <div className="mm-placeholder">Add a second real listener note here.</div>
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
