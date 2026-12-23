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
          <p className="lb-kicker">{BRAND.host ? "About the host" : "About the show"}</p>
          <h1 className="lb-display lb-display-sm">
            {BRAND.host ? `Hi, I'm ${BRAND.host}.` : "A show for the second start."}
          </h1>
          <p className="lb-lede">
            Late Bloomers Radio is for women who are changing careers after forty, and for the ones
            still deciding.
          </p>
          <p>
            Most career stories begin at twenty-five. Plenty of good ones begin much later, after
            the children, the layoff or the birthday that made somebody stop and think.
          </p>
          <p>
            Each conversation is with one woman who made the change after forty. She talks about the
            moment she knew, and then she gets honest about the money and the first year.
          </p>
        </div>
        <figure className="lb-about-photo">
          <Photo
            name="host-kitchen-table.webp"
            alt="A woman recording at a kitchen table"
            width={1024}
            height={1536}
          />
        </figure>
      </section>
      <Wave className="lb-rule" />
      <section className="lb-timeline">
        <h2 className="lb-h2">How a conversation goes</h2>
        <ol>
          <li>
            <span>Before</span>
            <p>The career she built first, and what it gave her.</p>
          </li>
          <li>
            <span>The turn</span>
            <p>The day she knew it was time, and who she told.</p>
          </li>
          <li>
            <span>Money</span>
            <p>What the change cost, and how she covered it.</p>
          </li>
          <li>
            <span>Year one</span>
            <p>The slow parts, the good surprises, and what she would do sooner.</p>
          </li>
        </ol>
      </section>
      <section className="lb-notes">
        <Link to="/work-with-me" className="lb-arrow">
          Coaching and speaking
        </Link>
      </section>
    </Layout>
  );
}
