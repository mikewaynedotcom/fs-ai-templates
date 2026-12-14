import { Link } from "@tanstack/react-router";
import Layout, { Line, Placeholder } from "../Layout";
import { TALKS } from "../talks";
import { Photo } from "@/lib/Photo";

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="rise">
            <p className="eyebrow">Speaker · Communication and hard conversations at work</p>
            <h1 className="h-xl" style={{ marginTop: 20 }}>
              Most workplace problems are one honest <em>conversation</em> overdue.
            </h1>
            <div className="hero-actions">
              <Link to="/book" className="btn">
                Bring Maya to your event
              </Link>
              <Link to="/talks" className="btn ghost">
                See the talks
              </Link>
            </div>
          </div>
          <div className="hero-side">
            <Photo
              name="maya-stage.webp"
              alt="Maya speaking at the edge of a conference stage, one hand open mid-sentence"
              width={1024}
              height={1536}
              style={{
                width: "100%",
                height: "auto",
                aspectRatio: "4 / 5",
                objectFit: "cover",
                display: "block",
                marginBottom: 20,
              }}
            />
            <p className="lede" style={{ margin: 0 }}>
              Maya Lindqvist-Shaw teaches people how to say the hard thing at work. Early, plainly,
              and in a way the other person can still hear.
            </p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-transcript">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 48 }}>
            <p className="eyebrow" id="h-transcript">
              From the stage
            </p>
            <h2 className="h-l">A few minutes of a typical keynote, as Maya says it.</h2>
          </div>
          <div className="tx">
            <Line t="00:00:12">
              <p className="said">
                Raise your hand if there's a conversation you've been meaning to have for more than
                a month.
              </p>
            </Line>
            <Line t="00:00:31">
              <p className="said">
                Keep it up if you've already rehearsed it.{" "}
                <span className="mark">Out loud. In the car.</span>
              </p>
            </Line>
            <Line t="00:02:48">
              <p className="said">
                Waiting doesn't make the conversation kinder. It makes it longer, and it makes it
                about more things.
              </p>
            </Line>
            <Line t="00:07:05">
              <p className="said">
                So we're going to practice the first sentence. Just the first one. That's the
                hardest part, and it's the part nobody teaches.
              </p>
            </Line>
          </div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.85rem",
              color: "var(--ink-2)",
              marginTop: 8,
            }}
          >
            Template lines in Maya's voice. Replace with lines from a real talk recording.
          </p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-talks">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Signature talks</p>
            <h2 className="h-l" id="h-talks">
              Talks your people will quote in Monday's meeting.
            </h2>
          </div>
          {TALKS.slice(0, 3).map((t) => (
            <article className="talk" key={t.n}>
              <span className="talk-n">{t.n}</span>
              <div>
                <h3 className="h-m">{t.title}</h3>
                <p style={{ margin: "10px 0 0", color: "var(--ink-2)" }}>{t.promise}</p>
              </div>
              <div className="chips" style={{ alignSelf: "start" }}>
                {t.formats.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
            </article>
          ))}
          <p style={{ marginTop: 28 }}>
            <Link to="/talks" className="btn ghost">
              All talks and formats
            </Link>
          </p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-book">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Event planners</p>
            <h2 className="h-l" id="h-book" style={{ marginTop: 14 }}>
              Bring her to your event.
            </h2>
          </div>
          <div>
            <div className="card-tape">
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 22,
                  display: "grid",
                  gap: 14,
                  fontSize: "1.15rem",
                }}
              >
                <li>Send a short inquiry with your date, audience and format.</li>
                <li>Maya's team replies within two business days with availability.</li>
                <li>A 20-minute call to shape the talk around your audience.</li>
              </ol>
              <p style={{ marginTop: 28, marginBottom: 0 }}>
                <Link to="/book" className="btn">
                  Check availability
                </Link>
              </p>
            </div>
            <div style={{ marginTop: 24 }}>
              <Placeholder title="Add a real client quote here">
                A short line from an event planner you've worked with, with their name and
                organization.
              </Placeholder>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
