import { Link } from "@tanstack/react-router";
import { Layout, Ticker, TicketCTA, Placeholder } from "../Layout";
import { TALKS } from "../talks-data";
import { BRAND } from "@/brand";

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">{BRAND.name} · Sales and entrepreneurship speaker</span>
          <h1 className="disp">
            Sell it
            <br />
            like you <em>built&nbsp;it.</em>
          </h1>
          <div className="hero-foot">
            <p className="lede">
              High-energy keynotes and workshops that get women founders asking for the sale,
              pricing with nerve and closing the room.
            </p>
            <div>
              <span className="kicker">For event planners</span>
              <p style={{ margin: 0 }}>
                Keynotes, half-day workshops and virtual sessions, built around your theme and your
                audience.
              </p>
            </div>
            <div>
              <Link to="/book" className="btn red">
                Check her dates →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Ticker />
      <section className="band">
        <div className="wrap split">
          <div>
            <span className="kicker">Why rooms remember her</span>
            <h2 className="disp h2">Loud on stage. Practical by Monday.</h2>
          </div>
          <div className="prose">
            <p>
              Tasha talks to founders the way a good business friend does: straight, warm and
              specific. Every session ends with something people can say or do on their next sales
              call.
            </p>
            <p>
              She builds each talk with the planner, so it fits your theme, your time slot and the
              people in the seats.
            </p>
            <Placeholder title="Add a real client quote here">
              A short quote from an event planner you have worked with, with their name and event.
            </Placeholder>
          </div>
        </div>
      </section>
      <section className="band black">
        <div className="wrap">
          <span className="kicker" style={{ color: "var(--tomato)" }}>
            Signature talks
          </span>
          <ol className="talks">
            {TALKS.slice(0, 3).map((t, i) => (
              <li className="talk" key={t.title}>
                <span className="no">0{i + 1}</span>
                <h3 className="disp">{t.title}</h3>
                <p style={{ marginTop: 0 }}>{t.promise}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 36 }}>
            <Link to="/talks" className="btn red">
              See every talk and format →
            </Link>
          </p>
        </div>
      </section>
      <section className="band red">
        <div className="wrap">
          <TicketCTA bg="var(--tomato)" />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <Placeholder title="Add past events here">
            List real events, organizations and dates once you have permission to name them.
          </Placeholder>
        </div>
      </section>
    </Layout>
  );
}
