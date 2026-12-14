import { Link } from "@tanstack/react-router";
import Layout, { Lane, Rope } from "../Layout";
import { TALKS } from "../talks";

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Speaker · Performance under pressure</span>
            <h1 className="big">
              Perform when<span>it counts.</span>
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede">
              Keisha Monroe helps teams and leaders stay clear, calm and sharp when the stakes are
              high and the clock is running.
            </p>
            <div className="row">
              <Link to="/book" className="btn">
                Bring her to your event
              </Link>
              <Link to="/talks" className="btn ghost">
                See the talks
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Rope />
      <Lane no="1" label="Introduction">
        <span className="eyebrow">Why event planners call</span>
        <h2 className="h2">Pressure is part of the job. Folding under it is optional.</h2>
        <p className="lede">
          Her talks give your audience habits they can use the same week: a routine before the big
          moment, a way to recover after a miss, and the language to talk about pressure without
          pretending it is not there.
        </p>
      </Lane>
      <Rope thin />
      <Lane no="2" tone="mist" label="Signature talks">
        <span className="eyebrow">Signature talks</span>
        <ul className="splits" aria-label="Talks">
          {TALKS.map((t) => (
            <li key={t.no}>
              <span className="t">{t.no}</span>
              <span className="what">
                <strong
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 30,
                    textTransform: "uppercase",
                    display: "block",
                  }}
                >
                  {t.title}
                </strong>
                {t.promise}
              </span>
              <span className="tag">{t.formats.split(",")[0]}</span>
            </li>
          ))}
        </ul>
        <div className="row">
          <Link to="/talks" className="btn ghost">
            Full talk details
          </Link>
        </div>
      </Lane>
      <Rope thin />
      <Lane no="3" label="Past events">
        <span className="eyebrow">Where she has spoken</span>
        <div className="placeholder">
          Add past events here. List real event names and organizations only.
        </div>
        <div className="placeholder">
          Add a real client quote here, with the planner's name and permission.
        </div>
      </Lane>
      <Lane no="4" tone="navy" label="Book">
        <h2 className="h2">Bring her to your event</h2>
        <p className="lede">
          Tell us the date, the room and what your audience is up against. You will hear back within
          two business days.
        </p>
        <div className="row">
          <Link to="/book" className="btn">
            Start a booking inquiry
          </Link>
        </div>
      </Lane>
    </Layout>
  );
}
