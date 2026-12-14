import { Link } from "@tanstack/react-router";
import { Layout, Sn, TALKS } from "../Layout";

export default function Talks() {
  return (
    <Layout>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">Talks</div>
          <div className="body-col">
            <h1 className="h-l">Keynotes and workshops</h1>
            <p className="lede">Four sessions, each shaped to your audience before the day.</p>
          </div>
          <aside className="side">
            <Sn n={1}>Looking for something not listed? Ask in your inquiry.</Sn>
          </aside>
        </div>
      </section>
      {TALKS.map((t, i) => (
        <section
          key={t.n}
          className={`talk ${i % 2 ? "tint" : ""}`}
          style={i % 2 ? { background: "var(--grey)" } : undefined}
        >
          <div className="wrap paper">
            <div className="gut">Talk {t.n}</div>
            <div className="body-col">
              <h2 className="h-l">{t.title}</h2>
              <p className="lede">{t.promise}</p>
              <dl className="meta">
                <div>
                  <dt>Who it's for</dt>
                  <dd>{t.who}</dd>
                </div>
                <div>
                  <dt>Formats</dt>
                  <dd>{t.formats}</dd>
                </div>
              </dl>
            </div>
            <aside className="side">
              <Sn n={i + 2}>
                Attendees leave with a one-page summary they can share with their team.
              </Sn>
            </aside>
          </div>
        </section>
      ))}
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">Next</div>
          <div className="body-col">
            <Link to="/book" className="btn">
              Ask about a date
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
