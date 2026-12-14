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
              <Stamp t="About" /> The host
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(48px, 7vw, 112px)" }}>
              {BRAND.host}
            </h1>
            <p className="wc-hero-lede">
              {BRAND.hostRole}. Replace this line with where you work, what you study and the
              question that started the show.
            </p>
          </div>
          <figure className="wc-hero-fig">
            <Photo
              name="host-meadow.webp"
              alt="The host writing notes in a meadow"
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
              Most science reaches us as a headline. I wanted the <Mark>slow version</Mark>, the one
              with mud on its boots.
            </p>
            <p>
              Placeholder: tell your story here in a few short paragraphs. Where you grew up, the
              first thing in nature that made you stop, and the path that took you into fieldwork.
            </p>
            <p>
              Each episode follows one question. A guest who has spent years on it joins me, and we
              walk it through plainly, so anyone can follow along.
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
                  <p>
                    Every episode is published with timestamps, so the good parts are easy to share.
                  </p>
                </div>
              </li>
            </ol>
            <p style={{ marginTop: 32 }}>
              <Link to="/contact" className="wc-textlink">
                Invite me to speak or pitch a guest
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Credentials</p>
          </div>
          <div className="wc-main">
            <div className="wc-ph">
              Add your real degrees, institutions and published work here.
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
