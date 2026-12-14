import { Link } from "@tanstack/react-router";
import Layout, { BreathLine } from "../Layout";
import { TALKS } from "../talks-data";

export default function Talks() {
  return (
    <Layout>
      <section className="nh-hero">
        <div className="nh-wrap">
          <p className="nh-kicker">Keynotes and workshops</p>
          <h1>Talks for people who give a lot at work.</h1>
          <p className="nh-lede">
            Each session can be a keynote, a hands-on workshop or a virtual talk. Noor tailors the
            examples and length to your audience.
          </p>
        </div>
      </section>
      <BreathLine />
      <section className="nh-wrap" style={{ paddingBottom: "5rem" }}>
        {TALKS.map((t, i) => (
          <article key={t.slug} className="nh-talk" id={t.slug}>
            <div className="nh-talk-head">
              <p className="nh-kicker">Talk 0{i + 1}</p>
              <h2>{t.title}</h2>
              <p className="promise">{t.promise}</p>
            </div>
            <dl className="nh-dl">
              <dt>Who it's for</dt>
              <dd>{t.who}</dd>
              <dt>Formats</dt>
              <dd className="nh-chips">
                {t.formats.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </dd>
              <dt>People leave with</dt>
              <dd>
                <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
                  {t.takeaways.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </dd>
              <dt>Length</dt>
              <dd>Keynotes 45 to 60 minutes. Workshops 90 minutes to half a day.</dd>
            </dl>
          </article>
        ))}
      </section>
      <section className="nh-sec nh-band">
        <div className="nh-wrap">
          <h2>Not sure which talk fits? Noor will help you choose.</h2>
          <Link to="/book" className="nh-btn">
            Ask about your event
          </Link>
        </div>
      </section>
    </Layout>
  );
}
