import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout, MemberCard, Split } from "@/site/Layout";
import { EmailCapture } from "@/site/LeadForm";
import { EPISODES, SUBJECTS } from "@/site/episodes-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

const BARS = [
  8, 14, 20, 12, 26, 18, 30, 22, 16, 28, 12, 24, 18, 10, 22, 30, 14, 20, 26, 12, 18, 24, 10, 16, 28,
  20, 12, 22,
];

function Home() {
  const latest = EPISODES[0];
  return (
    <Layout>
      <section className="sa-hero">
        <div className="sa-hero-copy">
          <div>
            <p className="sa-kicker">A podcast and a members circle</p>
            <h1 className="sa-display">
              Starting something new <em>takes company.</em>
            </h1>
            <p className="sa-lede">
              {BRAND.name} is a show for women beginning again, at forty, fifty, sixty and beyond.
              Listen for the honest stories. Join the circle for the people.
            </p>
            <div className="sa-hero-actions">
              <Link to="/episodes" className="sa-btn">
                {latest ? "Listen to the latest" : "See what we talk about"}
              </Link>
              <Link to="/members" className="sa-link">
                See what members get
              </Link>
            </div>
          </div>
          {LISTEN_LINKS.length > 0 && (
            <div className="sa-listen">
              <span>Listen on</span>
              {LISTEN_LINKS.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="sa-hero-media">
          <Photo
            name="living-room-circle.webp"
            alt="A group of women of different ages laughing together in a living room"
            fetchPriority="high"
          />
          <MemberCard />
        </div>
      </section>

      <Split
        kicker={latest ? "Newest" : "On the show"}
        title={latest ? "The latest episode" : "What we talk about"}
      >
        <div className="sa-player" style={latest ? undefined : { display: "block" }}>
          {latest && <span className="sa-play" aria-hidden="true" />}
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>
              {latest ? `Episode ${latest.no} · ${latest.title}` : SUBJECTS[0].title}
            </p>
            {latest && (
              <div className="sa-wave" aria-hidden="true">
                {BARS.map((h, i) => (
                  <i key={i} style={{ height: `${h * 3}%` }} />
                ))}
              </div>
            )}

            <small>{latest ? `${latest.minutes} minutes` : SUBJECTS[0].topic}</small>
          </div>
        </div>
        <p style={{ marginTop: "1.5rem" }}>{latest ? latest.summary : SUBJECTS[0].summary}</p>
        <Link to="/episodes" className="sa-link">
          {latest ? "Browse every episode" : "See every topic"}
        </Link>
      </Split>

      <Split kicker="Who it is for" title="For the woman who is ready to begin again" tone="blush">
        <ol className="sa-rows">
          <li>
            <div>
              <h3 className="sa-h3">You have done the long career</h3>
              <p>
                You raised the kids, ran the department or held the house together. Now you want
                something that is yours.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">You have an idea, half formed</h3>
              <p>
                A business, a degree, a move or a creative practice. You want to hear from women who
                started from the same place.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">You would rather not do it alone</h3>
              <p>
                The show gives you the stories. The members circle gives you a monthly room of women
                who answer back.
              </p>
            </div>
          </li>
        </ol>
      </Split>

      <Split kicker="The members circle" title="A small room that meets every month" tone="plum">
        <p style={{ fontSize: "1.2rem", maxWidth: "34rem" }}>
          Members get a monthly live circle{BRAND.host && ` with ${BRAND.host}`}, a private space to
          share what they are working on, and the bonus conversations that do not make the public
          feed.
        </p>
        <Link to="/members" className="sa-btn">
          Join the waitlist
        </Link>
      </Split>

      <Split kicker="On the show" title="A note you can read over coffee">
        <div style={{ display: "grid", gap: "2rem" }}>
          <figure className="sa-photo">
            <Photo
              name="window-journal.webp"
              alt="A woman wearing headphones writes in a journal beside a window"
              loading="lazy"
              style={{ aspectRatio: "4 / 5", maxHeight: "34rem" }}
            />
          </figure>
          <div>
            <p className="sa-h3">One short letter from the show</p>
            <p>One question to sit with, and word of the next circle.</p>
            <EmailCapture
              kind="subscribe"
              cta="Get the letter"
              done="You are on the list. Thank you for being here."
            />
          </div>
        </div>
      </Split>
    </Layout>
  );
}
