import { Link } from "@tanstack/react-router";
import { Layout, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";

export default function Home() {
  return (
    <Layout chapter="Chapter I" runningHead="Begin here" folio={1}>
      <section className="lm-chapter">
        <p className="lm-chapter-num">Chapter I · Storyteller, author, speaker</p>
        <h1 className="lm-chapter-title">
          Every room is waiting for <em>one true story.</em>
        </h1>
        <p className="lm-chapter-kicker">
          Lena Marchetti helps audiences find the personal story they have been carrying, and gives
          them the courage and the craft to tell it.
        </p>
        <p style={{ marginTop: 36 }}>
          <Link to="/book" className="lm-btn">
            Bring Lena to your event
          </Link>
        </p>
      </section>

      <div className="lm-page">
        <section className="lm-spread">
          <p className="lm-margin">
            The opening<em>¶</em>
          </p>
          <div className="lm-body">
            <p className="lm-drop">
              I started telling stories at my grandmother's kitchen table, long before I knew it was
              a skill. Today I bring that same table to conference halls, retreats and team
              offsites. My talks are quiet in places, funny in others, and built so that every
              person in the room goes home with a story of their own.
            </p>
            <Link to="/about" className="lm-link">
              Read the rest of the story
            </Link>
          </div>
        </section>

        <section className="lm-spread">
          <p className="lm-margin">
            Contents<em>{TALKS.length} talks</em>
          </p>
          <div className="lm-body" style={{ maxWidth: "none" }}>
            <ol className="lm-toc">
              {TALKS.map((t) => (
                <li key={t.title}>
                  <span className="lm-toc-n">{t.n}.</span>
                  <span className="lm-toc-t">
                    {t.title}
                    <small>{t.promise}</small>
                  </span>
                  <span className="lm-toc-f">{t.formats}</span>
                </li>
              ))}
            </ol>
            <p style={{ marginTop: 26 }}>
              <Link to="/talks" className="lm-link">
                See every talk in full
              </Link>
            </p>
          </div>
        </section>

        <section className="lm-spread">
          <p className="lm-margin">
            In their words<em>"</em>
          </p>
          <div className="lm-body">
            <Placeholder>
              Add a real quote from an event planner here, with their name, role and event.
            </Placeholder>
            <Placeholder>
              Add past events and organizations here, only ones Lena has actually spoken for.
            </Placeholder>
          </div>
        </section>
      </div>

      <section className="lm-ink lm-band">
        <div className="lm-page lm-spread" style={{ borderTop: 0, padding: 0 }}>
          <p className="lm-margin">
            For event planners<em>→</em>
          </p>
          <div className="lm-body">
            <h2>Planning a conference, retreat or team day?</h2>
            <p>
              Tell Lena about your audience and your date. You will hear back within two business
              days with availability and the formats that would suit your room.
            </p>
            <Link to="/book" className="lm-btn">
              Send a booking inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
