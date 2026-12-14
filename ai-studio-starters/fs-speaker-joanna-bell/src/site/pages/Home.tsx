import { Link } from "@tanstack/react-router";
import { Layout } from "../Layout";
import { TALKS } from "../talks-data";

export default function Home() {
  return (
    <Layout>
      <div className="page">
        <section className="leaf" aria-labelledby="hero">
          <span className="jb-label kicker">
            Faith and purpose speaker · women's conferences and retreats
          </span>
          <h1 id="hero" className="display">
            A quieter word for the woman who has been <em>carrying everything.</em>
          </h1>
          <aside className="note">
            <sup>1</sup>Joanna speaks to rooms of women who are faithful, capable and tired.
          </aside>
          <p className="lede illum">
            Joanna Bell brings scripture, honest stories and room to breathe to women's gatherings.
            Her talks help women hear their calling again, at the pace grace actually moves.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <Link to="/book" className="btn">
              Bring her to your event
            </Link>
            <Link to="/talks" className="btn ghost">
              See the talks
            </Link>
          </div>
        </section>
      </div>

      <div className="night">
        <div className="page">
          <section className="leaf" aria-labelledby="talks">
            <span className="jb-label kicker">Signature talks</span>
            <h2 id="talks" className="h2">
              Four messages, <em>each built for the room.</em>
            </h2>
            <aside className="note left">
              <sup>2</sup>Every talk can be shaped to your theme verse or retreat focus.
            </aside>
            <ol className="verses">
              {TALKS.map((t) => (
                <li key={t.title}>
                  <div>
                    <h3 className="h3">{t.title}</h3>
                    <p style={{ margin: 0 }}>{t.promise}</p>
                    <p className="meta">{t.formats}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p style={{ marginTop: "2rem" }}>
              <Link to="/talks" className="link">
                Read the full talk notes
              </Link>
            </p>
          </section>
        </div>
      </div>

      <div className="page">
        <section className="leaf" aria-labelledby="planners">
          <span className="jb-label kicker">For event planners</span>
          <h2 id="planners" className="h2">
            You have enough to manage. <em>Booking her should be simple.</em>
          </h2>
          <aside className="note">
            <sup>3</sup>A short call first, so the message fits your women and your weekend.
          </aside>
          <p>
            Send a few details about your event. Joanna or her team replies within two business days
            with availability and next steps. She prepares with your theme, prays over the room and
            arrives ready to serve your schedule.
          </p>
          <div className="ph" style={{ margin: "2rem 0" }}>
            Add a real quote from an event planner here, with her name and event.
          </div>
          <Link to="/book" className="btn">
            Start a booking inquiry
          </Link>
        </section>
      </div>
    </Layout>
  );
}
