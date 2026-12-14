import { Link } from "@tanstack/react-router";
import { Layout, Cue } from "../Layout";
import { TALKS } from "../talks";

export default function Talks() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="h-talkspage">
        <Cue n="01" title="The repertoire" note="Every talk is tailored to the room." />
        <h1 id="h-talkspage" className="h-xl">
          Talks and <em>workshops</em>
        </h1>
        <div className="hero-meta">
          <p className="lede">
            Four pieces, each available as a keynote, a workshop or a virtual session.
          </p>
        </div>
      </section>
      {TALKS.map((t, i) => (
        <section className="sec" key={t.title} aria-labelledby={`t-${i}`}>
          <Cue n={String(i + 2).padStart(2, "0")} title={`Talk ${t.no}`} />
          <div className="body two">
            <div>
              <h2 id={`t-${i}`} className="h-l" style={{ marginBottom: 18 }}>
                {t.title}
              </h2>
              <p className="pull" style={{ fontSize: "clamp(24px, 2.4vw, 32px)" }}>
                {t.promise}
              </p>
            </div>
            <dl className="facts" style={{ alignSelf: "end" }}>
              <dt>Who it's for</dt>
              <dd>{t.who}</dd>
              <dt>Formats</dt>
              <dd>{t.formats}</dd>
              <dt>Ask about</dt>
              <dd>
                <Link to="/book" className="more">
                  Availability for this talk
                </Link>
              </dd>
            </dl>
          </div>
        </section>
      ))}
    </Layout>
  );
}
