import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Wave } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="lb-about">
        <div className="lb-about-copy">
          <p className="lb-kicker">About the host</p>
          <h1 className="lb-display lb-display-sm">Hi, I'm {BRAND.host}.</h1>
          <p className="lb-lede">
            Replace this with your own story. Where you worked before, the year you decided to
            change, and what you do now.
          </p>
          <p>
            I started this show because every career story I could find began at twenty-five. Mine
            began much later. So did the stories of most women I know.
          </p>
          <p>
            Each week I sit down with one woman who made the change after forty. We talk about the
            moment she knew, the people who doubted her, the money, and the first year.
          </p>
        </div>
        <figure className="lb-about-photo">
          <Photo
            name="host-kitchen-table.webp"
            alt="The host recording at her kitchen table"
            width={1024}
            height={1536}
          />
        </figure>
      </section>
      <Wave className="lb-rule" />
      <section className="lb-timeline">
        <h2 className="lb-h2">The short version</h2>
        <ol>
          <li>
            <span>Year</span>
            <p>Placeholder. Your first career, in one line.</p>
          </li>
          <li>
            <span>Year</span>
            <p>Placeholder. The moment you knew it was time.</p>
          </li>
          <li>
            <span>Year</span>
            <p>Placeholder. What you started, and how.</p>
          </li>
          <li>
            <span>Year</span>
            <p>Placeholder. The first episode of the show.</p>
          </li>
        </ol>
      </section>
      <section className="lb-notes">
        <div className="lb-placeholder">Add a real press mention here only if it exists.</div>
        <Link to="/work-with-me" className="lb-arrow">
          Coaching and speaking
        </Link>
      </section>
    </Layout>
  );
}
