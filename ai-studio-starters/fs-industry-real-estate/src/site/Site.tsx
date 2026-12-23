import { useCallback, useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import FloorPlan from "./FloorPlan";
import GuestBook from "./GuestBook";
import QrCard from "./QrCard";
import ShowingPicker from "./ShowingPicker";
import { FIRST, HOMES, LISTINGS, findListing, type Listing } from "./listings";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#listings", label: LISTINGS.length > 0 ? "Listings" : "Floor plans" },
  { href: "#open-houses", label: "Open houses" },
  { href: "#showing", label: LISTINGS.length > 0 ? "Book a showing" : "Book a time" },
  ...(LISTINGS.length > 0 ? [{ href: "#agents", label: "For agents" }] : []),
  { href: "#contact", label: "Contact" },
];

function Specs({ l }: { l: Listing }) {
  return (
    <dl className="lv-specs">
      <div>
        <dt>Beds</dt>
        <dd>{l.beds}</dd>
      </div>
      <div>
        <dt>Baths</dt>
        <dd>{l.baths}</dd>
      </div>
      <div>
        <dt>Sq ft, approx.</dt>
        <dd>{l.sqft}</dd>
      </div>
      <div>
        <dt>Asking</dt>
        <dd>{l.price}</dd>
      </div>
    </dl>
  );
}

