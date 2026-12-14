import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout, MemberCard, Placeholder, Split } from "@/site/Layout";
import { EmailCapture } from "@/site/LeadForm";
import { EPISODES } from "@/site/episodes-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: BRAND.title }] }),
  component: Home,
});

const BARS = [
  8, 14, 20, 12, 26, 18, 30, 22, 16, 28, 12, 24, 18, 10, 22, 30, 14, 20, 26, 12, 18, 24, 10, 16, 28,
  20, 12, 22,
];

function Home() {
  const latest = EPISODES[0]!;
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
              {BRAND.name} is a weekly show for women beginning again, at forty, fifty, sixty and
              beyond. Listen for the honest stories. Join the circle for the people.
            </p>
            <div className="sa-hero-actions">
              <Link to="/episodes" className="sa-btn">
                Listen to the latest
              </Link>
              <Link to="/members" className="sa-link">
                See what members get
              </Link>
            </div>
          </div>
          <div className="sa-listen">
            <span>Listen on</span>
            <a href={BRAND.listen.apple}>Apple Podcasts</a>
            <a href={BRAND.listen.spotify}>Spotify</a>
            <a href={BRAND.listen.youtube}>YouTube</a>
          </div>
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

      <Split kicker="New this week" title="The latest episode">
        <div className="sa-player" aria-label="Latest episode">
          <span className="sa-play" aria-hidden="true" />
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>
              Episode {latest.no} · {latest.title}
            </p>
            <div className="sa-wave" aria-hidden="true">
              {BARS.map((h, i) => (
                <i key={i} style={{ height: `${h * 3}%` }} />
              ))}
            </div>
            <small>{latest.minutes} minutes · Sample episode</small>
          </div>
        </div>
        <p style={{ marginTop: "1.5rem" }}>{latest.summary}</p>
        <Link to="/episodes" className="sa-link">
          Browse every episode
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
          Members get a monthly live circle with {BRAND.host}, a private space to share what they
          are working on, and the bonus conversations that do not make the public feed.
        </p>
        <div style={{ margin: "2.5rem 0" }}>
          <Placeholder>
            Add a real member note here, with her permission and first name.
          </Placeholder>
        </div>
        <Link to="/members" className="sa-btn">
          Join the waitlist
        </Link>
      </Split>

      <Split kicker="On the show" title="Morning notes from the host">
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
            <p className="sa-h3">One short letter on Sundays</p>
            <p>The week's episode, one question to sit with and the date of the next circle.</p>
            <EmailCapture
              kind="subscribe"
              cta="Get the Sunday letter"
              done="You are on the list. The next letter arrives on Sunday."
            />
          </div>
        </div>
      </Split>
    </Layout>
  );
}
