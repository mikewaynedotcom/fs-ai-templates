import { Link } from "@tanstack/react-router";
import { Layout, SecHead } from "../Layout";
import { Photo } from "@/lib/Photo";

export default function About() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-meta">
            <span>02 / About</span>
            <span>Bio facts below are placeholders</span>
          </div>
          <h1 className="display">
            I explain AI the way I'd want it explained to <em>my sister.</em>
          </h1>
        </div>
      </section>

      <section className="sec" style={{ marginTop: 56 }}>
        <div className="wrap grid">
          <SecHead n="01">Story</SecHead>
          <div className="sec-body cols-2">
            <div>
              <p className="lede">
                I spent my early career inside operations teams, watching new software arrive with
                big promises and very little explanation. The people who did the work were usually
                the last to hear what was changing.
              </p>
              <p className="p">
                When AI tools reached everyday offices, I saw the same pattern starting again, and I
                saw women in particular being left out of the rooms where the choices were made. So
                I started giving the talk I wished someone had given my old team: honest about the
                risks, specific about the opportunities, and timed so nobody's day is wasted.
              </p>
            </div>
            <div>
              <div className="ph" style={{ marginBottom: 20 }}>
                <strong>Placeholder bio facts</strong>
                Add your real background here: past roles, companies, education, years in the field.
                Nothing on this page should be read as a real credential.
              </div>
              <figure className="portrait">
                <Photo
                  name="portrait.webp"
                  alt="Placeholder portrait of a speaker in a black blazer"
                  width={1024}
                  height={1536}
                />
                <figcaption className="label">
                  Placeholder portrait. Replace with the speaker's own headshot.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="02">What I stand for</SecHead>
          <div className="sec-body">
            <ol className="numlist">
              <li>
                <b>Plain words first.</b>If a term needs a glossary, I define it on stage before I
                use it.
              </li>
              <li>
                <b>Show the work.</b>Every talk includes a live, unedited example so the room sees
                real output, mistakes included.
              </li>
              <li>
                <b>Calm beats hype.</b>People make better decisions when they are not scared. I give
                them facts and a next step.
              </li>
              <li>
                <b>Women in the decision.</b>I design every session so the people most affected by
                AI leave ready to shape it.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="03">Working with planners</SecHead>
          <div className="sec-body cols-3">
            <div>
              <span className="label">Before</span>
              <h3 className="h3" style={{ marginTop: 10 }}>
                A 30-minute call
              </h3>
              <p className="p">
                We talk about your audience, your theme and what they should be able to do
                afterward.
              </p>
            </div>
            <div>
              <span className="label">Two weeks out</span>
              <h3 className="h3" style={{ marginTop: 10 }}>
                Your run sheet
              </h3>
              <p className="p">
                You get the timed outline, AV list and intro script, so your team can plan around
                exact minutes.
              </p>
            </div>
            <div>
              <span className="label">On the day</span>
              <h3 className="h3" style={{ marginTop: 10 }}>
                On time, every time
              </h3>
              <p className="p">
                I arrive for a tech check, start on the minute, and hand the stage back when the
                sheet says I will.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bandcta">
        <div className="wrap grid">
          <div className="sec-head" style={{ color: "#cfccc6" }}>
            <b>04</b>
            <span>Next</span>
          </div>
          <div className="sec-body">
            <h2 className="h2">Planning a program for next season?</h2>
            <Link to="/book" className="btn">
              Send a booking inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
