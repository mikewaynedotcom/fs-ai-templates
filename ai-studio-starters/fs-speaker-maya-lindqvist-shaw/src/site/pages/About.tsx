import { Link } from "@tanstack/react-router";
import Layout, { Line, Placeholder } from "../Layout";

export default function About() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">About Maya</p>
          <h1 className="h-xl" style={{ marginTop: 20, maxWidth: "12em" }}>
            She used to be the one who stayed quiet.
          </h1>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-story">
        <div className="wrap">
          <h2 className="eyebrow" id="h-story" style={{ marginBottom: 32 }}>
            Her story, in her words
          </h2>
          <div className="tx">
            <Line t="Ch. 1">
              <p className="said">
                For years I was the person who nodded in the meeting and wrote the real reply at
                midnight, then deleted it.
              </p>
            </Line>
            <Line t="Ch. 2">
              <p className="said">
                What changed was a manager who said the hard thing to me, kindly, in under a minute.
                I didn't feel attacked. I felt respected.
              </p>
            </Line>
            <Line t="Ch. 3">
              <p className="said">
                I've spent my career since then studying how those minutes work, and teaching them
                to people who were raised to keep the peace.
              </p>
            </Line>
          </div>
          <div style={{ marginTop: 24 }}>
            <Placeholder title="Placeholder bio facts: replace before launch">
              Add her real background, years of experience, education and past roles here. Do not
              publish invented credentials.
            </Placeholder>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-values">
        <div className="wrap split">
          <h2 className="h-l" id="h-values">
            What she stands for.
          </h2>
          <div style={{ display: "grid", gap: 28 }}>
            {[
              [
                "Early beats perfect",
                "A clumsy conversation this week does more good than a polished one in March.",
              ],
              [
                "Plain words",
                "If you need a paragraph to make a point, the point isn't clear to you yet.",
              ],
              [
                "Leave the door open",
                "Every hard conversation should end with a next step both people can live with.",
              ],
              [
                "Practice in the room",
                "Audiences leave having said a real first sentence out loud, not just having heard about one.",
              ],
            ].map(([h, p]) => (
              <div key={h} style={{ borderTop: "1px solid var(--ink)", paddingTop: 14 }}>
                <h3 className="h-m">{h}</h3>
                <p style={{ margin: "6px 0 0", color: "var(--ink-2)" }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-planners">
        <div className="wrap split">
          <div>
            <p className="eyebrow">For event planners</p>
            <h2 className="h-l" id="h-planners" style={{ marginTop: 14 }}>
              How she works with you.
            </h2>
          </div>
          <div className="card-tape">
            <ul
              style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 12, fontSize: "1.1rem" }}
            >
              <li>
                A prep call to learn your audience, the tension in the room, and what you want
                people to do differently.
              </li>
              <li>Examples and practice scripts tailored to your industry.</li>
              <li>A tech check before the event, in person or virtual.</li>
              <li>A one-page takeaway sheet your attendees can keep.</li>
            </ul>
            <p style={{ margin: "28px 0 0" }}>
              <Link to="/book" className="btn">
                Start an inquiry
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
