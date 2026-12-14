import { Link } from "@tanstack/react-router";
import { ChapterOpen, Layout } from "../Layout";
import { TALKS } from "../talks-data";

export default function Talks() {
  return (
    <Layout chapter="Chapter III" runningHead="Talks and workshops" folio={3}>
      <ChapterOpen
        num="III"
        title={
          <>
            Talks for rooms that want to <em>feel</em> something.
          </>
        }
        kicker="Keynotes, hands-on workshops and virtual sessions. Each one can be shaped to your theme."
      />
      <div className="lm-page">
        {TALKS.map((t) => (
          <section className="lm-spread" key={t.title}>
            <p className="lm-margin">
              Talk<em>{t.n}.</em>
            </p>
            <div className="lm-body">
              <h2>{t.title}</h2>
              <p className="lm-pull">{t.promise}</p>
              <dl className="lm-dl">
                <dt>Who it is for</dt>
                <dd>{t.who}</dd>
                <dt>Formats</dt>
                <dd>{t.formats}</dd>
              </dl>
            </div>
          </section>
        ))}
        <section className="lm-spread">
          <p className="lm-margin">
            Your event<em>→</em>
          </p>
          <div className="lm-body">
            <h2>Not sure which talk fits?</h2>
            <p>Tell Lena about your audience and she will suggest one.</p>
            <Link to="/book" className="lm-btn">
              Send a booking inquiry
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
