import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout, Placeholder, Split } from "@/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">About the host</p>
          <h1 className="sa-display">{BRAND.host}</h1>
        </div>
        <p className="sa-lede">
          Host of {BRAND.name}. Replace this line with one sentence about who you are and what you
          started over yourself.
        </p>
      </header>
      <Split kicker="The story" title="Why this show exists">
        <figure className="sa-photo" style={{ marginBottom: "2.5rem" }}>
          <Photo
            name="window-journal.webp"
            alt="A woman wearing headphones writes in a journal beside a window"
            loading="lazy"
            style={{ aspectRatio: "4 / 3" }}
          />
          <figcaption>Replace with a portrait of the host.</figcaption>
        </figure>
        <p>
          Placeholder story. Write three or four short paragraphs in your own voice: the moment you
          decided to begin again, what was harder than you expected, and why you wanted other women
          in the room with you.
        </p>
        <p>
          Keep it plain and specific. A real detail from your own life does more than a list of
          credentials.
        </p>
      </Split>
      <Split kicker="What you can expect" title="How the show works" tone="blush">
        <ol className="sa-rows">
          <li>
            <div>
              <h3 className="sa-h3">A new episode every week</h3>
              <p>
                Solo episodes with one practical idea, and guest conversations with women who
                started over.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">Real stories, told carefully</h3>
              <p>Guests share what worked and what did not. Nobody is selling a shortcut.</p>
            </div>
          </li>
        </ol>
      </Split>
      <Split kicker="Credentials" title="Background">
        <Placeholder>
          Add your real background here: past work, training, books or press you can link to.
        </Placeholder>
        <p style={{ marginTop: "2rem" }}>
          <Link to="/contact" className="sa-btn">
            Invite {BRAND.host} to speak
          </Link>
        </p>
      </Split>
    </Layout>
  );
}
