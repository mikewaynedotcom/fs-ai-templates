import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { Arch } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { EPISODES } from "@/site/episodes";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Home() {
  const latest = EPISODES[0]!;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      await submitLead({
        kind: "subscribe",
        name: email.split("@")[0] ?? "Listener",
        email,
        details: { source: "home" },
      });
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="sw-row">
        <p className="sw-note">
          A podcast on faith and rest
          <i>New episodes each week, placeholder schedule</i>
        </p>
        <div className="sw-main">
          <h1>
            Come sit by <em>still water</em> for a while.
          </h1>
          <p className="sw-lede">
            Quiet conversations for women who carry a lot. Scripture, honest prayer, and permission
            to slow down before the day asks for more.
          </p>
          <div className="sw-listen" style={{ marginTop: "2rem" }}>
            <a className="sw-link" href={BRAND.listen.apple}>
              Apple Podcasts
            </a>
            <a className="sw-link" href={BRAND.listen.spotify}>
              Spotify
            </a>
            <a className="sw-link" href={BRAND.listen.youtube}>
              YouTube
            </a>
          </div>
        </div>
        <div className="sw-aside">
          <Arch caption="Morning, before anyone else is up.">
            <Photo
              name="tea-journal.webp"
              alt="A woman with a cup of tea and a journal in a quiet sunlit room"
            />
          </Arch>
        </div>
      </section>

      <section className="sw-row">
        <p className="sw-note">
          Latest episode
          <i>No. {latest.n}</i>
        </p>
        <div className="sw-main">
          <h2>{latest.title}</h2>
          <p>{latest.summary}</p>
          <div className="sw-player" aria-label="Episode player (design element)">
            <span className="sw-play" aria-hidden="true">
              <svg width="14" height="16" viewBox="0 0 14 16">
                <path d="M1 1l12 7-12 7z" fill="currentColor" />
              </svg>
            </span>
            <div>
              <p className="sw-small">
                {latest.topic} · {latest.minutes} min
              </p>
              <div className="sw-bar">
                <span />
              </div>
            </div>
          </div>
          <Link to="/episodes" className="sw-link">
            All episodes
          </Link>
        </div>
      </section>

      <section className="sw-row">
        <p className="sw-note">
          Why it exists
          <i>A note from the host</i>
        </p>
        <div className="sw-main">
          <h2>Rest is a practice. We practice it here.</h2>
          <p>
            Most of us were taught to rest after the work is done. The work is never done. This show
            is a weekly place to stop anyway, read a few verses slowly, and remember who holds the
            day.
          </p>
          <p>
            Each episode is short enough for a commute and quiet enough for the last cup of tea at
            night.
          </p>
          <Link to="/about" className="sw-link">
            Meet {BRAND.host}
          </Link>
        </div>
        <div className="sw-aside">
          <div className="sw-ph">Add a real listener note here, with her permission.</div>
        </div>
      </section>

      <section className="sw-row">
        <p className="sw-note">
          Sunday letter
          <i>One short note each week</i>
        </p>
        <div className="sw-main">
          <h2>A verse, a question, and the week's episode.</h2>
          {state === "ok" ? (
            <p className="sw-ok" role="status">
              Thank you. Your first letter arrives this Sunday.
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="sw-inline sw-field"
              aria-label="Subscribe to the Sunday letter"
            >
              <label htmlFor="sub-email" style={{ width: "100%" }}>
                Email address
              </label>
              <input
                id="sub-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="sw-btn" disabled={state === "sending"}>
                {state === "sending" ? "Sending" : "Subscribe"}
              </button>
              {state === "err" ? (
                <p className="sw-err" role="alert">
                  That didn't go through. Please try again.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
