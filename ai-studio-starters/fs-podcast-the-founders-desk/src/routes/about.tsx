import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout } from "@/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap fd-hero-grid">
          <div className="fd-numeral" data-num="01">
            <p className="fd-kicker">{BRAND.host ? "About the host" : "About the show"}</p>
            <h1 className="fd-h1">Founders answer the questions you wish you could ask.</h1>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="founder-studio.webp"
              alt="A woman standing in her studio office"
              className="fd-photo"
              style={{ aspectRatio: "4 / 5" }}
            />
            {BRAND.host && <figcaption className="fd-cap">{BRAND.host}</figcaption>}
          </figure>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div>
            <p className="fd-kicker">The short version</p>
            <h2 className="fd-h2">{BRAND.host || BRAND.name}</h2>
            <p>
              A podcast of long interviews with women who build companies, made for the woman who is
              building one herself.
            </p>
          </div>
          <div className="fd-col-rule">
            <p className="fd-drop">
              Women who run companies trade the useful stuff in private, over coffee or in a late
              text. What she paid herself in the first year. How she let someone go. This show asks
              those questions out loud so more women can hear the answers.
            </p>
            <p>
              Each episode is one long conversation. We talk about real numbers when the guest is
              comfortable, the decisions she second-guessed, and the work that happens before anyone
              is watching.
            </p>
          </div>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread is-flip">
          <div>
            <p className="fd-kicker">How a conversation goes</p>
            <ol className="fd-list">
              <li>We read up on the guest first, so nobody has to recite her biography.</li>
              <li>We talk a little before recording, and the real conversation starts warm.</li>
              <li>She decides which numbers she is comfortable sharing.</li>
              <li>The guest sees the show notes before anything goes live.</li>
            </ol>
          </div>
          <figure className="fd-pull">
            <blockquote>
              What did you know at the end of year one that nobody had told you?
            </blockquote>
            <figcaption>A question for every guest</figcaption>
          </figure>
        </div>
      </section>
      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <p className="fd-lede">Know a founder other women should hear from?</p>
          <p style={{ marginTop: 40 }}>
            <Link to="/contact" className="fd-btn">
              Suggest a guest
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
