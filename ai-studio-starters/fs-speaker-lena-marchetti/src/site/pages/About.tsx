import { Link } from "@tanstack/react-router";
import { ChapterOpen, Layout, Placeholder } from "../Layout";

export default function About() {
  return (
    <Layout chapter="Chapter II" runningHead="The storyteller" folio={2}>
      <ChapterOpen
        num="II"
        title={
          <>
            A life spent <em>listening</em> first.
          </>
        }
        kicker="Lena's story, in her own words."
      />
      <div className="lm-page">
        <section className="lm-spread">
          <p className="lm-margin">
            Her story<em>¶</em>
          </p>
          <div className="lm-body">
            <p className="lm-drop">
              My family told stories the way other families said grace. Somebody always had one, and
              somebody always laughed before the end. It took me years to see that those evenings
              taught me everything I now teach on stage: start small, tell the truth, and leave room
              for the listener.
            </p>
            <p className="lm-pull">
              The stories we hide are often the ones that would help someone most.
            </p>
            <p>
              I write, I teach and I speak. In every room my goal is the same. I want people to
              leave knowing that their own life holds a story worth telling, and to have a simple
              way to tell it.
            </p>
            <Placeholder>
              PLACEHOLDER bio facts: add Lena's real background, books she has written, where she is
              based and how long she has been speaking. Do not publish until these are true.
            </Placeholder>
          </div>
        </section>

        <section className="lm-spread">
          <p className="lm-margin">
            What she values<em>§</em>
          </p>
          <div className="lm-body">
            <h3>Truth before polish</h3>
            <p>A real moment, told plainly, moves a room more than a perfect script.</p>
            <h3>Care with other people's stories</h3>
            <p>
              Nobody is asked to share more than they choose. Workshops are built for safety first.
            </p>
            <h3>Something to take home</h3>
            <p>Every session ends with a practice people can use the next morning.</p>
          </div>
        </section>

        <section className="lm-spread">
          <p className="lm-margin">
            Working together<em>&amp;</em>
          </p>
          <div className="lm-body">
            <h2>How Lena works with event planners</h2>
            <ol className="lm-list">
              <li>
                A short call to learn about your audience, theme and the feeling you want in the
                room.
              </li>
              <li>A written proposal with the talk, the format and what is included.</li>
              <li>A prep call two weeks out, and a quick tech check on the day.</li>
              <li>Simple follow-up material for attendees, if you would like it.</li>
            </ol>
            <Link to="/book" className="lm-btn">
              Start with an inquiry
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
