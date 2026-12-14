import { Link } from "@tanstack/react-router";
import { Layout, Fn, Sn, Ph, TALKS } from "../Layout";
import { Photo } from "@/lib/Photo";

export default function Home() {
  return (
    <Layout>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">Speaker · Women's health at work</div>
          <div>
            <h1 className="h-xl">
              Half your workforce has a body the policy <em>forgot</em>.
            </h1>
            <p className="lede" style={{ marginTop: 32 }}>
              Amara Fields speaks to leaders and HR teams about menopause, fertility, periods and
              caregiving at work
              <Fn n={1}>
                Topics can be combined for a single session. See the Talks page for formats.
              </Fn>
              , with plain language and practical next steps your people can use on Monday.
            </p>
            <p style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/book" className="btn">
                Bring Amara to your event
              </Link>
              <Link to="/talks" className="btn alt">
                Read the talks
              </Link>
            </p>
          </div>
          <aside className="side">
            <Photo
              name="amara-portrait.webp"
              alt="Placeholder portrait of a speaker by a window"
              style={{
                width: "100%",
                aspectRatio: "4 / 5",
                objectFit: "cover",
                display: "block",
                marginBottom: 20,
              }}
            />
            <p className="sn">
              Generated placeholder image. Replace with a real photo of the speaker.
            </p>
            <Sn n={1}>Speaks in person and online, to small teams and large conference halls.</Sn>
          </aside>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap paper">
          <div className="gut">§ 1 Introduction</div>
          <div className="body-col">
            <h2 className="h-l">A calm voice on the topics people lower theirs for.</h2>
            <p>
              Most teams already know these conversations matter. What they lack is a shared
              vocabulary and a few good habits. Amara brings both, with the warmth of someone who
              has sat on every side of the table
              <Fn n={2}>
                Placeholder. Replace with Amara's real background and credentials before publishing.
              </Fn>
              .
            </p>
            <p>
              Sessions are built with the event planner, matched to the audience, and end with
              something attendees can take back to their own teams.
            </p>
          </div>
          <aside className="side">
            <Sn n={2}>Credentials are placeholders. Add verified qualifications only.</Sn>
            <Ph title="Client quote">Add a real client quote here.</Ph>
          </aside>
        </div>
      </section>

      <section className="sec">
        <div className="wrap paper">
          <div className="gut">§ 2 Signature talks</div>
          <div>
            <ol className="toc">
              {TALKS.map((t) => (
                <li key={t.n}>
                  <span className="n">{t.n}</span>
                  <div>
                    <h3>{t.title}</h3>
                    <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{t.promise}</p>
                  </div>
                  <Link to="/talks">Details</Link>
                </li>
              ))}
            </ol>
          </div>
          <aside className="side">
            <Sn n={3}>
              Every talk can run as a keynote or a hands-on workshop, in person or virtual.
            </Sn>
          </aside>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap paper">
          <div className="gut">§ 3 Booking</div>
          <div className="body-col">
            <h2 className="h-l">Planning an event? Start with a short inquiry.</h2>
            <p>
              Tell us the date, the room and the people in it. You will hear back within two working
              days.
            </p>
            <Link to="/book" className="btn">
              Send a booking inquiry
            </Link>
          </div>
          <aside className="side">
            <Ph title="Past events">Add past events here.</Ph>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
