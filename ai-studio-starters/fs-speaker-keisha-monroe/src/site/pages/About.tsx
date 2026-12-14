import { Link } from "@tanstack/react-router";
import Layout, { Lane, Rope } from "../Layout";
import { Photo } from "@/lib/Photo";

export default function About() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap" style={{ paddingBottom: 56 }}>
          <span className="eyebrow">About Keisha</span>
          <h1 className="big">
            The calm<span>in the room.</span>
          </h1>
        </div>
      </section>
      <Rope />
      <Lane no="1" label="Her story">
        <span className="eyebrow">In her words</span>
        <div className="cols2">
          <div>
            <Photo
              name="keisha-pool.webp"
              alt="Keisha Monroe standing on a pool deck beside the lane ropes"
              style={{ width: "100%", height: "auto", display: "block", marginBottom: 24 }}
            />
            <p className="lede">
              I study what happens to good people in hard moments. The presentation that matters,
              the shift that runs long, the call where everyone is waiting on you.
            </p>
          </div>
          <div>
            <p>
              Most of us were never taught how to perform under pressure. We were told to push
              harder or to relax, and neither works when your heart is racing. My talks are about
              the small, repeatable habits that keep your thinking clear when it matters most.
            </p>
            <div className="placeholder">
              Placeholder bio facts: add Keisha's real background, training and work history here.
              Do not add credentials she does not hold.
            </div>
          </div>
        </div>
      </Lane>
      <Rope thin />
      <Lane no="2" tone="mist" label="Values">
        <span className="eyebrow">What she holds to</span>
        <ul className="splits">
          <li>
            <span className="t">A</span>
            <span className="what">
              Useful by Monday. Every talk ends with something the audience can practice that week.
            </span>
            <span className="tag">Practical</span>
          </li>
          <li>
            <span className="t">B</span>
            <span className="what">
              Honest about pressure. No pretending stress goes away if you think positive.
            </span>
            <span className="tag">Honest</span>
          </li>
          <li>
            <span className="t">C</span>
            <span className="what">
              Built for your room. Stories and exercises are fitted to your industry and audience.
            </span>
            <span className="tag">Tailored</span>
          </li>
        </ul>
      </Lane>
      <Rope thin />
      <Lane no="3" label="Working with planners">
        <span className="eyebrow">How she works with event planners</span>
        <h2 className="h2">Easy to book. Easy to host.</h2>
        <ul className="splits">
          <li>
            <span className="t">Wk 1</span>
            <span className="what">Intro call to learn your goals, audience and timing.</span>
            <span className="tag">Call</span>
          </li>
          <li>
            <span className="t">Wk 2</span>
            <span className="what">Written proposal with talk options and logistics.</span>
            <span className="tag">Proposal</span>
          </li>
          <li>
            <span className="t">−30d</span>
            <span className="what">Prep call with your team, plus intro copy and headshots.</span>
            <span className="tag">Prep</span>
          </li>
          <li>
            <span className="t">−7d</span>
            <span className="what">AV check and run-of-show review.</span>
            <span className="tag">Tech</span>
          </li>
        </ul>
        <div className="row">
          <Link to="/book" className="btn">
            Start a booking inquiry
          </Link>
        </div>
      </Lane>
    </Layout>
  );
}
