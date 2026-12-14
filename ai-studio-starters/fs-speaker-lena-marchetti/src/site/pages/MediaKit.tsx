import { useState } from "react";
import { ChapterOpen, Layout, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";

// EDIT: replace both bios with the speaker's approved text.
const SHORT_BIO =
  "Lena Marchetti is a storyteller and author who speaks on the power of personal story. Her keynotes and workshops help people find the true story they have been carrying and tell it with care.";
const LONG_BIO =
  "Lena Marchetti is a storyteller, author and speaker who helps audiences find and tell the personal stories that matter. She grew up around a kitchen table where stories were told every night, and she has spent her working life learning why some stories move a room and others do not. Her keynotes are warm, often funny and built around small, true moments. Her workshops give every participant a simple method and one finished story to take home. [PLACEHOLDER: add real books, background and speaking history before publishing.]";

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ marginBottom: 34 }}>
      <h3>{label}</h3>
      <p>{text}</p>
      <button
        type="button"
        className="lm-btn lm-copy"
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
        {done ? "Copied" : `Copy ${label.toLowerCase()}`}
      </button>
      <span aria-live="polite" className="lm-skip">
        {done ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout chapter="Chapter IV" runningHead="Media kit" folio={4}>
      <ChapterOpen
        num="IV"
        title={
          <>
            Everything you need <em>for the program.</em>
          </>
        }
        kicker="Bios, photos, topics and tech needs for planners and hosts."
      />
      <div className="lm-page">
        <section className="lm-spread">
          <p className="lm-margin">
            Biography<em>¶</em>
          </p>
          <div className="lm-body">
            <CopyBlock label="Short bio" text={SHORT_BIO} />
            <CopyBlock label="Long bio" text={LONG_BIO} />
          </div>
        </section>
        <section className="lm-spread">
          <p className="lm-margin">
            Plates<em>fig.</em>
          </p>
          <div className="lm-body" style={{ maxWidth: "none" }}>
            <div className="lm-slots">
              <Placeholder>Add headshot 1 (portrait, high resolution)</Placeholder>
              <Placeholder>Add headshot 2 (square)</Placeholder>
              <Placeholder>Add an on-stage photo</Placeholder>
            </div>
            <Placeholder>
              <div className="lm-video">Add a speaking reel or keynote clip here</div>
            </Placeholder>
          </div>
        </section>
        <section className="lm-spread">
          <p className="lm-margin">
            Topics<em>§</em>
          </p>
          <div className="lm-body">
            <ul className="lm-list">
              {TALKS.map((t) => (
                <li key={t.title}>{t.title}</li>
              ))}
              <li>Personal story and memoir</li>
              <li>Storytelling for leaders and teams</li>
            </ul>
          </div>
        </section>
        <section className="lm-spread">
          <p className="lm-margin">
            On the day<em>AV</em>
          </p>
          <div className="lm-body">
            <ul className="lm-list">
              <li>Wireless lavalier or headset microphone</li>
              <li>Confidence monitor if slides are used</li>
              <li>A stool and a small table for a glass of water</li>
              <li>For virtual sessions: a test call two days before</li>
            </ul>
            <a className="lm-btn" href="#" aria-disabled="true" onClick={(e) => e.preventDefault()}>
              Download one-sheet (PDF placeholder)
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
