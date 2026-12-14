import { Link } from "@tanstack/react-router";
import Layout, { BreathLine, Placeholder } from "../Layout";
import { Photo } from "@/lib/Photo";

const VALUES = [
  {
    t: "Honest over upbeat",
    d: "I won't tell a tired room to smile more. I'll tell them what helped me and what the research says.",
  },
  {
    t: "Small enough to keep",
    d: "Every session ends with changes people can make in a normal week, without permission from anyone.",
  },
  {
    t: "Built with you",
    d: "I ask about your audience, your culture and the hard parts before I write a word of the talk.",
  },
  {
    t: "Kind to the room",
    d: "Burnout carries shame. I keep the session safe, so nobody is put on the spot.",
  },
];

export default function About() {
  return (
    <Layout>
      <section className="nh-hero">
        <div className="nh-wrap nh-hero-grid">
          <div>
            <p className="nh-kicker">About Noor</p>
            <h1>I learned recovery the hard way.</h1>
            <div className="nh-prose">
              <p>
                For years I was the person who said yes to everything at work. I was good at my job,
                and I was running on empty. When my body finally made me stop, I had to learn how to
                rest, how to ask for help and how to work in a way I could keep doing.
              </p>
              <p>
                Now I help other women, and the organizations they work for, learn that faster and
                with less damage. I speak to conferences, retreats and teams about burnout, recovery
                and wellbeing that holds up on a busy Tuesday.
              </p>
            </div>
          </div>
          <div className="nh-arch">
            <Photo name="noor-portrait.webp" alt="Portrait of Noor Halvorsen" />
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Background</p>
            <h2 style={{ marginTop: "1rem" }}>The short version</h2>
          </div>
          <div style={{ display: "grid", gap: "1rem" }}>
            <Placeholder title="PLACEHOLDER: career background">
              Add Noor's real work history before speaking, in two or three lines.
            </Placeholder>
            <Placeholder title="PLACEHOLDER: training and credentials">
              Add only real qualifications. Leave this out if there are none to list.
            </Placeholder>
            <Placeholder title="PLACEHOLDER: where she lives and works">
              Home city, travel range and languages.
            </Placeholder>
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap">
          <p className="nh-kicker">What I care about</p>
          <div className="nh-values">
            {VALUES.map((v) => (
              <div key={v.t}>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BreathLine />
      <section className="nh-sec">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">For event planners</p>
            <h2 style={{ marginTop: "1rem" }}>How we'll work together</h2>
          </div>
          <ol className="nh-prose" style={{ paddingLeft: "1.2rem", display: "grid", gap: "1rem" }}>
            <li>
              <strong>A first call.</strong> Twenty minutes to hear about your event, your audience
              and what you hope changes.
            </li>
            <li>
              <strong>A clear proposal.</strong> The session I'd recommend, the format, timing and
              what's included.
            </li>
            <li>
              <strong>Prep that fits your event.</strong> I tailor examples to your industry and
              check in with your AV team.
            </li>
            <li>
              <strong>On the day.</strong> I arrive early, stay for the room, and send a short
              resource page for attendees.
            </li>
          </ol>
        </div>
      </section>
      <section className="nh-sec nh-band">
        <div className="nh-wrap">
          <h2>Planning an event for people who need a breather?</h2>
          <Link to="/book" className="nh-btn">
            Send a booking inquiry
          </Link>
        </div>
      </section>
    </Layout>
  );
}
