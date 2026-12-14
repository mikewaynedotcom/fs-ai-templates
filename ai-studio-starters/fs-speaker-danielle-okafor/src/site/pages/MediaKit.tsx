import { useState } from "react";
import { Layout, Ph } from "../Layout";
import { TALKS } from "../talks";

const SHORT =
  "Danielle Okafor is a speaker on financial confidence for women. Her keynotes and workshops help audiences read their own numbers and talk about money without shame. [Placeholder bio: replace with real facts.]";
const LONG =
  "Danielle Okafor teaches women to look at their finances with clear eyes. After years of avoiding her own money, she learned to read it line by line, and that changed how she negotiated, planned and rested. Today she brings that skill to conferences, leadership programs and benefits weeks with plain numbers, patient explanation and a one-page tool every attendee keeps. She is based in Atlanta and speaks in person and virtually. [Placeholder bio: replace with real credentials, programs and past events.]";

function Bio({ title, text }: { title: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="bio">
      <div className="bio-top">
        <h3>{title}</h3>
        <button
          className="copy"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setDone(true);
              setTimeout(() => setDone(false), 1800);
            } catch {
              /* clipboard blocked */
            }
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
    <Layout folio="Folio 04 · Media kit">
      <div className="wrap">
        <header className="page-title">
          <h1>
            Media kit, <em>ready to file.</em>
          </h1>
          <p>Bios, photos, topics and room needs for planners, emcees and press.</p>
        </header>
        <section className="section">
          <div className="sec-head">
            <span className="no">No. 01</span>
            <h2>Bios</h2>
            <span className="tot">2 entries</span>
          </div>
          <div className="two" style={{ marginTop: 24 }}>
            <Bio title="Short bio" text={SHORT} />
            <Bio title="Long bio" text={LONG} />
          </div>
        </section>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 02</span>
            <h2>Headshots and video</h2>
            <span className="tot">Pending</span>
          </div>
          <div className="slots" style={{ marginTop: 24 }}>
            <div className="slot">Headshot 1 · add file</div>
            <div className="slot">Headshot 2 · add file</div>
            <div className="slot">On stage · add file</div>
            <div className="slot wide">Speaker reel · add a video link here</div>
          </div>
        </section>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 03</span>
            <h2>Topics</h2>
            <span className="tot">{TALKS.length} entries</span>
          </div>
          {TALKS.map((t) => (
            <article className="entry" key={t.no}>
              <span className="no">{t.no}</span>
              <h3>{t.title}</h3>
              <p>{t.promise}</p>
              <span className="fig">{t.formats.length} formats</span>
            </article>
          ))}
        </section>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 04</span>
            <h2>AV and room needs</h2>
            <span className="tot">Checklist</span>
          </div>
          {[
            ["Microphone", "Wireless lavalier preferred, handheld as backup"],
            ["Screen", "Projector or LED wall, HDMI input at the stage"],
            ["Clicker", "Presentation remote with a laser pointer"],
            ["Confidence monitor", "Helpful for keynotes, not required"],
            ["Virtual", "Zoom, Teams or your platform, with a tech check the day before"],
          ].map(([a, b], i) => (
            <article className="entry" key={a}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a}</h3>
              <p>{b}</p>
              <span className="fig">Needed</span>
            </article>
          ))}
          <div className="btns">
            <Ph label="Placeholder">Download one-sheet (PDF): add the file here.</Ph>
          </div>
        </section>
      </div>
    </Layout>
  );
}
