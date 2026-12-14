import { Link } from "@tanstack/react-router";
import { Layout, Ph } from "../Layout";

const VALUES = [
  ["Plain numbers", "Every figure on a slide is one a person could redo on a napkin."],
  ["No shame in the room", "People learn faster when nobody is judged for where they start."],
  ["Something to keep", "Each session ends with a page the audience takes home and uses."],
  [
    "Respect for the planner",
    "Clear AV needs, early slides and a speaker who arrives ahead of time.",
  ],
];
const STEPS = [
  ["Inquiry", "You send the date, audience and format through the booking form."],
  ["Call", "A 20 minute call to learn the room, the goals and the people in it."],
  ["Proposal", "A written proposal with the talk, format and terms."],
  ["Prep", "Slides, bio and AV notes reach you two weeks before the event."],
  ["The day", "Danielle arrives early, checks the room and stays for questions."],
];

export default function About() {
  return (
    <Layout folio="Folio 02 · About">
      <div className="wrap">
        <header className="page-title">
          <h1>
            I learned money <em>the slow way.</em>
          </h1>
          <p>
            A short account of where Danielle comes from and how she works with the people who book
            her.
          </p>
        </header>

        <section className="section">
          <div className="two">
            <div className="prose">
              <p>
                For years I kept my finances in a shoebox and a vague feeling of dread. I was good
                at my job and quiet about my money, and I found out later that most of the women
                around me were doing the same thing.
              </p>
              <p>
                Learning to read my own numbers changed how I negotiated, how I planned and how I
                slept. Now I stand in front of rooms and teach that same skill, slowly and without
                jargon, so it sticks after the applause.
              </p>
            </div>
            <div>
              <Ph label="Placeholder bio facts">
                Add real credentials here: training, certifications, years of practice and any books
                or programs. Nothing on this page is a verified fact yet.
              </Ph>
              <div style={{ height: 16 }} />
              <Ph label="Placeholder">Add a real headshot or a second photo here.</Ph>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 01</span>
            <h2>What she holds to</h2>
            <span className="tot">4 entries</span>
          </div>
          {VALUES.map(([t, d], i) => (
            <article className="entry" key={t}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="fig">Value</span>
            </article>
          ))}
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 02</span>
            <h2>Working with event planners</h2>
            <span className="tot">5 steps</span>
          </div>
          {STEPS.map(([t, d], i) => (
            <article className="entry" key={t}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="fig">Step {i + 1}</span>
            </article>
          ))}
          <div className="btns">
            <Link to="/book" className="btn">
              Send an inquiry
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
