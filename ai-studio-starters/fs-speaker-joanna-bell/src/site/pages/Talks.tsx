import { Link } from "@tanstack/react-router";
import { Layout } from "../Layout";
import { TALKS } from "../talks-data";

export default function Talks() {
  return (
    <Layout>
      <div className="page">
        <section className="leaf" aria-labelledby="talks">
          <span className="jb-label kicker">Talks and workshops</span>
          <h1 id="talks" className="display">
            Messages for women <em>in every season.</em>
          </h1>
          <aside className="note">
            <sup>1</sup>Each talk can open, anchor or close your event.
          </aside>
          <p className="lede illum">
            Choose one message for a single session, or pair a keynote with a workshop for a retreat
            weekend. Every talk is prepared around your theme and the women in your room.
          </p>
        </section>
        {TALKS.map((t, i) => (
          <section className="leaf" key={t.title} aria-labelledby={`t-${i}`}>
            <span className="jb-label kicker">Talk {["I", "II", "III", "IV"][i]}</span>
            <h2 id={`t-${i}`} className="h2">
              {t.title}
            </h2>
            <aside className={`note ${i % 2 ? "left" : ""}`}>
              <sup>{i + 2}</sup>
              {t.forWho}
            </aside>
            <p className="lede">{t.promise}</p>
            <p>
              <span className="jb-label" style={{ color: "var(--gold-ink)" }}>
                Who it is for
              </span>
              <br />
              {t.forWho}
            </p>
            <p>
              <span className="jb-label" style={{ color: "var(--gold-ink)" }}>
                Formats
              </span>
              <br />
              {t.formats}
            </p>
          </section>
        ))}
        <section className="leaf">
          <h2 className="h2">Not sure which talk fits?</h2>
          <p>Tell Joanna about your event and she will suggest the right message.</p>
          <Link to="/book" className="btn">
            Send an inquiry
          </Link>
        </section>
      </div>
    </Layout>
  );
}
