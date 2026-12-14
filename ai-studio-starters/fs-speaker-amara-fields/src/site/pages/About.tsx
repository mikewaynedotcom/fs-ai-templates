import { Link } from "@tanstack/react-router";
import { Layout, Fn, Sn, Ph } from "../Layout";

export default function About() {
  return (
    <Layout>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">About</div>
          <div className="body-col">
            <h1 className="h-l">I talk about the things people whisper about in the break room.</h1>
            <p className="lede">
              My work is helping organizations speak plainly about women's health, so the people
              living it do not have to manage alone.
            </p>
            <p>
              I came to this work after years of watching capable colleagues leave, or go quiet,
              during the seasons their health was hardest
              <Fn n={1}>Placeholder story. Replace with Amara's own words and real history.</Fn>.
              Nobody was unkind. Nobody had the words.
            </p>
            <p>
              Now I spend my time in rooms full of managers, HR teams and employee networks, helping
              them find those words and build the small, steady habits that keep people well and at
              work.
            </p>
          </div>
          <aside className="side">
            <Ph title="Portrait" className="ph-img">
              Add a real photo of Amara here.
            </Ph>
            <Sn n={1}>All biography facts on this page are placeholders until confirmed.</Sn>
          </aside>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap paper">
          <div className="gut">§ 1 Values</div>
          <div className="body-col">
            <h3 className="h-m">Plain words</h3>
            <p>Medical terms are explained once, then used without fuss.</p>
            <h3 className="h-m">Privacy first</h3>
            <p>Nothing in a session asks anyone to share their own health story.</p>
            <h3 className="h-m">Something to take home</h3>
            <p>Every session ends with a next step a team can act on that week.</p>
          </div>
          <aside className="side">
            <Ph title="Credentials">Add verified qualifications and affiliations here.</Ph>
          </aside>
        </div>
      </section>

      <section className="sec">
        <div className="wrap paper">
          <div className="gut">§ 2 For planners</div>
          <div className="body-col">
            <h2 className="h-l">How we work together</h2>
            <p>
              <strong>A first call.</strong> Twenty minutes to hear about your audience and what you
              hope they leave with.
            </p>
            <p>
              <strong>A written outline.</strong> You see the shape of the session before anything
              is final
              <Fn n={2}>Outlines usually arrive within a week of the first call.</Fn>.
            </p>
            <p>
              <strong>A tech check.</strong> For virtual and hybrid events, a short run-through with
              your AV team.
            </p>
            <p>
              <strong>Follow-up.</strong> A one-page resource for attendees, branded to your event
              if you like.
            </p>
            <Link to="/book" className="btn">
              Start a booking inquiry
            </Link>
          </div>
          <aside className="side">
            <Sn n={2}>Timing is a placeholder. Adjust to your real process.</Sn>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
