import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { useState } from "react";
import { Layout, Cue } from "../Layout";
import { TALKS } from "../talks";

const SHORT =
  "Celeste Ward-Ames is a leadership and resilience keynote speaker for women leaders. Her talks help leaders build a steady center so their teams can do their best work.";
const LONG =
  "Celeste Ward-Ames speaks to women who lead under pressure. Her keynotes and workshops focus on steady leadership: how a leader's calm, pace and presence shape the people around her. Audiences leave with plain, practical ways to protect their energy and lead with clarity.";

const INTRO =
  "Think of the last time a room got tense and somebody made it easier to breathe. Our next speaker talks about how to be that person. She works with women leaders on staying steady under pressure, and on what a team learns from watching you. Please welcome Celeste Ward-Ames.";

function CopyBtn({ text, label = "Copy bio" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn btn-line copy"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        });
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="h-media">
        <Cue n="01" title="Press table" note="Everything a planner needs." />
        <h1 id="h-media" className="h-xl">
          Media <em>kit</em>
        </h1>
        <div className="hero-meta">
          <p className="lede">
            Bios, a stage introduction, topics and stage needs for your program.
          </p>
          {BRAND.oneSheet ? (
            <a className="btn" href={BRAND.oneSheet}>
              Download the one-sheet
            </a>
          ) : (
            <Link to="/book" className="btn">
              Send a booking inquiry
            </Link>
          )}
        </div>
      </section>

      <section className="sec" aria-labelledby="h-bios">
        <Cue n="02" title="Bios" note="Copy as written." />
        <div className="body two">
          <div>
            <h2 id="h-bios" className="h-m" style={{ marginBottom: 14 }}>
              Short bio
            </h2>
            <p>{SHORT}</p>
            <CopyBtn text={SHORT} />
          </div>
          <div>
            <h3 className="h-m" style={{ marginBottom: 14 }}>
              Long bio
            </h3>
            <p>{LONG}</p>
            <CopyBtn text={LONG} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-photos">
        <Cue n="03" title="Introduction" note="For whoever holds the mic." />
        <div className="body">
          <h2 id="h-photos" className="h-m" style={{ marginBottom: 20 }}>
            How to introduce her
          </h2>
          <p className="lede">{INTRO}</p>
          <CopyBtn text={INTRO} label="Copy introduction" />
          {BRAND.reel && (
            <iframe
              src={BRAND.reel}
              title={`${BRAND.name} speaking reel`}
              allowFullScreen
              style={{ width: "100%", aspectRatio: "16 / 9", border: 0, marginTop: 32 }}
            />
          )}
        </div>
      </section>

      <section className="sec" aria-labelledby="h-topics">
        <Cue n="04" title="Topics and stage needs" />
        <div className="body two">
          <div>
            <h2 id="h-topics" className="h-m" style={{ marginBottom: 14 }}>
              Topics
            </h2>
            <ul style={{ paddingLeft: 18 }}>
              {TALKS.map((t) => (
                <li key={t.title}>{t.title}</li>
              ))}
              <li>Resilience for women leaders</li>
              <li>Leading through change</li>
            </ul>
          </div>
          <div>
            <h3 className="h-m" style={{ marginBottom: 14 }}>
              AV and tech needs
            </h3>
            <dl className="facts">
              <dt>Mic</dt>
              <dd>Wireless lavalier or headset</dd>
              <dt>Screen</dt>
              <dd>Projector with HDMI, clicker</dd>
              <dt>Stage</dt>
              <dd>Confidence monitor if available</dd>
              <dt>Virtual</dt>
              <dd>Zoom, Teams or your platform, tech check the week before</dd>
            </dl>
          </div>
        </div>
      </section>
    </Layout>
  );
}