function Arrow() {
  // A hand-drawn brass arrow for the photo annotation.
  return (
    <svg className="lv-annot__arrow" viewBox="0 0 120 70" aria-hidden="true">
      <path d="M4 62 C 30 60, 62 52, 84 30 C 92 22, 99 15, 104 8" />
      <path d="M92 10 C 97 9, 101 8, 105 7 C 105 12, 104 17, 103 21" />
    </svg>
  );
}

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [openHouse, setOpenHouse] = useState<Listing | null>(null);
  const [tryListing, setTryListing] = useState(FIRST?.slug ?? "");

  // Open-house mode: /?openhouse=<listing-slug>
  useEffect(() => {
    const read = () =>
      setOpenHouse(findListing(new URLSearchParams(window.location.search).get("openhouse")));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const enter = useCallback((slug: string) => {
    window.history.pushState(null, "", `?openhouse=${slug}`);
    setOpenHouse(findListing(slug));
    window.scrollTo({ top: 0 });
  }, []);
  const leave = useCallback(() => {
    window.history.pushState(null, "", window.location.pathname + window.location.hash);
    setOpenHouse(null);
    window.scrollTo({ top: 0 });
  }, []);

  const featured = FIRST;
  const plate = featured?.photo ?? HOMES[0]?.photo;

  if (openHouse) {
    return (
      <div className="lv-site">
        <GuestBook listing={openHouse} onExit={leave} />
      </div>
    );
  }

  return (
    <div className="lv-site">
      <a className="lv-skip" href="#main">
        Skip to content
      </a>

      <header className="lv-header">
        <a className="lv-wordmark" href="#top" aria-label={`${BRAND.name}, back to top`}>
          {/* EDIT: wordmark */}
          Linden <span className="lv-amp">&amp;</span> Vey
        </a>
        <button
          type="button"
          className="lv-menu"
          aria-expanded={menu}
          aria-controls="lv-nav"
          onClick={() => setMenu((m) => !m)}
        >
          <span>{menu ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
          </svg>
        </button>
        <nav id="lv-nav" className={`lv-nav ${menu ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
              {n.label}
            </a>
          ))}
          {BRAND.phone && (
            <a className="lv-nav__phone" href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>
              {BRAND.phone}
            </a>
          )}
        </nav>
      </header>

      <main id="main">
        {/* HERO: the featured listing, hung like a gallery wall */}
        <section id="top" className="lv-hero" aria-labelledby="hero-h">
          <figure className="lv-hero__photo lv-framed">
            {plate && <Photo name={plate.name} alt={plate.alt} fetchPriority="high" />}
            <div className="lv-annot" aria-hidden="true">
              <span className="lv-annot__text">Look up first, then at the windows</span>
              <Arrow />
            </div>
            <figcaption className="lv-wall-label">
              <span className="lv-smallcaps">Plate 1</span>
              <strong>{featured ? featured.title : "A parlor floor"}</strong>
              <span>{featured ? `${featured.neighborhood}, Brooklyn` : "Brownstone Brooklyn"}</span>
              <span className="lv-wall-label__note">{plate?.caption}</span>
            </figcaption>
          </figure>

          <div className="lv-hero__wall">
            <p className="lv-smallcaps lv-brass">Residential sales in Brooklyn</p>
            {/* EDIT: headline and intro */}
            <h1 id="hero-h" className="lv-hero__h">
              Brooklyn homes, shown slowly.
            </h1>
            <p className="lv-hero__lede">
              We're a small brokerage selling brownstone floors and co-ops across Brooklyn. We take
              our time with each home, and we'd like you to take yours.
            </p>

            <div className="lv-sheet">
              {featured ? (
                <>
                  <div className="lv-sheet__head">
                    <span className="lv-smallcaps">Now showing</span>
                    <span className="lv-sheet__when">{featured.openHouse}</span>
                  </div>
                  <p className="lv-sheet__addr">{featured.address}</p>
                  <Specs l={featured} />
                </>
              ) : (
                <>
                  <div className="lv-sheet__head">
                    <span className="lv-smallcaps">Start with a conversation</span>
                    <span className="lv-sheet__when">By appointment</span>
                  </div>
                  <p className="lv-entry__note">
                    Tell us how you want to live and what you can spend. We'll tell you which blocks
                    and which floors make sense, and what to look at twice.
                  </p>
                </>
              )}
              <div className="lv-sheet__actions">
                <a className="lv-btn lv-btn--solid" href="#showing">
                  {featured ? "Book a private showing" : "Book a time"}
                </a>
                {featured ? (
                  <button
                    type="button"
                    className="lv-textlink"
                    onClick={() => enter(featured.slug)}
                  >
                    At the open house? Sign in
                  </button>
                ) : (
                  <a className="lv-textlink" href="#listings">
                    See the floor plans
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* LISTINGS: an exhibition checklist, one entry per home */}
        <section id="listings" className="lv-section lv-listings" aria-labelledby="listings-h">
          <div className="lv-section__head">
            <p className="lv-smallcaps lv-brass">{featured ? "On view" : "Know before you go"}</p>
            <h2 id="listings-h" className="lv-h2">
              {featured ? "Current listings" : "Three floors you'll meet in a brownstone"}
            </h2>
            <p className="lv-section__intro">
              {featured
                ? "Each home comes with a floor plan we draw ourselves, so you know where the light falls before you visit."
                : "Most brownstones were built as one house and split up later. Knowing which floor you're standing on tells you a lot about the light and the noise."}
            </p>
          </div>

          <ol className="lv-entries">
            {LISTINGS.map((l, i) => (
              <li key={l.slug} className={`lv-entry ${i % 2 ? "lv-entry--flip" : ""}`}>
                <div className="lv-entry__visual">
                  {i > 0 && l.photo ? (
                    <figure className="lv-framed lv-entry__photo">
                      <Photo name={l.photo.name} alt={l.photo.alt} loading="lazy" />
                    </figure>
                  ) : null}
                  <figure className="lv-entry__plan">
                    <FloorPlan plan={l.plan} title={l.title} />
                    <figcaption className="lv-caption">
                      Floor plan, drawn by our office. Measurements approximate.
                    </figcaption>
                  </figure>
                </div>

                <div className="lv-entry__text">
                  <p className="lv-entry__num">
                    <span className="lv-smallcaps">No. {i + 1}</span>
                    <span className="lv-smallcaps lv-ink-soft">{l.neighborhood}</span>
                  </p>
                  <h3 className="lv-entry__h">{l.title}</h3>
                  <p className="lv-entry__type">{l.type}</p>
                  <Specs l={l} />
                  <p className="lv-entry__note">{l.note}</p>
                  <p className="lv-label">
                    <span className="lv-smallcaps">Open house</span>
                    <span>{l.openHouse}</span>
                    <span>With {l.agent}</span>
                  </p>
                  <div className="lv-entry__actions">
                    <a className="lv-btn lv-btn--line" href="#showing">
                      Book a showing
                    </a>
                    <button type="button" className="lv-textlink" onClick={() => enter(l.slug)}>
                      Guest book
                    </button>
                  </div>
                </div>
              </li>
            ))}
            {!featured &&
              HOMES.map((h, i) => (
                <li key={h.slug} className={`lv-entry ${i % 2 ? "lv-entry--flip" : ""}`}>
                  <div className="lv-entry__visual">
                    {i > 0 && h.photo ? (
                      <figure className="lv-framed lv-entry__photo">
                        <Photo name={h.photo.name} alt={h.photo.alt} loading="lazy" />
                      </figure>
                    ) : null}
                    <figure className="lv-entry__plan">
                      <FloorPlan plan={h.plan} title={h.title} />
                      <figcaption className="lv-caption">
                        A typical layout, drawn by our office. Every house varies.
                      </figcaption>
                    </figure>
                  </div>
                  <div className="lv-entry__text">
                    <h3 className="lv-entry__h">{h.title}</h3>
                    <p className="lv-entry__type">{h.kind}</p>
                    <p className="lv-entry__note">{h.note}</p>
                    <p className="lv-label">
                      <span className="lv-smallcaps">Worth asking</span>
                      <span>{h.ask}</span>
                    </p>
                    <div className="lv-entry__actions">
                      <a className="lv-btn lv-btn--line" href="#showing">
                        Talk it over with us
                      </a>
                    </div>
                  </div>
                </li>
              ))}
          </ol>
        </section>

        {/* OPEN HOUSES: how the guest book works */}
        <section id="open-houses" className="lv-band" aria-labelledby="oh-h">
          <figure className="lv-band__photo lv-framed">
            <Photo
              name="buyer-listing-sheet.webp"
              alt="A woman's hands holding a printed listing sheet in a bright entry hall with a green front door"
              loading="lazy"
            />
            <figcaption className="lv-wall-label">
              <span className="lv-smallcaps">At the door</span>
              <span>The listing sheet, in hand before the tour ends.</span>
            </figcaption>
          </figure>

          <div className="lv-band__text">
            <p className="lv-smallcaps lv-brass-light">Open houses</p>
            <h2 id="oh-h" className="lv-h2">
              Sign the guest book with your phone.
            </h2>
            <p className="lv-band__lede">
              We put a small card by the door at our open houses. Here's what happens when you scan
              it.
            </p>
            <ol className="lv-steps">
              <li>
                <span className="lv-steps__n" aria-hidden="true">
                  i
                </span>
                <p>
                  <strong>Scan the card.</strong> Your phone camera opens our guest book for that
                  home. There's no app to download.
                </p>
              </li>
              <li>
                <span className="lv-steps__n" aria-hidden="true">
                  ii
                </span>
                <p>
                  <strong>Answer a few short questions.</strong> Your name and email, and a little
                  about where you are in your search.
                </p>
              </li>
              <li>
                <span className="lv-steps__n" aria-hidden="true">
                  iii
                </span>
                <p>
                  <strong>Get the listing sheet.</strong> The agent hosting emails it to you that
                  day, floor plan included.
                </p>
              </li>
              <li>
                <span className="lv-steps__n" aria-hidden="true">
                  iv
                </span>
                <p>
                  <strong>Come back on your own time.</strong> Pick a slot for a private showing
                  right from the guest book.
                </p>
              </li>
            </ol>

            {featured && (
              <div className="lv-try">
                <div className="lv-field lv-field--dark">
                  <label htmlFor="try-listing">See the guest book for</label>
                  <select
                    id="try-listing"
                    value={tryListing}
                    onChange={(e) => setTryListing(e.target.value)}
                  >
                    {LISTINGS.map((l) => (
                      <option key={l.slug} value={l.slug}>
                        {l.title}, {l.neighborhood}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  className="lv-btn lv-btn--brass"
                  onClick={() => enter(tryListing)}
                >
                  Open the guest book
                </button>
              </div>
            )}
          </div>
        </section>

        {/* PRIVATE SHOWING */}
        <section id="showing" className="lv-section lv-showing-sec" aria-labelledby="showing-h">
          <div className="lv-showing-sec__text">
            <p className="lv-smallcaps lv-brass">
              {featured ? "Private showings" : "By appointment"}
            </p>
            <h2 id="showing-h" className="lv-h2">
              {featured
                ? "See it again, without the crowd."
                : "Sit down with us, or walk a block together."}
            </h2>
            <p className="lv-section__intro">
              {featured
                ? "Choose a day and a time in the next week. One of us meets you at the door and stays as long as you'd like to look."
                : "Choose a day and a time in the next week, and tell us what you have in mind. We'll write back to confirm."}
            </p>
          </div>
          <div className="lv-paper">
            <ShowingPicker origin="website" idPrefix="home-sp" />
          </div>
        </section>

        {/* FOR AGENTS: the printable QR card */}
        {featured && (
          <section id="agents" className="lv-section lv-agents" aria-labelledby="agents-h">
            <div className="lv-section__head">
              <p className="lv-smallcaps lv-brass">For our agents</p>
              <h2 id="agents-h" className="lv-h2">
                The card for the door.
              </h2>
              <p className="lv-section__intro">
                Print a card for the listing and stand it by the entry. Every sign-in lands on the
                office dashboard with the guest's answers, grouped by listing.
              </p>
            </div>
            <QrCard />
          </section>
        )}

        {/* HOW WE WORK + quote slot */}
        <section className="lv-section lv-how" aria-labelledby="how-h">
          <div className="lv-how__text">
            <p className="lv-smallcaps lv-brass">How we work</p>
            <h2 id="how-h" className="lv-h2">
              A short list, on purpose.
            </h2>
            {/* EDIT: your own story */}
            <p>
              We only take on a few homes at a time. That way the person who shows you the home is
              the person who knows the building and the block.
            </p>
            <p>
              If you're selling, we measure and draw every floor ourselves and photograph in
              daylight. If you're buying, we answer the questions a listing never covers, like how
              the radiators sound in January.
            </p>
          </div>
          <div className="lv-how__aside">
            <div className="lv-paper">
              <p className="lv-smallcaps lv-brass">Before any visit</p>
              <p>
                Stand in the front room and stop talking for a minute. You'll hear the street, the
                neighbors and the pipes, and you'll know more than the photographs can tell you.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="lv-contact" aria-labelledby="contact-h">
          <div>
            <p className="lv-smallcaps lv-brass-light">Get in touch</p>
            <h2 id="contact-h" className="lv-h2">
              Talk to us about buying or selling.
            </h2>
          </div>
          <dl className="lv-contact__list">
            {/* EDIT: contact details live in src/brand.ts */}
            {BRAND.phone && (
              <div>
                <dt className="lv-smallcaps">Phone</dt>
                <dd>
                  <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a>
                </dd>
              </div>
            )}
            {BRAND.email && (
              <div>
                <dt className="lv-smallcaps">Email</dt>
                <dd>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </dd>
              </div>
            )}
            {BRAND.address && (
              <div>
                <dt className="lv-smallcaps">Office</dt>
                <dd>{BRAND.address}</dd>
              </div>
            )}
            {BRAND.hours && (
              <div>
                <dt className="lv-smallcaps">Hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            )}
            {!BRAND.phone && !BRAND.email && (
              <div>
                <dt className="lv-smallcaps">Start here</dt>
                <dd>
                  <a href="#showing">Pick a time and we'll write back</a>
                </dd>
              </div>
            )}
          </dl>
        </section>
      </main>

      <footer className="lv-footer">
        {/* EDIT: the license line comes from src/brand.ts */}
        <span>
          © {BRAND.name}
          {BRAND.license && ` · ${BRAND.license}`} · We support equal housing opportunity.
        </span>
        <a className="lv-footer__staff" href="/dashboard">
          Staff
        </a>
      </footer>
    </div>
  );
}
