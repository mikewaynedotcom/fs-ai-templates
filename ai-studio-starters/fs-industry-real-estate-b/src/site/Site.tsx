import { useCallback, useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import GuestBook from "./GuestBook";
import QrCard from "./QrCard";
import ShowingPicker from "./ShowingPicker";
import { ListingLine, Sign, StripMap, SystemMap } from "./TransitMap";
import { FIRST, HOODS, LISTINGS, MAP, findListing, type Listing } from "./listings";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#listings", label: LISTINGS.length > 0 ? "Listings" : "Neighborhoods" },
  { href: "#open-houses", label: "Open houses" },
  { href: "#showing", label: LISTINGS.length > 0 ? "Book a showing" : "Book a time" },
  ...(LISTINGS.length > 0 ? [{ href: "#agents", label: "For agents" }] : []),
  { href: "#contact", label: "Contact" },
];

const lineName = (l: { line: Listing["line"] }) => MAP.find((r) => r.color === l.line)?.name ?? "";

function Specs({ l }: { l: Listing }) {
  return (
    <dl className="sk-specs">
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

function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className={`sk-wordmark ${small ? "sk-wordmark--sm" : ""}`}>
      {/* EDIT: wordmark */}
      <span className="sk-wordmark__name">
        Stoop <span className="sk-wordmark__amp">&amp;</span> Key
      </span>
      <span className="sk-wordmark__sub">Realty · Brooklyn</span>
    </span>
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
  const plate = featured?.photo ?? HOODS[0]?.photo;

  if (openHouse) {
    return (
      <div className="sk-site">
        <GuestBook listing={openHouse} onExit={leave} />
      </div>
    );
  }

  return (
    <div className="sk-site">
      <a className="sk-skip" href="#main">
        Skip to content
      </a>

      <header className="sk-header">
        <a className="sk-header__home" href="#top" aria-label={`${BRAND.name}, back to top`}>
          <Wordmark />
        </a>
        <button
          type="button"
          className="sk-menu"
          aria-expanded={menu}
          aria-controls="sk-nav"
          onClick={() => setMenu((m) => !m)}
        >
          <span>{menu ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
        <nav id="sk-nav" className={`sk-nav ${menu ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
              {n.label}
            </a>
          ))}
          {BRAND.phone && (
            <a className="sk-nav__phone" href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>
              {BRAND.phone}
            </a>
          )}
        </nav>
      </header>

      <main id="main">
        {/* HERO: headline, the stoop, and the neighborhood map */}
        <section id="top" className="sk-hero" aria-labelledby="hero-h">
          <div className="sk-hero__text">
            <p className="sk-kicker sk-kicker--brick">
              {featured ? "Homes for sale in Brooklyn" : "Buying and selling in Brooklyn"}
            </p>
            {/* EDIT: headline and intro */}
            <h1 id="hero-h" className="sk-hero__h">
              Find your stop in Brooklyn.
            </h1>
            <p className="sk-hero__lede">
              Stoop &amp; Key is a small brokerage working a handful of neighborhoods we know block
              by block. Tell us how you want to live and we'll tell you where to get off.
            </p>
            <div className="sk-hero__actions">
              <a className="sk-btn sk-btn--solid" href="#listings">
                {featured ? "See the listings" : "See the neighborhoods"}
              </a>
              {featured ? (
                <button type="button" className="sk-textlink" onClick={() => enter(featured.slug)}>
                  At an open house right now? Sign in
                </button>
              ) : (
                <a className="sk-textlink" href="#showing">
                  Book a time with us
                </a>
              )}
            </div>
          </div>

          <figure className="sk-hero__photo">
            {plate && <Photo name={plate.name} alt={plate.alt} fetchPriority="high" />}
            <figcaption>
              <Sign tone="navy" size="sm" dot={featured?.line ?? "brick"}>
                {featured
                  ? `${featured.neighborhood} · ${featured.openHouse}`
                  : "Brownstone Brooklyn"}
              </Sign>
            </figcaption>
          </figure>

          <div className="sk-hero__map">
            <div className="sk-hero__maphead">
              <Sign as="h2" tone="paper" size="sm">
                {featured ? "Where our homes are" : "Where we work"}
              </Sign>
              <p>
                {featured
                  ? "Ringed stops are homes for sale. Tap one to jump to it."
                  : "Tap a ringed stop to read about the neighborhood."}
              </p>
            </div>
            <div className="sk-maproll">
              <SystemMap />
            </div>
            <p className="sk-caption">
              A diagram of the neighborhoods we cover, drawn by our office. It is not a transit map.
            </p>
          </div>
        </section>

        {/* LISTINGS: one stop per home along a vertical line */}
        <section id="listings" className="sk-section sk-listings" aria-labelledby="listings-h">
          <div className="sk-section__head">
            <Sign as="h2" id="listings-h" tone="navy" size="lg">
              {featured ? "Current listings" : "Three stops to start with"}
            </Sign>
            <p className="sk-section__intro">
              {featured
                ? "Each home sits on its own line, with the neighborhoods around it, so you can see where it lives before you visit."
                : "A few blocks can change everything about a home. Here is what we'd tell a friend about each of these."}
            </p>
          </div>

          <ol className="sk-stops">
            {LISTINGS.map((l) => (
              <li key={l.slug} id={`listing-${l.slug}`} className={`sk-stop sk-stop--${l.line}`}>
                <div className="sk-stop__rail" aria-hidden="true">
                  <span className="sk-stop__ring" />
                </div>
                <div className="sk-stop__body">
                  <div className="sk-stop__signs">
                    <Sign tone="navy" size="md" dot={l.line}>
                      {l.neighborhood}
                    </Sign>
                    <span className="sk-stop__line">{lineName(l)}</span>
                  </div>
                  <h3 className="sk-stop__h">{l.title}</h3>
                  <p className="sk-stop__type">{l.type}</p>
                  <Specs l={l} />
                  <p className="sk-stop__note">{l.note}</p>
                  <ListingLine line={l.line} neighborhood={l.neighborhood} />
                  <p className="sk-stop__oh">
                    <span className="sk-kicker">Open house</span> {l.openHouse}, with {l.agent}
                  </p>
                  <div className="sk-stop__actions">
                    <a className="sk-btn sk-btn--line" href="#showing">
                      Book a showing
                    </a>
                    <button type="button" className="sk-textlink" onClick={() => enter(l.slug)}>
                      Open-house sign-in
                    </button>
                  </div>
                </div>
                <div className="sk-stop__visual">
                  {l.photo && (
                    <figure className="sk-stop__photo">
                      <Photo name={l.photo.name} alt={l.photo.alt} loading="lazy" />
                    </figure>
                  )}
                </div>
              </li>
            ))}
            {!featured &&
              HOODS.map((h) => (
                <li key={h.slug} id={`hood-${h.slug}`} className={`sk-stop sk-stop--${h.line}`}>
                  <div className="sk-stop__rail" aria-hidden="true">
                    <span className="sk-stop__ring" />
                  </div>
                  <div className="sk-stop__body">
                    <div className="sk-stop__signs">
                      <Sign tone="navy" size="md" dot={h.line}>
                        {h.neighborhood}
                      </Sign>
                      <span className="sk-stop__line">{lineName(h)}</span>
                    </div>
                    <h3 className="sk-stop__h">{h.title}</h3>
                    <p className="sk-stop__note">{h.note}</p>
                    <ListingLine line={h.line} neighborhood={h.neighborhood} here="You are here" />
                    <p className="sk-stop__oh">
                      <span className="sk-kicker">Worth asking</span> {h.ask}
                    </p>
                    <div className="sk-stop__actions">
                      <a className="sk-btn sk-btn--line" href="#showing">
                        Talk it over with us
                      </a>
                    </div>
                  </div>
                  {h.photo && (
                    <div className="sk-stop__visual">
                      <figure className="sk-stop__photo">
                        <Photo name={h.photo.name} alt={h.photo.alt} loading="lazy" />
                      </figure>
                    </div>
                  )}
                </li>
              ))}
          </ol>
        </section>

        {/* OPEN HOUSES: the flow as a strip map */}
        <section id="open-houses" className="sk-band" aria-labelledby="oh-h">
          <div className="sk-band__text">
            <Sign tone="paper" size="sm" dot="mustard">
              Open houses
            </Sign>
            <h2 id="oh-h" className="sk-h2 sk-h2--light">
              Scan the card by the door.
            </h2>
            <p className="sk-band__lede">
              We put a small sign with a code on it at our open houses. Your phone does the rest,
              and there's no app to download.
            </p>

            <StripMap
              color="mustard"
              here={0}
              label="What happens after you scan the card"
              stops={[
                { name: "Scan the card", sub: "Your camera opens the sign-in page for that home." },
                { name: "Sign in", sub: "Your name, email and a little about your search." },
                {
                  name: "Get the listing",
                  sub: "The host emails it that day, floor plan included.",
                },
                { name: "Book a showing", sub: "Pick a private time right from your phone." },
              ]}
            />

            {featured && (
              <div className="sk-try">
                <div className="sk-field sk-field--dark">
                  <label htmlFor="try-listing">Try the sign-in page for</label>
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
                  className="sk-btn sk-btn--mustard"
                  onClick={() => enter(tryListing)}
                >
                  Open the sign-in page
                </button>
              </div>
            )}
          </div>
          <figure className="sk-band__photo">
            <Photo
              name="open-house-window.webp"
              alt="A woman in a mustard sweater stands by a tall window in an empty apartment, looking out at brick rowhouses"
              loading="lazy"
            />
          </figure>
        </section>

        {/* PRIVATE SHOWING */}
        <section id="showing" className="sk-section sk-showing-sec" aria-labelledby="showing-h">
          <div className="sk-showing-sec__text">
            <Sign tone="brick" size="sm" dot="navy">
              {featured ? "Private showings" : "By appointment"}
            </Sign>
            <h2 id="showing-h" className="sk-h2">
              {featured ? "See it again on your own time." : "Meet us on the stoop."}
            </h2>
            <p className="sk-section__intro">
              {featured
                ? "Choose a day and a time in the next week. One of us meets you on the stoop and stays as long as you'd like to look."
                : "Choose a day and a time in the next week, and tell us what you have in mind. We'll write back to confirm."}
            </p>
          </div>
          <div className="sk-panel">
            <ShowingPicker origin="website" idPrefix="home-sp" />
          </div>
        </section>

        {/* FOR AGENTS: the printable QR card */}
        {featured && (
          <section id="agents" className="sk-section sk-agents" aria-labelledby="agents-h">
            <div className="sk-section__head sk-section__head--split">
              <Sign as="h2" id="agents-h" tone="navy" size="lg">
                The card for the door
              </Sign>
              <p className="sk-section__intro">
                For our agents. Print a card for the listing and stand it in the entry. Every
                sign-in lands on the office route board with the guest's answers, grouped by home.
              </p>
            </div>
            <QrCard />
          </section>
        )}

        {/* HOW WE WORK + quote slot */}
        <section className="sk-section sk-how" aria-labelledby="how-h">
          <div className="sk-how__text">
            <p className="sk-kicker sk-kicker--brick">How we work</p>
            <h2 id="how-h" className="sk-h2">
              A short list, and the same agent from first visit to keys.
            </h2>
            {/* EDIT: your own story */}
            <p>
              We only take on a few homes at a time. The person who opens the door at the open house
              is the person who knows the building and the block.
            </p>
            <p>
              If you're buying, we answer the questions a listing leaves out, like where the morning
              light lands and which way the stoop faces. If you're selling, we'll walk the
              neighborhood with you before we price anything.
            </p>
          </div>
          <div className="sk-panel">
            <p className="sk-kicker">A good first test</p>
            <p>
              Walk from the train to the front door at the hour you'd be coming home. If you like
              the walk, keep going.
            </p>
          </div>
        </section>

        {/* CONTACT: the end of the line */}
        <section id="contact" className="sk-contact" aria-labelledby="contact-h">
          <div className="sk-contact__plate">
            <p className="sk-contact__eol">End of the line</p>
            <h2 id="contact-h" className="sk-contact__h">
              Talk to us about buying or selling.
            </h2>
          </div>
          <dl className="sk-contact__list">
            {/* EDIT: contact details live in src/brand.ts */}
            {BRAND.phone && (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a>
                </dd>
              </div>
            )}
            {BRAND.email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </dd>
              </div>
            )}
            {BRAND.address && (
              <div>
                <dt>Office</dt>
                <dd>{BRAND.address}</dd>
              </div>
            )}
            {BRAND.hours && (
              <div>
                <dt>Hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            )}
            {!BRAND.phone && !BRAND.email && (
              <div>
                <dt>Start here</dt>
                <dd>
                  <a href="#showing">Pick a time and we'll write back</a>
                </dd>
              </div>
            )}
          </dl>
        </section>
      </main>

      <footer className="sk-footer">
        <Wordmark small />
        {/* EDIT: the license line comes from src/brand.ts */}
        <span>{BRAND.license && `${BRAND.license} · `}We support equal housing opportunity.</span>
        <a className="sk-footer__staff" href="/dashboard">
          Staff
        </a>
      </footer>
    </div>
  );
}
