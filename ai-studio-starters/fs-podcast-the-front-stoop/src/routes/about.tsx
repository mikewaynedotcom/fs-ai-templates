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
            <p className="kicker">Meet the host</p>
            <h1 className="h1">{BRAND.host} grew up listening from the bottom step.</h1>
            <p className="deck" style={{ marginTop: "1rem" }}>
              Replace this with your own story. Keep it short and specific: the block, the people
              and the reason you started recording.
            </p>
            <p className="byline" style={{ marginTop: "1.4rem" }}>
              By {BRAND.host} · {BRAND.borough}
            </p>
            <div className="cols-text" style={{ marginTop: "1.4rem" }}>
              <p className="dropcap">
                Placeholder story. My grandmother's stoop was the neighborhood's front desk. Anyone
                who needed directions, a recommendation or the latest news stopped there first, and
                I sat one step below and listened.
              </p>
              <p>
                Placeholder story. Years later, the block had changed and most of those stories had
                gone with the people who told them. I bought a recorder and started asking.
              </p>
              <p>
                Placeholder story. The show is small on purpose. One guest, one conversation and
                enough time to let her finish the story the way she wants to tell it.
              </p>
              <p>Add a sentence here about what you do when you are not recording.</p>
            </div>
          </div>
          <aside className="col c5">
            <div
              className="ph"
              style={{
                aspectRatio: "4 / 5",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
              }}
            >
              Add a portrait of {BRAND.host} here, ideally on your own stoop.
            </div>
            <div className="section-head" style={{ marginTop: "1.6rem" }}>
              <h2>How the show works</h2>
            </div>
            <ol style={{ paddingLeft: "1.2rem", margin: "1rem 0 0" }}>
              <li style={{ marginBottom: ".7rem" }}>
                A neighbor is suggested, often by another guest.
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
            <h2 className="h2">Every guest so far came from a neighbor's suggestion.</h2>
            <Link to="/contact" className="btn brick">
              Suggest a guest
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
