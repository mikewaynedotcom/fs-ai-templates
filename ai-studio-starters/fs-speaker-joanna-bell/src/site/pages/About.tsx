import { Link } from "@tanstack/react-router";
import { Layout } from "../Layout";

export default function About() {
  return (
    <Layout>
      <div className="page">
        <section className="leaf" aria-labelledby="about">
          <span className="jb-label kicker">About Joanna</span>
          <h1 id="about" className="display">
            I learned to listen <em>when I finally slowed down.</em>
          </h1>
          <aside className="note">
            <sup>1</sup>Placeholder story. Replace with Joanna's own words and real facts.
          </aside>
          <p className="lede illum">
            For years I said yes to everything and called it faithfulness. I served, I led, I
            organized. Somewhere in the middle of all that doing, I stopped hearing the voice that
            called me in the first place.
          </p>
          <p>
            The way back was slow and ordinary: mornings in scripture, honest friends, a season of
            saying no. What I found there is what I now carry into rooms full of women. Your calling
            has not left you. You may just need a quieter place to hear it again.
          </p>
          <div className="ph">
            Add real bio facts here: hometown, family, ministry background, books or studies
            written.
          </div>
        </section>

        <section className="leaf" aria-labelledby="values">
          <span className="jb-label kicker">What guides the work</span>
          <h2 id="values" className="h2">
            Values I bring <em>into every room</em>
          </h2>
          <aside className="note left">
            <sup>2</sup>These shape how each talk is prepared and delivered.
          </aside>
          <ol className="verses">
            <li>
              <div>
                <h3 className="h3">Scripture first</h3>
                <p style={{ margin: 0 }}>
                  Every message is anchored in the Word, read carefully and in context.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Honest stories</h3>
                <p style={{ margin: 0 }}>
                  I share real struggle, told with care, so women feel less alone in theirs.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="h3">Room to respond</h3>
                <p style={{ margin: 0 }}>
                  I leave space for reflection, prayer and quiet, because that is often where God
                  speaks.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section className="leaf" aria-labelledby="planners">
          <span className="jb-label kicker">Working with event planners</span>
          <h2 id="planners" className="h2">
            How we will work together
          </h2>
          <aside className="note">
            <sup>3</sup>Timelines below are typical. Adjust them to your real process.
          </aside>
          <p>
            <strong>A first conversation.</strong> We talk about your women, your theme and what you
            hope they carry home.
          </p>
          <p>
            <strong>A clear proposal.</strong> You receive the talk outline, format options and
            logistics in writing.
          </p>
          <p>
            <strong>Ready on the day.</strong> I arrive early, keep to your schedule and stay for
            the women who want to talk afterward.
          </p>
          <div className="ph" style={{ margin: "1.5rem 0 2rem" }}>
            Add past events here (real names and dates only).
          </div>
          <Link to="/book" className="btn">
            Ask about your date
          </Link>
        </section>
      </div>
    </Layout>
  );
}
