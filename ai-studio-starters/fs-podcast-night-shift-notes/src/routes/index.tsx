import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Band, Layout } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { submitLead } from "@/lib/leads";
import { EPISODES, SUBJECTS } from "@/site/episodes";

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
        You're on the list. Thank you, and sleep well.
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
        placeholder="Your email"
      />
      <button className="ns-btn primary" disabled={state === "sending"}>
        {state === "sending" ? "Adding you" : "Get the notes"}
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
  const latest = EPISODES[0];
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
              {LISTEN_LINKS.map((l, i) => (
                <a key={l.label} className={`ns-btn${i === 0 ? " primary" : ""}`} href={l.href}>
                  {i === 0 ? `Listen on ${l.label}` : l.label}
                </a>
              ))}
              {LISTEN_LINKS.length === 0 && (
                <>
                  <Link to="/episodes" className="ns-btn primary">
                    See what we talk about
                  </Link>
                  <Link to="/contact" className="ns-btn">
                    Pitch a story
                  </Link>
                </>
              )}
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

      <Band time="23:00" label={latest ? "Latest episode" : "On the show"} alt>
        <p className="ns-eyebrow">
          {latest ? `Episode ${latest.no} · ${latest.length}` : SUBJECTS[0].topic}
        </p>
        <h2 className="ns-display ns-h2">{latest ? latest.title : SUBJECTS[0].title}</h2>
        <p className="ns-prose ns-muted">{latest ? latest.summary : SUBJECTS[0].summary}</p>
        {latest && (
          <div className="ns-player">
            <span className="ns-play" aria-hidden="true" />
            <div>
              <div className="ns-display" style={{ fontSize: "1rem" }}>
                {BRAND.name}
                {` · Episode ${latest.no}`}
              </div>
              <div className="ns-track" aria-hidden="true" />
              <div className="ns-player-meta">
                <span>{latest.topic}</span>
                <span>{latest.length}</span>
              </div>
            </div>
          </div>
        )}

        <p style={{ marginTop: "1.5rem" }}>
          <Link to="/episodes" className="ns-coral">
            {latest ? "See every episode" : "See every topic"}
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
              On this show, nurses and other night workers sit down and talk plainly about what
              helps.
            </p>
            <p>
              <Link to="/about" className="ns-coral">
                {BRAND.host ? "Meet the host" : "More about the show"}
              </Link>
            </p>
          </div>
        </div>
      </Band>

      <Band time="05:30" label="Your turn" alt>
        <h2 className="ns-display ns-h2">From the break room</h2>
        <p className="ns-prose ns-muted">
          What gets you through the last two hours? Send us a note and tell us. A good tip deserves
          to travel to the next unit.
        </p>
        <p>
          <Link to="/contact" className="ns-coral">
            Write to the show
          </Link>
        </p>
      </Band>

      <Band time="07:00" label="Clock out">
        <h2 className="ns-display ns-h2">A short note from the show.</h2>
        <p className="ns-muted ns-prose">
          Helpful links and ideas for life on nights. Unsubscribe whenever you like.
        </p>
        <Subscribe />
      </Band>
    </Layout>
  );
}
