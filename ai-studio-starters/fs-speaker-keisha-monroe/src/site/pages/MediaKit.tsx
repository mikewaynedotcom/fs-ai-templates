import { useState } from "react";
import Layout, { Lane, Rope } from "../Layout";
import { TALKS } from "../talks";

const SHORT =
  "Keisha Monroe is a speaker on performance and mindset under pressure. She helps teams and leaders stay clear and steady in the moments that count.";
const LONG =
  "Keisha Monroe is a speaker on performance and mindset under pressure. Her keynotes and workshops give audiences practical habits for the moments that matter: a routine before the big moment, a fast reset after a miss, and honest language for talking about pressure at work. [Placeholder: add Keisha's real background and past events here.]";

function Bio({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      <span className="eyebrow">{label}</span>
      <p>{text}</p>
      <button
        className="btn ghost"
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span aria-live="polite" className="skip">
        {copied ? `${label} copied` : ""}
      </span>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap" style={{ paddingBottom: 56 }}>
          <span className="eyebrow">For planners and press</span>
          <h1 className="big">Media kit</h1>
          <div className="row">
            <button className="btn" type="button" disabled aria-disabled="true">
              Download one-sheet (add PDF)
            </button>
          </div>
        </div>
      </section>
      <Rope />
      <Lane no="1" label="Bios">
        <div className="cols2">
          <Bio label="Short bio" text={SHORT} />
          <Bio label="Long bio" text={LONG} />
        </div>
      </Lane>
      <Rope thin />
      <Lane no="2" tone="mist" label="Headshots and video">
        <span className="eyebrow">Headshots and video</span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
            gap: 24,
          }}
        >
          <div className="photo-slot">Headshot slot 1: add a high-resolution photo</div>
          <div className="photo-slot">Headshot slot 2: add a stage photo</div>
          <div className="photo-slot" style={{ aspectRatio: "16/10", gridColumn: "1 / -1" }}>
            Video slot: add a speaking reel link
          </div>
        </div>
      </Lane>
      <Rope thin />
      <Lane no="3" label="Topics">
        <div className="cols2">
          <div>
            <span className="eyebrow">Topics</span>
            <ul className="plain-list">
              {TALKS.map((t) => (
                <li key={t.no}>
                  {t.title}: {t.promise}
                </li>
              ))}
              <li>Performance under pressure</li>
              <li>Recovery after setbacks</li>
            </ul>
          </div>
          <div>
            <span className="eyebrow">AV and tech needs</span>
            <ul className="plain-list">
              <li>Wireless lavalier or headset microphone</li>
              <li>Projector and screen with HDMI, slides on her laptop or a USB drive</li>
              <li>Confidence monitor if available</li>
              <li>Room with space to move for the live exercises</li>
              <li>Virtual: stable connection, 15 minute tech check</li>
            </ul>
          </div>
        </div>
      </Lane>
    </Layout>
  );
}
