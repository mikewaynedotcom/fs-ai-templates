import { useState } from "react";
import Layout, { Placeholder } from "../Layout";
import { TALKS } from "../talks";

const SHORT_BIO =
  "Maya Lindqvist-Shaw is a speaker on communication and hard conversations at work. She helps teams say the difficult thing early, plainly and kindly. [Placeholder: add real credentials.]";
const LONG_BIO =
  "Maya Lindqvist-Shaw teaches people how to have the conversations they keep postponing. Her keynotes and workshops combine plain-spoken stories with live practice, so audiences leave with words they can use the same week. She works with leadership programs, conferences and teams under pressure. [Placeholder: add real background, past roles, education and location before publishing.]";

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ borderTop: "1px solid var(--ink)", paddingTop: 16 }}>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}
      >
        <h3 className="h-m">{label}</h3>
        <button
          className="btn ghost"
          style={{ padding: "8px 14px" }}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setDone(true);
              setTimeout(() => setDone(false), 2000);
            } catch {
              setDone(false);
            }
          }}
        >
          {done ? "Copied" : "Copy"}
        </button>
      </div>
      <p style={{ marginTop: 12 }} aria-live="polite">
        {text}
      </p>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">For planners and press</p>
            <h1 className="h-xl" style={{ marginTop: 20 }}>
              Media kit
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede" style={{ margin: "0 0 20px" }}>
              Bios, headshots, topics and tech needs in one place.
            </p>
            <a className="btn" href="#" aria-disabled="true" onClick={(e) => e.preventDefault()}>
              Download one-sheet (placeholder)
            </a>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <h2 className="eyebrow">Bios</h2>
          <div style={{ display: "grid", gap: 36 }}>
            <CopyBlock label="Short bio" text={SHORT_BIO} />
            <CopyBlock label="Long bio" text={LONG_BIO} />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <h2 className="eyebrow">Headshots and video</h2>
          <div style={{ display: "grid", gap: 24, minWidth: 0 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
                gap: 16,
              }}
            >
              <Placeholder className="ph-photo" title="Headshot 1">
                Add a high-resolution portrait.
              </Placeholder>
              <Placeholder className="ph-photo" title="Headshot 2">
                Add an on-stage photo.
              </Placeholder>
              <Placeholder className="ph-photo" title="Headshot 3">
                Add a casual or landscape crop.
              </Placeholder>
            </div>
            <Placeholder className="ph-video" title="Speaker reel">
              Add a 2 to 3 minute video of a real talk.
            </Placeholder>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <h2 className="eyebrow">Topics</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12 }}>
            {TALKS.map((t) => (
              <li
                key={t.n}
                className="h-m"
                style={{ borderTop: "1px solid var(--rule)", paddingTop: 12 }}
              >
                {t.title}
              </li>
            ))}
            {[
              "Giving and receiving feedback",
              "Conflict in meetings",
              "Directness for people-pleasers",
            ].map((t) => (
              <li key={t} style={{ borderTop: "1px solid var(--rule)", paddingTop: 12 }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <h2 className="eyebrow">AV and tech needs</h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8 }}>
            <li>Wireless lavalier or headset microphone</li>
            <li>Projector or screen with HDMI, 16:9 slides</li>
            <li>Confidence monitor if available</li>
            <li>A handheld microphone for audience practice moments</li>
            <li>Virtual: stable video link, 30-minute tech check the day before</li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
