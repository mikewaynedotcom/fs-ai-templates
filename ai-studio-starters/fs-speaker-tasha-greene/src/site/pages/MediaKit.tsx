import { useState } from "react";
import { Layout, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";
import { BRAND } from "@/brand";

// EDIT: bios. Placeholder facts are marked; replace before publishing.
const SHORT = `${BRAND.name} is a high-energy speaker on sales and entrepreneurship for women founders. She teaches founders to make clear offers, price with confidence and ask for the sale.`;
const LONG = `${BRAND.name} is a speaker and sales coach who works with women founders and the organizations that support them. Her keynotes and workshops turn selling from a performance into a conversation, with plain methods for pricing, making offers and following up. [Placeholder: add real background, businesses founded and where she is based.] Her sessions are known for their energy and for sending people home with words they can use on their next call.`;

function Bio({ label, text }: { label: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="bio">
      <div className="bio-head">
        <span className="kicker" style={{ margin: 0 }}>
          {label}
        </span>
        <button
          className="btn"
          style={{ padding: "10px 16px", fontSize: 13 }}
          onClick={() => {
            void navigator.clipboard?.writeText(text);
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          }}
        >
          {done ? "Copied" : "Copy"}
        </button>
      </div>
      <p style={{ margin: 0 }}>{text}</p>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">Media kit</span>
          <h1 className="disp">
            Everything
            <br />
            for the <em>program.</em>
          </h1>
          <div style={{ margin: "36px 0 56px", display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a
              className="btn red"
              href="#"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
            >
              Download one-sheet (add PDF)
            </a>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid2">
          <Bio label="Short bio" text={SHORT} />
          <Bio label="Long bio" text={LONG} />
        </div>
      </section>
      <section className="band black">
        <div className="wrap">
          <span className="kicker" style={{ color: "var(--tomato)" }}>
            Headshots and video
          </span>
          <div className="grid2">
            <Placeholder title="Headshot slot 1">
              Add a high-resolution vertical headshot here.
            </Placeholder>
            <Placeholder title="Headshot slot 2">Add a horizontal on-stage photo here.</Placeholder>
            <div style={{ gridColumn: "1 / -1" }}>
              <Placeholder title="Speaker reel">
                Embed a two to three minute speaker reel here.
              </Placeholder>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <span className="kicker">Topics</span>
            <ul className="talks" style={{ listStyle: "none" }}>
              {TALKS.map((t) => (
                <li
                  key={t.title}
                  style={{ padding: "14px 0", borderBottom: "3px solid var(--ink)" }}
                >
                  <span className="disp" style={{ fontSize: 34 }}>
                    {t.title}
                  </span>
                </li>
              ))}
              <li style={{ padding: "14px 0" }}>
                Also: pricing, sales conversations, founder confidence, follow-up
              </li>
            </ul>
          </div>
          <div>
            <span className="kicker">AV and tech needs</span>
            <dl className="meta" style={{ marginTop: 0 }}>
              <dt>Microphone</dt>
              <dd>Wireless lavalier or headset, plus a handheld for Q&amp;A</dd>
              <dt>Screen</dt>
              <dd>Projector or LED wall, 16:9, HDMI at the stage</dd>
              <dt>Stage</dt>
              <dd>Open floor to move; a confidence monitor if available</dd>
              <dt>Virtual</dt>
              <dd>Zoom, Teams or your platform; a tech check the day before</dd>
              <dt>Contact</dt>
              <dd>
                {BRAND.email} · {BRAND.phone}
              </dd>
            </dl>
          </div>
        </div>
      </section>
    </Layout>
  );
}
