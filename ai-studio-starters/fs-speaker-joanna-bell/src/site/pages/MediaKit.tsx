import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { useState } from "react";
import { Layout } from "../Layout";

const SHORT_BIO =
  "Joanna Bell is a faith and purpose speaker who helps women hear their calling again. She speaks at women's conferences, retreats and church gatherings with scripture, honest stories and room to breathe.";
const LONG_BIO =
  "Joanna Bell is a faith and purpose speaker for women's conferences and retreats. She speaks to women who are faithful, capable and tired, and her message to them is that their calling has not left them. Her talks pair careful teaching from scripture with honest stories, and they leave space to sit quietly and respond.";

const INTRO =
  "If you came in tired today, you are in the right room. Our speaker has a gentle word for women who carry a great deal and rarely say so. She opens scripture slowly, and she leaves you time to sit with it. Please welcome Joanna Bell.";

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
            <sup>1</sup>Bios, an introduction, topics and tech needs, ready to copy.
          </aside>
          <p className="lede illum">
            Use these materials in your program, on your event page and in your announcements. If
            you need something not listed here, please ask.
          </p>
          {BRAND.oneSheet ? (
            <a className="btn" href={BRAND.oneSheet}>
              Download the one-sheet
            </a>
          ) : (
            <Link to="/book" className="btn">
              Ask about your date
            </Link>
          )}
        </section>

        <section className="leaf" aria-labelledby="bios">
          <span className="jb-label kicker">Bios</span>
          <h2 id="bios" className="h2">
            Short and long bio
          </h2>
          <aside className="note left">
            <sup>2</sup>Short for the program, long for the event page.
          </aside>
          <CopyBlock label="Short bio" text={SHORT_BIO} />
          <CopyBlock label="Long bio" text={LONG_BIO} />
        </section>

        <section className="leaf" aria-labelledby="intro">
          <span className="jb-label kicker">On stage</span>
          <h2 id="intro" className="h2">
            How to introduce her
          </h2>
          <aside className="note">
            <sup>3</sup>Read it as written, or put it in your own words.
          </aside>
          <CopyBlock label="Introduction" text={INTRO} />
          {BRAND.reel && (
            <iframe
              src={BRAND.reel}
              title={`${BRAND.name} speaking reel`}
              allowFullScreen
              style={{ width: "100%", aspectRatio: "16 / 9", border: 0 }}
            />
          )}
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
