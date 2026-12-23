import { Link } from "@tanstack/react-router";
import { Layout, Cue } from "../Layout";

const VALUES = [
  [
    "Calm is a skill",
    "Steadiness can be learned and practiced. Every talk gives people a way to practice it.",
  ],
  ["Respect the room", "Each audience gets a talk shaped around the pressures it lives with."],
  ["Plain words", "No jargon and no hype. Ideas people can repeat to their team the next day."],
] as const;

export default function About() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="h-about">
        <Cue n="01" title="Enter the speaker" note="What she cares about." />
        <h1 id="h-about" className="h-xl">
          Steadiness is something <em>you can learn.</em>
        </h1>
      </section>

      <section className="sec" aria-labelledby="h-story">
        <Cue n="02" title="The idea" note="Where every talk begins." />
        <div className="body-n">
          <h2 id="h-story" className="h-m" style={{ marginBottom: 24 }}>
            A note from Celeste
          </h2>
          <p className="drop lede">
            If you lead people, you are probably the one they call when things go wrong. You may be
            very good at it, and it may be wearing you down. Watch your team on one of those days.
            When you rush, they rush. When you slow your voice, they find their footing.
          </p>
          <p>
            That is the idea behind every talk I give. A leader's inner weather becomes the climate
            of the room. I help women leaders build a center that holds, so the people around them
            can do their best work.
          </p>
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
