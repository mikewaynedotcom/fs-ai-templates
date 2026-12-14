import { useState } from "react";
import Layout, { BreathLine, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";

// EDIT: replace both bios with real, approved text.
const SHORT_BIO =
  "Noor Halvorsen is a speaker on women's wellbeing and burnout recovery at work. Her keynotes and workshops give tired, high-performing people practical ways to recover and keep going at a human pace.";
const LONG_BIO =
  "Noor Halvorsen speaks to conferences, leadership retreats and teams about burnout, recovery and wellbeing at work. After her own burnout, she rebuilt how she works and now helps women, and the organizations they work for, do the same with less damage. Her sessions are calm, honest and specific, and they end with small changes people can make in a normal week. [PLACEHOLDER: add real background, training and where she has spoken.]";

function Bio({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="nh-bio">
      <header>
        <h3 style={{ fontSize: "1.5rem" }}>{label}</h3>
        <button
          className="nh-btn ghost"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Copied" : "Copy bio"}
        </button>
      </header>
      <p>{text}</p>
      <p className="nh-err" aria-live="polite" style={{ color: "var(--sage-deep)" }}>
        {copied ? "Bio copied to your clipboard." : ""}
      </p>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="nh-hero">
        <div className="nh-wrap">
          <p className="nh-kicker">For event planners and press</p>
          <h1>Media kit</h1>
          <p className="nh-lede">
            Bios, photos, topics and tech needs, ready for your program and promotion.
          </p>
          <a className="nh-btn" href="#one-sheet" aria-disabled="true">
            Download one-sheet (add PDF)
          </a>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Bios</p>
          </div>
          <div>
            <Bio label="Short bio" text={SHORT_BIO} />
            <Bio label="Long bio" text={LONG_BIO} />
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap">
          <p className="nh-kicker">Headshots</p>
          <div className="nh-grid3" style={{ marginTop: "2rem" }}>
            <div className="nh-slot">Add headshot 1 (portrait)</div>
            <div className="nh-slot">Add headshot 2 (on stage)</div>
            <div className="nh-slot">Add headshot 3 (landscape)</div>
          </div>
        </div>
      </section>
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Speaker reel</p>
          </div>
          <div className="nh-video">Add a speaker reel video here</div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Topics</p>
            <ul style={{ paddingLeft: "1.1rem", marginTop: "1.2rem" }}>
              {TALKS.map((t) => (
                <li key={t.slug}>{t.title}</li>
              ))}
              <li>Burnout recovery for women at work</li>
              <li>Rest and workload on teams</li>
            </ul>
          </div>
          <div>
            <p className="nh-kicker">AV and tech needs</p>
            <ul style={{ paddingLeft: "1.1rem", marginTop: "1.2rem" }}>
              <li>Wireless lavalier or headset microphone</li>
              <li>Projector or screen with HDMI, 16:9 slides</li>
              <li>Clicker and confidence monitor if available</li>
              <li>Room set for small-group talk in workshops</li>
              <li>Virtual: stable link, a producer for breakout rooms</li>
            </ul>
            <div style={{ marginTop: "1.5rem" }}>
              <Placeholder title="Add past events here">
                Where Noor has spoken, with dates. Only real events.
              </Placeholder>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
