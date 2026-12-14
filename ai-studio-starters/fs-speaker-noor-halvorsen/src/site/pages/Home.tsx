import { Link } from "@tanstack/react-router";
import Layout, { BreathLine, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";
import { Photo } from "@/lib/Photo";

export default function Home() {
  return (
    <Layout>
      <section className="nh-hero">
        <div className="nh-wrap nh-hero-grid">
          <div>
            <p className="nh-kicker">Speaker · Women's wellbeing at work</p>
            <h1>
              Recovery is a skill your people can <em>learn.</em>
            </h1>
            <p className="nh-lede">
              Noor Halvorsen gives keynotes and workshops on burnout recovery for women at work. Her
              sessions are calm, practical and honest, and people leave with something they can use
              on Monday morning.
            </p>
            <div className="nh-actions">
              <Link to="/book" className="nh-btn">
                Check her availability
              </Link>
              <Link to="/talks" className="nh-btn ghost">
                See the talks
              </Link>
            </div>
          </div>
          <div className="nh-arch">
            <Photo
              name="noor-portrait.webp"
              alt="Noor Halvorsen standing by a window in soft morning light"
            />
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Why event planners call her</p>
          </div>
          <div className="nh-prose">
            <h2>Most of the women in your audience are tired. Noor talks to them like adults.</h2>
            <p style={{ marginTop: "1.6rem" }}>
              Wellbeing talks often hand people another list of things to do. Noor starts from the
              load people already carry. She uses research, her own recovery story and plain
              language, then gives the room a few small, specific changes they can keep.
            </p>
            <p>
              She works closely with planners before the event so the session fits your audience,
              your theme and the hour of the day she's on stage.
            </p>
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap">
          <p className="nh-kicker">Signature talks</p>
          <h2
            style={{
              fontSize: "clamp(2.1rem, 4.4vw, 3.6rem)",
              marginTop: "1rem",
              maxWidth: "18ch",
            }}
          >
            Four sessions, each one shaped to your room.
          </h2>
          <ul className="nh-talklist">
            {TALKS.map((t, i) => (
              <li key={t.slug}>
                <span className="n">0{i + 1}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.promise}</p>
                  <p className="tag">{t.formats.join(" · ")}</p>
                </div>
                <Link to="/talks" className="nh-btn ghost">
                  Details
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <p className="nh-kicker">What planners say</p>
          <div style={{ display: "grid", gap: "1rem" }}>
            <Placeholder title="Add a real client quote here">
              A short quote from an event planner, with their name, role and event. Only use words a
              real client agreed to share.
            </Placeholder>
            <Placeholder title="Add past events here">
              List organizations and events where Noor has spoken.
            </Placeholder>
          </div>
        </div>
      </section>
      <section className="nh-sec nh-band">
        <div className="nh-wrap">
          <p className="nh-kicker">Bring her to your event</p>
          <h2>Tell Noor about your audience and she'll reply within two business days.</h2>
          <Link to="/book" className="nh-btn">
            Start a booking inquiry
          </Link>
        </div>
      </section>
    </Layout>
  );
}
