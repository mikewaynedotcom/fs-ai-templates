import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Band, Layout } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";
import { EPISODES } from "@/site/episodes";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

function Subscribe() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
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
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done")
    return (
      <p className="ns-status" role="status">
        You're on the list. The next episode note lands in your inbox.
      </p>
    );
  return (
    <form className="ns-inline" onSubmit={onSubmit}>
      <label htmlFor="sub-email" className="ns-eyebrow" style={{ flexBasis: "100%" }}>
        Email address
      </label>
      <input
        id="sub-email"
        className="ns-input"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <button className="ns-btn primary" disabled={state === "sending"}>
        {state === "sending" ? "Adding you" : "Get episode notes"}
      </button>
      {state === "error" && (
        <p className="ns-status err" role="alert" style={{ flexBasis: "100%" }}>
          That didn't go through. Please try again.
        </p>
      )}
    </form>
  );
}

function Home() {
  const latest = EPISODES[0]!;
  return (
    <Layout>
      <Band time="19:00" label="Clock in">
        <div className="ns-hero">
          <div>
            <p className="ns-eyebrow">A podcast for nurses and night workers</p>
            <h1 className="ns-display">
              For the people who keep the lights <em>on</em>.
            </h1>
            <p className="ns-lede">
              Honest conversations about rest, work and the life you fit around a night shift. Made
              for the drive home and the quiet hour after.
            </p>
            <div className="ns-listen">
              <a className="ns-btn primary" href={BRAND.listen.apple}>
                Listen on Apple Podcasts
              </a>
              <a className="ns-btn" href={BRAND.listen.spotify}>
                Spotify
              </a>
              <a className="ns-btn" href={BRAND.listen.youtube}>
                YouTube
              </a>
            </div>
          </div>
          <div className="ns-hero-photo">
            <Photo
              name="break-room.webp"
              className="ns-photo"
              alt="A nurse in scrubs resting with headphones in a quiet break room at night"
            />
          </div>
        </div>
      </Band>

      <Band time="23:00" label="Latest episode" alt>
        <p className="ns-eyebrow">
          Episode {latest.no} · {latest.length}
        </p>
        <h2 className="ns-display ns-h2">{latest.title}</h2>
        <p className="ns-prose ns-muted">{latest.summary}</p>
        <div
          className="ns-player"
          role="img"
          aria-label="Episode player design. Connect your podcast host to play audio here."
        >
          <span className="ns-play" />
          <div>
            <div className="ns-display" style={{ fontSize: "1rem" }}>
              {BRAND.name} · Episode {latest.no}
            </div>
            <div className="ns-track" />
            <div className="ns-player-meta">
              <span>Embed your player here</span>
              <span>{latest.length}</span>
            </div>
          </div>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link to="/episodes" className="ns-coral">
            See every episode
          </Link>
        </p>
      </Band>

      <Band time="03:00" label="The quiet hour">
        <div className="ns-split">
          <div className="ns-wide-photo">
            <Photo
              name="city-window.webp"
              className="ns-photo"
              alt="A city window at night with soft distant lights"
              loading="lazy"
            />
          </div>
          <div className="ns-prose">
            <h2 className="ns-display ns-h2">The show</h2>
            <p>
              Night work changes how you sleep, eat, love and rest. Most advice is written for
              people on a nine to five.
            </p>
            <p>
              Each week {BRAND.host} sits down with a nurse, a nurse practitioner or another night
              worker to talk plainly about what helps.
            </p>
            <p>
              <Link to="/about" className="ns-coral">
                Meet the host
              </Link>
            </p>
          </div>
        </div>
      </Band>

      <Band time="05:30" label="Listener notes" alt>
        <h2 className="ns-display ns-h2">From the break room</h2>
        <div className="ns-placeholder">Add a real listener note here, with their permission</div>
      </Band>

      <Band time="07:00" label="Clock out">
        <h2 className="ns-display ns-h2">One email after each episode.</h2>
        <p className="ns-muted ns-prose">Show notes, the links we mentioned and nothing else.</p>
        <Subscribe />
      </Band>
    </Layout>
  );
}
