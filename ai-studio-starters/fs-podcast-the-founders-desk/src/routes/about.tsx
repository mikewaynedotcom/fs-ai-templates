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
            <p className="fd-kicker">About the host</p>
            <h1 className="fd-h1">I ask founders the questions I needed answered.</h1>
          </div>
          <figure style={{ margin: 0 }}>
            <Photo
              name="founder-studio.webp"
              alt="Portrait of the host in her studio office"
              className="fd-photo"
              style={{ aspectRatio: "4 / 5" }}
            />
            <figcaption className="fd-cap">{BRAND.host}. Portrait placeholder.</figcaption>
          </figure>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread">
          <div>
            <p className="fd-kicker">The short version</p>
            <h2 className="fd-h2">{BRAND.host}</h2>
            <div className="fd-ph">
              <strong>Add your bio</strong>Two or three sentences on what you have built, who you
              work with now, and why you started the show.
            </div>
          </div>
          <div className="fd-col-rule">
            <p className="fd-drop">
              The Founders&rsquo; Desk started as a notebook. Every time I met a woman running a
              company, I wrote down what she told me about money, hiring and the hard months. The
              notes were too useful to keep in a drawer.
            </p>
            <p>
              Each episode is one long conversation. We talk about real numbers when the guest is
              comfortable, the decisions she second-guessed, and the work that happens before anyone
              is watching.
            </p>
            <p>
              Replace these paragraphs with your own story. Keep it in first person and keep it
              plain.
            </p>
          </div>
        </div>
      </section>
      <section className="fd-sec">
        <div className="fd-wrap fd-spread is-flip">
          <div>
            <p className="fd-kicker">How an episode is made</p>
            <ol className="fd-list">
              <li>I read everything the guest has written and listen to every past interview.</li>
              <li>
                We talk for twenty minutes before recording, so the real conversation starts warm.
              </li>
              <li>We record for about ninety minutes and keep the best hour.</li>
              <li>The guest sees the show notes before anything goes live.</li>
            </ol>
          </div>
          <figure className="fd-pull">
            <blockquote>
              &ldquo;Placeholder quote from you about why these stories matter.&rdquo;
            </blockquote>
            <figcaption>Replace with a line in your own words</figcaption>
          </figure>
        </div>
      </section>
      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <div className="fd-ph">
            <strong>Add a real listener note here</strong>Paste a message a listener actually sent
            you, with their permission and their first name.
          </div>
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
