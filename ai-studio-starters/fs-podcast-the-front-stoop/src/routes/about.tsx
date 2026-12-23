import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <div className="wrap">
        <div className="sheet reveal">
          <div className="col c7">
            <p className="kicker">{BRAND.host ? "Meet the host" : "About the show"}</p>
            <h1 className="h1">The best seat on the block is the bottom step.</h1>
            <p className="deck" style={{ marginTop: "1rem" }}>
              The Front Stoop is a podcast about Brooklyn blocks and the women who know them by
              heart.
            </p>
            <p className="byline" style={{ marginTop: "1.4rem" }}>
              {BRAND.host && `By ${BRAND.host} · `}
              {BRAND.borough}
            </p>
            <div className="cols-text" style={{ marginTop: "1.4rem" }}>
              <p className="dropcap">
                On a lot of streets, one stoop works as the front desk. Anyone who needs directions,
                a recommendation or the latest news stops there first, and the woman sitting on it
                usually has an answer.
              </p>
              <p>
                Blocks change, and the stories tend to leave with the people who told them. This
                show asks for them while the neighbors who remember are still around to tell it
                right.
              </p>
              <p>
                The show is small on purpose. One guest sits down for one conversation, with enough
                time to finish the story the way she wants to tell it.
              </p>
            </div>
          </div>
          <aside className="col c5">
            <figure className="fig">
              <Photo
                name="stoop-golden-hour.webp"
                alt="Two women talking on a brownstone stoop in late golden light"
                style={{ aspectRatio: "4 / 5", objectFit: "cover" }}
              />
            </figure>
            <div className="section-head" style={{ marginTop: "1.6rem" }}>
              <h2>How the show works</h2>
            </div>
            <ol style={{ paddingLeft: "1.2rem", margin: "1rem 0 0" }}>
              <li style={{ marginBottom: ".7rem" }}>
                A neighbor gets suggested, often by someone who loves her stories.
              </li>
              <li style={{ marginBottom: ".7rem" }}>
                We meet first, without a microphone, over coffee.
              </li>
              <li style={{ marginBottom: ".7rem" }}>
                We record where she is most at home, usually outside.
              </li>
              <li>She hears the episode before anyone else does.</li>
            </ol>
          </aside>
        </div>
        <div className="sheet" style={{ paddingTop: 0 }}>
          <figure className="fig col c8">
            <Photo
              name="brownstone-corner.webp"
              alt="Brownstones and a street tree on a quiet Brooklyn corner"
              loading="lazy"
              style={{ aspectRatio: "16 / 9" }}
            />
            <figcaption>The kind of corner this show is made on.</figcaption>
          </figure>
          <div className="col c4">
            <p className="kicker">Know someone?</p>
            <h2 className="h2">The best guests come from a neighbor's suggestion.</h2>
            <Link to="/contact" className="btn brick">
              Suggest a guest
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
