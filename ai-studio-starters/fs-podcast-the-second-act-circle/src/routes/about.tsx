import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout, Split } from "@/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">{BRAND.host ? "About the host" : "About the show"}</p>
          <h1 className="sa-display">{BRAND.host || "Company for the second act."}</h1>
        </div>
        <p className="sa-lede">
          {BRAND.name} is a podcast and a members circle for women who are starting something new
          later in life.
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
        </figure>
        <p>
          Starting over at fifty can be a quiet business. Friends are settled, the family is used to
          the old you, and most advice was written for somebody half your age.
        </p>
        <p>
          This show puts other women in the room. They talk about the moment they decided to begin
          again and about the parts that turned out harder than they expected. The circle is where
          you get to talk back.
        </p>
      </Split>
      <Split kicker="What you can expect" title="How the show works" tone="blush">
        <ol className="sa-rows">
          <li>
            <div>
              <h3 className="sa-h3">Solo episodes and guests</h3>
              <p>
                Some episodes share one practical idea. Others are conversations with women who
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
      <Split kicker="Get in touch" title="Bring this conversation to your group">
        <p>
          Women's groups, libraries and workplaces can invite the show to speak about beginning
          again. Send a note with the date and the kind of room you have.
        </p>
        <p style={{ marginTop: "2rem" }}>
          <Link to="/contact" className="sa-btn">
            Invite {BRAND.host || "the show"} to speak
          </Link>
        </p>
      </Split>
    </Layout>
  );
}
