import { Link } from "@tanstack/react-router";
import Layout, { Lane, Rope } from "../Layout";
import { TALKS } from "../talks";

export default function Talks() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap" style={{ paddingBottom: 56 }}>
          <span className="eyebrow">Keynotes and workshops</span>
          <h1 className="big">
            Three talks.<span>One heat sheet.</span>
          </h1>
        </div>
      </section>
      {TALKS.map((t, i) => (
        <div key={t.no}>
          <Rope thin={i > 0} />
          <Lane no={t.no} tone={i === 1 ? "mist" : ""} label={t.title}>
            <div className="talk">
              <div>
                <h2 className="h2">{t.title}</h2>
                <p className="lede">{t.promise}</p>
                <dl className="meta">
                  <dt>For</dt>
                  <dd>{t.forWho}</dd>
                  <dt>Formats</dt>
                  <dd>{t.formats}</dd>
                </dl>
              </div>
              <div>
                <span className="eyebrow">Split times</span>
                <ol className="splits">
                  {t.splits.map(([time, what, tag]) => (
                    <li key={time}>
                      <span className="t">{time}</span>
                      <span className="what">{what}</span>
                      <span className="tag">{tag}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Lane>
        </div>
      ))}
      <Lane no="→" tone="navy" label="Book">
        <h2 className="h2">Need it shaped for your audience?</h2>
        <p className="lede">Every talk can be tailored to your industry and time slot.</p>
        <div className="row">
          <Link to="/book" className="btn">
            Ask about a talk
          </Link>
        </div>
      </Lane>
    </Layout>
  );
}
