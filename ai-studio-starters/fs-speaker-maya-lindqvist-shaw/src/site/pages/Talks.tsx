import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import { TALKS } from "../talks";

export default function Talks() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Keynotes and workshops</p>
            <h1 className="h-xl" style={{ marginTop: 20 }}>
              Talks
            </h1>
          </div>
          <p className="lede hero-side" style={{ margin: 0 }}>
            Every talk includes live practice. People leave with the first sentence of a
            conversation they've been avoiding.
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {TALKS.map((t) => (
            <article className="talk" key={t.n} aria-labelledby={`t-${t.n}`}>
              <span className="talk-n">{t.n}</span>
              <div>
                <h2 className="h-m" id={`t-${t.n}`}>
                  {t.title}
                </h2>
                <p style={{ margin: "10px 0 0", fontSize: "1.15rem" }}>{t.promise}</p>
              </div>
              <dl>
                <div>
                  <dt>Who it's for</dt>
                  <dd>{t.who}</dd>
                </div>
                <div>
                  <dt>Formats</dt>
                  <dd className="chips">
                    {t.formats.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
          <div
            className="card-tape"
            style={{
              marginTop: 56,
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <p className="h-m" style={{ maxWidth: "22em" }}>
              Not sure which talk fits your audience? Tell Maya about the room.
            </p>
            <Link to="/book" className="btn">
              Send an inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
