import { Link } from "@tanstack/react-router";
import { Layout, Cue } from "../Layout";

const VALUES = [
  [
    "Calm is a skill",
    "Steadiness can be learned and practiced. Every talk gives people a way to practice it.",
  ],
  [
    "Respect the room",
    "Each audience gets a talk shaped around its own pressures, not a recording played live.",
  ],
  ["Plain words", "No jargon and no hype. Ideas people can repeat to their team the next day."],
] as const;

export default function About() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="h-about">
        <Cue n="01" title="Enter the speaker" note="Her story, in her words." />
        <h1 id="h-about" className="h-xl">
          I learned steadiness <em>the hard way.</em>
        </h1>
      </section>

      <section className="sec" aria-labelledby="h-story">
        <Cue n="02" title="The story" note="Placeholder bio facts are marked." />
        <div className="body-n">
          <h2 id="h-story" className="h-m" style={{ marginBottom: 24 }}>
            A note from Celeste
          </h2>
          <p className="drop lede">
            For years I was the person people called when things went wrong. I was good at it, and
            it was quietly wearing me down. The turning point came when I noticed my team was
            mirroring me. When I was rushed, they were rushed. When I was steady, they found their
            footing.
          </p>
          <p>
            That is the idea behind every talk I give. A leader's inner weather becomes the climate
            of the room. I now spend my working life helping women leaders build a center that
            holds, so the people around them can do their best work.
          </p>
          <div className="ph" style={{ marginTop: 28 }}>
            <strong>Placeholder bio facts</strong>
            Add her real background here: past roles, years of leadership experience, education and
            any published work. Nothing in this template is a claim about a real person.
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-values">
        <Cue n="03" title="What she stands for" />
        <div className="body">
          <h2 id="h-values" className="h-l" style={{ marginBottom: 32 }}>
            How I think about this work
          </h2>
          <ol className="ledger">
            {VALUES.map(([t, d], i) => (
              <li key={t}>
                <span className="no">{["i", "ii", "iii"][i]}</span>
                <div>
                  <h3>{t}</h3>
                  <p className="promise muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-planners">
        <Cue n="04" title="For event planners" note="What working together looks like." />
        <div className="body two">
          <div>
            <h2 id="h-planners" className="h-m" style={{ marginBottom: 18 }}>
              Easy to work with, from first call to closing applause
            </h2>
            <p>
              Every booking starts with a short call about your audience, your theme and what you
              want people to carry home.
            </p>
          </div>
          <dl className="facts" style={{ alignSelf: "start" }}>
            <dt>Before</dt>
            <dd>Planning call, tailored outline, AV check two weeks out</dd>
            <dt>On the day</dt>
            <dd>Arrives early, rehearses with your crew, stays for the room</dd>
            <dt>After</dt>
            <dd>Short recap and a resource page for attendees</dd>
          </dl>
          <p style={{ gridColumn: "1 / -1" }}>
            <Link to="/book" className="btn">
              Start a booking inquiry
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
