import { useState } from "react";
import { Layout } from "../Layout";

const SHORT_BIO =
  "Joanna Bell is a faith and purpose speaker who helps women hear their calling again. She speaks at women's conferences, retreats and church gatherings with scripture, honest stories and room to breathe.";
const LONG_BIO =
  "Joanna Bell is a faith and purpose speaker for women's conferences and retreats. After years of saying yes to everything and calling it faithfulness, she found her way back to a quieter, steadier walk with God. Today she brings that message to women who are faithful, capable and tired: your calling has not left you. Her talks blend careful teaching from scripture, honest personal stories and space for reflection. [PLACEHOLDER: add real background, books, ministry roles and home city.]";

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ marginBottom: "2rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "1rem",
        }}
      >
        <h3 className="h3">{label}</h3>
        <button
          type="button"
          className="btn ghost"
          style={{ padding: ".55rem 1rem" }}
          onClick={() => {
            void navigator.clipboard?.writeText(text).then(() => {
              setDone(true);
              setTimeout(() => setDone(false), 2000);
            });
          }}
        >
          {done ? "Copied" : "Copy"}
        </button>
      </div>
      <p>{text}</p>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <div className="page">
        <section className="leaf" aria-labelledby="mk">
          <span className="jb-label kicker">Media kit</span>
          <h1 id="mk" className="display">
            Everything your team needs <em>to introduce Joanna.</em>
          </h1>
          <aside className="note">
            <sup>1</sup>Bios, photos, topics and tech needs, ready to copy.
          </aside>
          <p className="lede illum">
            Use these materials in your program, on your event page and in your announcements. If
            you need something not listed here, ask and it will be sent the same week.
          </p>
          <a className="btn" href="#" aria-disabled="true" onClick={(e) => e.preventDefault()}>
            Download one-sheet (add PDF)
          </a>
        </section>

        <section className="leaf" aria-labelledby="bios">
          <span className="jb-label kicker">Bios</span>
          <h2 id="bios" className="h2">
            Short and long bio
          </h2>
          <aside className="note left">
            <sup>2</sup>Bio text is placeholder copy. Replace before use.
          </aside>
          <CopyBlock label="Short bio" text={SHORT_BIO} />
          <CopyBlock label="Long bio" text={LONG_BIO} />
        </section>

        <section className="leaf" aria-labelledby="photos">
          <span className="jb-label kicker">Headshots and video</span>
          <h2 id="photos" className="h2">
            Photos and a speaking reel
          </h2>
          <aside className="note">
            <sup>3</sup>Provide high-resolution files with photographer credit.
          </aside>
          <div className="ph-grid">
            <div className="ph tall">Add headshot (portrait) here</div>
            <div className="ph tall">Add headshot (on stage) here</div>
          </div>
          <div className="ph tall" style={{ marginTop: "1rem", minHeight: "20rem" }}>
            Add speaking reel video here (YouTube or Vimeo embed)
          </div>
        </section>

        <section className="leaf" aria-labelledby="topics">
          <span className="jb-label kicker">Topics</span>
          <h2 id="topics" className="h2">
            What Joanna speaks on
          </h2>
          <aside className="note left">
            <sup>4</sup>Use these for session descriptions.
          </aside>
          <ol className="verses">
            {[
              "Rest and calling",
              "Purpose in midlife",
              "Faith in busy seasons",
              "Leading without burning out",
              "Hearing God in ordinary days",
            ].map((t) => (
              <li key={t}>
                <div>
                  <p style={{ margin: 0 }}>{t}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="leaf" aria-labelledby="av">
          <span className="jb-label kicker">AV and tech needs</span>
          <h2 id="av" className="h2">
            For your production team
          </h2>
          <aside className="note">
            <sup>5</sup>Typical needs. Confirm details on the planning call.
          </aside>
          <p>
            Wireless lavalier or headset microphone. Confidence monitor or a small side screen if
            slides are used.
          </p>
          <p>Projector with HDMI input. Slides arrive the week before the event.</p>
          <p>
            A glass of room-temperature water and a stool on stage. Fifteen minutes for a sound
            check.
          </p>
          <p>For virtual events: a test call two days ahead and the platform link by email.</p>
        </section>
      </div>
    </Layout>
  );
}
