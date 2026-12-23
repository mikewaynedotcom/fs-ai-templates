import { createFileRoute, Link } from "@tanstack/react-router";
import Layout, { Mark, Stamp } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text">
            <p className="wc-eyebrow">
              <Stamp t="About" /> {BRAND.host ? "The host" : "The show"}
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(48px, 7vw, 112px)" }}>
              {BRAND.host || "Go and look."}
            </h1>
            <p className="wc-hero-lede">
              {BRAND.hostRole && `${BRAND.hostRole}. `}
              Wildly Curious is a podcast for people who stop on a walk to turn over a leaf and
              wonder about it all the way home.
            </p>
          </div>
          <figure className="wc-hero-fig">
            <Photo
              name="host-meadow.webp"
              alt="A woman writing notes in a meadow"
              width={1024}
              height={1536}
            />
          </figure>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Why the show exists</p>
          </div>
          <div className="wc-main wc-prose">
            <p className="wc-lead">
              Most science reaches us as a headline. This is the <Mark>slow version</Mark>, with mud
              on its boots.
            </p>
            <p>
              You don't need a degree to notice that the frogs went quiet or that the oak dropped
              its leaves late this year. You only need somebody to say that it's a good question.
            </p>
            <p>
              Each episode follows one question. A guest who has spent years on it walks us through
              what is known so far, and says so when nobody is sure yet.
            </p>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">How an episode is made</p>
          </div>
          <div className="wc-main">
            <ol className="wc-index">
              <li>
                <Stamp t="00:00:00" />
                <div>
                  <h3>A question worth a walk</h3>
                  <p>Listener letters and field notes decide what we chase next.</p>
                </div>
              </li>
              <li>
                <Stamp t="00:10:00" />
                <div>
                  <h3>A guest who has lived with it</h3>
                  <p>
                    Researchers, rangers, gardeners and naturalists. Experience matters more than
                    titles.
                  </p>
                </div>
              </li>
              <li>
                <Stamp t="00:45:00" />
                <div>
                  <h3>A transcript you can search</h3>
                  <p>Timestamps sit beside the words, so the good parts are easy to share.</p>
                </div>
              </li>
            </ol>
            <p style={{ marginTop: 32 }}>
              <Link to="/contact" className="wc-textlink">
                Invite the show to speak, or pitch a guest
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Take part</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">What have you been wondering about?</h2>
            <Link to="/contact" className="wc-textlink">
              Send us your question
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
