import { Link } from "@tanstack/react-router";
import { Layout, SecHead } from "../Layout";
import { RunSheet } from "../RunSheet";
import { TALKS } from "../talks";

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-meta">
            <span>Speaker · AI and the future of work</span>
            <span>00:00 / Keynotes and workshops</span>
          </div>
          <h1 className="display">
            The work is changing on a schedule. <em>Here is the schedule.</em>
          </h1>
          <div className="hero-foot">
            <p className="lede">
              Priya Raman-Cole gives women in business a clear, minute-by-minute read on what AI is
              doing to their jobs, their teams and their next promotion. Practical talks, live
              demos, no fear.
            </p>
            <div className="cta-col">
              <Link to="/book" className="btn">
                Check a date
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="01">In short</SecHead>
          <div className="sec-body cols-2">
            <p className="lede" style={{ margin: 0 }}>
              Most AI talks leave a room either frightened or dazzled. Priya's leave people with a
              plan they can start on Monday morning.
            </p>
            <div>
              <p className="p">
                Every session is built like a run sheet. Planners know exactly what happens at each
                minute, attendees know where the talk is going, and nobody waits through a sales
                pitch.
              </p>
              <Link to="/about" className="btn-line">
                Read her story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="02">Signature talks</SecHead>
          <div className="sec-body">
            <ul className="preview-list">
              {TALKS.map((t, i) => (
                <li key={t.slug}>
                  <Link to="/talks" hash={t.slug}>
                    <span className="n">0{i + 1}</span>
                    <span>
                      <span className="h3">{t.title}</span>
                      <span className="p" style={{ display: "block", margin: "6px 0 0" }}>
                        {t.promise}
                      </span>
                    </span>
                    <span className="fmt">{t.total} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="03">How a talk runs</SecHead>
          <div className="sec-body cols-2">
            <div>
              <h2 className="h2">{TALKS[0]!.title}</h2>
              <p className="p">
                Planners get this sheet with the contract. It shows when the demo starts, when the
                room gets the mic, and where the talk lands so your next session can start on time.
              </p>
              <Link to="/talks" className="btn-line">
                See every run sheet
              </Link>
            </div>
            <RunSheet talk={TALKS[0]!} />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="04">Past events</SecHead>
          <div className="sec-body cols-2">
            <div className="ph ph-tall">
              <strong>Placeholder</strong>
              Add past events here: event name, organization, city, year.
            </div>
            <div className="ph ph-tall">
              <strong>Placeholder</strong>
              Add a real client quote here, with the planner's name and role, once you have
              permission to use it.
            </div>
          </div>
        </div>
      </section>

      <section className="bandcta">
        <div className="wrap grid">
          <div className="sec-head" style={{ color: "#cfccc6" }}>
            <b>05</b>
            <span>For event planners</span>
          </div>
          <div className="sec-body">
            <h2 className="h2">Bring her to your event.</h2>
            <p className="p">
              Send the date, the city or virtual link, and who will be in the room. You will hear
              back within two business days with availability and a proposal.
            </p>
            <Link to="/book" className="btn">
              Start a booking inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
