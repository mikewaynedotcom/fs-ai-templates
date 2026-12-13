import { useCallback, useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import GuestBook from "./GuestBook";
import QrCard from "./QrCard";
import ShowingPicker from "./ShowingPicker";
import { ListingLine, Sign, StripMap, SystemMap } from "./TransitMap";
import { FIRST, LISTINGS, MAP, findListing, type Listing } from "./listings";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#listings", label: "Listings" },
  { href: "#open-houses", label: "Open houses" },
  { href: "#showing", label: "Book a showing" },
  { href: "#agents", label: "For agents" },
  { href: "#contact", label: "Contact" },
];

const lineName = (l: Listing) => MAP.find((r) => r.color === l.line)?.name ?? "";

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
  const [tryListing, setTryListing] = useState(FIRST.slug);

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
          <a className="sk-nav__phone" href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>
            {BRAND.phone}
          </a>
        </nav>
      </header>

      <main id="main">
        {/* HERO: headline, the stoop, and the neighborhood map */}
        <section id="top" className="sk-hero" aria-labelledby="hero-h">
          <div className="sk-hero__text">
            <p className="sk-kicker sk-kicker--brick">Homes for sale in Brooklyn</p>
            {/* EDIT: headline and intro */}
            <h1 id="hero-h" className="sk-hero__h">
              Find your stop in Brooklyn.
            </h1>
            <p className="sk-hero__lede">
              Stoop &amp; Key is a small brokerage working a handful of neighborhoods we know block
              by block. At our open houses you scan a card, the listing lands in your inbox, and you
              can book a second look from your phone.
            </p>
            <div className="sk-hero__actions">
              <a className="sk-btn sk-btn--solid" href="#listings">
                See the listings
              </a>
              <button type="button" className="sk-textlink" onClick={() => enter(featured.slug)}>
                At an open house right now? Sign in
              </button>
            </div>
          </div>

          <figure className="sk-hero__photo">
            {featured.photo && (
              <Photo name={featured.photo.name} alt={featured.photo.alt} fetchPriority="high" />
            )}
            <figcaption>
              <Sign tone="navy" size="sm" dot={featured.line}>
                {featured.neighborhood} · {featured.openHouse}
              </Sign>
            </figcaption>
          </figure>

          <div className="sk-hero__map">
            <div className="sk-hero__maphead">
              <Sign as="h2" tone="paper" size="sm">
                Where our homes are
              </Sign>
              <p>Ringed stops are homes for sale. Tap one to jump to it.</p>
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
              Current listings
            </Sign>
            <p className="sk-section__intro">
              Each home sits on its own line, with the neighborhoods around it, so you can see where
              it lives before you visit.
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
                  {l.photo ? (
                    <figure className="sk-stop__photo">
                      <Photo name={l.photo.name} alt={l.photo.alt} loading="lazy" />
                    </figure>
                  ) : (
                    <div className="sk-slot" role="note">
                      {/* EDIT: add listing photography */}
                      Listing photographs go here
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="sk-placeholder-note">
            Sample listings. Replace every figure, address and name in src/site/listings.ts.
          </p>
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
              Every open house we hold has a small sign with a code on it. Your phone does the rest,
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
              Private showings
            </Sign>
            <h2 id="showing-h" className="sk-h2">
              See it again on your own time.
            </h2>
            <p className="sk-section__intro">
              Choose a day and a time in the next week. One of us meets you on the stoop and stays
              as long as you'd like to look.
            </p>
          </div>
          <div className="sk-panel">
            <ShowingPicker origin="website" idPrefix="home-sp" />
          </div>
        </section>

        {/* FOR AGENTS: the printable QR card */}
        <section id="agents" className="sk-section sk-agents" aria-labelledby="agents-h">
          <div className="sk-section__head sk-section__head--split">
            <Sign as="h2" id="agents-h" tone="navy" size="lg">
              The card for the door
            </Sign>
            <p className="sk-section__intro">
              For our agents. Print a card for the listing and stand it in the entry. Every sign-in
              lands on the office route board with the guest's answers, grouped by home.
            </p>
          </div>
          <QrCard />
        </section>

        {/* HOW WE WORK + quote slot */}
        <section className="sk-section sk-how" aria-labelledby="how-h">
          <div className="sk-how__text">
            <p className="sk-kicker sk-kicker--brick">How we work</p>
            <h2 id="how-h" className="sk-h2">
              A short list, and the same agent from first visit to keys.
            </h2>
            {/* EDIT: your own story */}
            <p>
              We keep only a few homes on the market at a time. The person who opens the door at the
              open house is the person who knows the building and the block.
            </p>
            <p>
              If you're buying, we answer the questions a listing leaves out, like where the morning
              light lands and which way the stoop faces. If you're selling, we'll walk the
              neighborhood with you before we price anything.
            </p>
          </div>
          <div className="sk-quote-slot" role="note">
            {/* EDIT: replace with a real client quote, used with permission */}
            <p className="sk-kicker">Placeholder</p>
            <p>Add a real client quote here, with the client's first name and neighborhood.</p>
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
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>{BRAND.address}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{BRAND.hours}</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="sk-footer">
        <Wordmark small />
        {/* EDIT: your brokerage license and fair housing notice */}
        <span className="sk-ph">Add your brokerage license and fair housing notice here</span>
        <a className="sk-footer__staff" href="/dashboard">
          Staff
        </a>
      </footer>
    </div>
  );
}
