import { Link } from "@tanstack/react-router";
import { Layout } from "../Layout";
import { TALKS } from "../talks";

export default function Talks() {
  return (
    <Layout folio="Folio 03 · Talks">
      <div className="wrap">
        <header className="page-title">
          <h1>
            Four talks, <em>each one a working page.</em>
          </h1>
          <p>
            Every session can run as a keynote, a hands-on workshop or a virtual event. Lengths
            adjust to your agenda.
          </p>
        </header>
        <section className="section">
          <div className="sec-head">
            <span className="no">Entry</span>
            <h2>Keynotes and workshops</h2>
            <span className="tot">Formats</span>
          </div>
          {TALKS.map((t) => (
            <article className="entry" key={t.no}>
              <span className="no">{t.no}</span>
              <h3>{t.title}</h3>
              <div>
                <p>{t.promise}</p>
                <ul className="tags">
                  <li>For {t.forWho}</li>
                </ul>
              </div>
              <span className="fig">{t.formats.join(" · ")}</span>
            </article>
          ))}
        </section>
      </div>
      <section className="band">
        <div className="wrap">
          <span className="no">Next</span>
          <h2>Not sure which talk fits your audience?</h2>
          <div>
            <p>
              Tell Danielle who will be in the room. She will suggest the right session on your
              call.
            </p>
            <Link to="/book" className="btn">
              Ask about a talk
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
