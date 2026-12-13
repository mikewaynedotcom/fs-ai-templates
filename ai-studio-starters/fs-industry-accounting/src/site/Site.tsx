// Fairweather Books & Tax: the public site. One long ledger page.
// /?season=book opens the "Book your next tax season" view for past tax clients.
import { useEffect, useState } from "react";
import "./theme.css";
import "./site.css";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { ConsultationForm, SeasonForm } from "./Forms";
import { PencilArrow, PencilCheck, PencilCircle, PencilUnderline } from "./marks";

/* EDIT: typical federal filing dates. They move when they land on a weekend or holiday,
   which is why the strip says "Check this year's dates". Change the wording freely. */
const TAX_DATES = [
  { date: "Jan 15", what: "Fourth-quarter estimated tax", who: "Self-employed" },
  { date: "Jan 31", what: "W-2s and 1099s go out to workers", who: "Employers" },
  { date: "Mar 15", what: "Partnership and S-corp returns", who: "Businesses", mark: "check" },
  { date: "Apr 15", what: "Personal returns and first-quarter estimates", who: "Everyone", mark: "circle" },
  { date: "Jun 15", what: "Second-quarter estimated tax", who: "Self-employed" },
  { date: "Sep 15", what: "Third-quarter estimates, extended business returns", who: "Businesses" },
  { date: "Oct 15", what: "Extended personal returns", who: "Everyone" },
];

/* EDIT: services, written as ledger lines. */
const SERVICES = [
  {
    name: "Monthly bookkeeping",
    detail: "Bank and card accounts reconciled, every transaction sorted, a profit and loss you can read.",
    cadence: "Monthly",
    who: "Owners who want it off their plate",
  },
  {
    name: "Catch-up bookkeeping",
    detail: "We rebuild the months you missed from statements and receipts, then keep you current.",
    cadence: "Once, then monthly",
    who: "Anyone behind, even a year or more",
    mark: true,
  },
  {
    name: "Payroll",
    detail: "Pay runs, direct deposit, payroll tax filings and year-end W-2s.",
    cadence: "Every pay period",
    who: "Teams of one to fifty",
  },
  {
    name: "New York sales tax",
    detail: "We track what you collect and file the returns on time.",
    cadence: "Quarterly",
    who: "Shops, cafés, salons",
  },
  {
    name: "Business tax returns",
    detail: "Sole proprietor, partnership, S-corp and LLC returns, prepared from books we already know.",
    cadence: "Yearly",
    who: "Our bookkeeping clients",
  },
  {
    name: "Personal tax returns",
    detail: "Federal, New York State and City. Often the owner's return sits right next to the business one.",
    cadence: "Yearly",
    who: "Owners and their families",
  },
];

const STEPS = [
  { what: "You tell us where the books stand", detail: "The short form below. Shoebox answers are welcome.", time: "2 min" },
  { what: "We call you back", detail: "Someone from our office calls you directly.", time: "1 business day" },
  { what: "Consultation", detail: "We look at one or two statements together and ask plain questions.", time: "30 min" },
  { what: "A written plan and a flat monthly price", detail: "What we'd fix first, what it costs, and when you'd be caught up.", time: "Within a week" },
];

function Logo() {
  return (
    <a href="#top" className="fw-logo" aria-label={`${BRAND.name}, back to top`}>
      {/* EDIT: business name. The ampersand is set in italic on purpose. */}
      <span>Fairweather</span> <span className="fw-logo-small">Books <em>&amp;</em> Tax</span>
    </a>
  );
}

function Header({ onSeason }: { onSeason: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="fw-header">
      <div className="fw-wrap fw-header-inner">
        <Logo />
        <button
          type="button"
          className="fw-menu-btn"
          aria-expanded={open}
          aria-controls="fw-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
        <nav id="fw-nav" className={`fw-nav${open ? " is-open" : ""}`} aria-label="Main">
          <a href="#services" onClick={close}>
            Services
          </a>
          <a href="#how" onClick={close}>
            How it works
          </a>
          <a href="#dates" onClick={close}>
            Tax dates
          </a>
          <button
            type="button"
            className="fw-nav-link"
            onClick={() => {
              close();
              onSeason();
            }}
          >
            Past clients
          </button>
          <a href="#consultation" className="fw-btn fw-btn-small" onClick={close}>
            Book a consultation
          </a>
        </nav>
      </div>
    </header>
  );
}

function DateStrip() {
  return (
    <section className="fw-dates" id="dates" aria-labelledby="dates-title">
      <div className="fw-wrap">
        <div className="fw-dates-head">
          <h2 id="dates-title" className="fw-kicker">
            The tax year, at a glance
          </h2>
          <p className="fw-dates-flag">
            <PencilCircle>Check this year&rsquo;s dates</PencilCircle>
          </p>
        </div>
        <ol className="fw-dates-strip">
          {TAX_DATES.map((d) => (
            <li key={d.date} className={d.mark ? `has-${d.mark}` : undefined}>
              <span className="fw-dates-date">
                {d.mark === "circle" ? <PencilCircle>{d.date}</PencilCircle> : d.date}
                {d.mark === "check" ? <PencilCheck className="fw-dates-check" /> : null}
              </span>
              <span className="fw-dates-what">{d.what}</span>
              <span className="fw-dates-who">{d.who}</span>
            </li>
          ))}
        </ol>
        <p className="fw-dates-note">
          Typical federal dates. When one lands on a weekend or holiday it moves to the next business day, and New York
          State and City keep their own calendar. We confirm yours by email every January.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="fw-footer">
      <div className="fw-wrap fw-footer-grid">
        <div>
          <p className="fw-footer-name">{BRAND.name}</p>
          <p>Bookkeeping, tax and payroll for Brooklyn business owners.</p>
        </div>
        {/* EDIT: real contact details live in src/brand.ts */}
        <dl className="fw-footer-contact">
          <div>
            <dt>Call</dt>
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
      </div>
      <div className="fw-wrap fw-footer-base">
        <span>
          © {new Date().getFullYear()} {BRAND.name}
        </span>
        <a href="/dashboard" className="fw-staff">
          Staff
        </a>
      </div>
    </footer>
  );
}

function SeasonView({ onLeave }: { onLeave: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <section className="fw-season-page fw-paper" aria-labelledby="season-title">
        <div className="fw-wrap fw-season-grid">
          <div className="fw-season-copy">
            <p className="fw-kicker">For people who filed with us before</p>
            <h1 id="season-title" className="fw-display" tabIndex={-1}>
              Book your next <em>tax season</em>.
            </h1>
            <p className="fw-lede">
              Welcome back. Pick the month that suits you and we&rsquo;ll hold a spot. Early appointments go first, and
              the earlier we start, the calmer April is for both of us.
            </p>
            <figure className="fw-season-photo">
              <Photo
                name="office-corner.webp"
                alt="A quiet office corner with a wooden desk, a teal chair, trailing plants and shelves of paper files"
                width={1024}
                height={1024}
              />
              <figcaption className="fw-note fw-season-note">your folder is already here from last year.</figcaption>
            </figure>
            <button type="button" className="fw-btn-text" onClick={onLeave}>
              New here? See everything we do
            </button>
          </div>
          <div className="fw-season-form">
            <SeasonForm />
          </div>
        </div>
      </section>
      <DateStrip />
    </>
  );
}

export default function Site() {
  const [season, setSeason] = useState(false);

  useEffect(() => {
    const read = () => setSeason(new URLSearchParams(window.location.search).get("season") === "book");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const openSeason = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("season", "book");
    url.hash = "";
    window.history.pushState({}, "", url);
    setSeason(true);
  };
  const leaveSeason = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("season");
    window.history.pushState({}, "", url);
    setSeason(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="fw-theme fw-site" id="top">
      <a href={season ? "#season-title" : "#main"} className="fw-skip">
        Skip to content
      </a>
      <Header onSeason={openSeason} />
      <main id="main">
        {season ? (
          <SeasonView onLeave={leaveSeason} />
        ) : (
          <>
            {/* ---------- Hero ---------- */}
            <section className="fw-hero fw-paper" aria-labelledby="hero-title">
              <div className="fw-wrap fw-hero-grid">
                <div className="fw-hero-copy">
                  <p className="fw-kicker">Bookkeeping · Tax · Payroll · Brooklyn</p>
                  {/* EDIT: headline */}
                  <h1 id="hero-title" className="fw-display">
                    Your books, <PencilCircle className="is-hero">caught up</PencilCircle> and kept that way.
                  </h1>
                  <p className="fw-lede">
                    We&rsquo;re a small bookkeeping and tax practice for Brooklyn business owners. Tell us where your
                    books stand today, even if the honest answer is a shoebox, and we&rsquo;ll call you back with a
                    plan.
                  </p>
                  <div className="fw-hero-actions">
                    <a href="#consultation" className="fw-btn">
                      Request a bookkeeping consultation
                    </a>
                    <button type="button" className="fw-btn-text" onClick={openSeason}>
                      Filed with us before? Book next season
                    </button>
                  </div>
                </div>
                <figure className="fw-hero-photo">
                  <Photo
                    name="hero-kitchen-table.webp"
                    alt="A small-business owner in a teal cardigan sorts paper receipts at a sunlit kitchen table beside a laptop and a mug"
                    width={1024}
                    height={1536}
                    fetchPriority="high"
                  />
                  <figcaption className="fw-note fw-hero-note">
                    <PencilArrow />
                    <span>receipts in a shoebox? that&rsquo;s a fine place to start.</span>
                  </figcaption>
                </figure>
              </div>
            </section>

            <DateStrip />

            {/* ---------- Services as a ledger account ---------- */}
            <section className="fw-section fw-paper" id="services" aria-labelledby="services-title">
              <div className="fw-wrap">
                <header className="fw-account-head">
                  <p className="fw-kicker">Account</p>
                  <h2 id="services-title" className="fw-h2">
                    What we keep for you
                  </h2>
                  <p className="fw-account-intro">
                    Most clients start with catch-up work and stay for the monthly books. Tax returns come easier when
                    the same people kept the books all year.
                  </p>
                </header>
                <div className="fw-ledger" role="table" aria-label="Services">
                  <div className="fw-ledger-row fw-ledger-cols" role="row">
                    <span role="columnheader">Service</span>
                    <span role="columnheader">What it covers</span>
                    <span role="columnheader">Who it suits</span>
                    <span role="columnheader" className="is-num">
                      How often
                    </span>
                  </div>
                  {SERVICES.map((s) => (
                    <div key={s.name} className={`fw-ledger-row${s.mark ? " is-marked" : ""}`} role="row">
                      <span role="cell" className="fw-ledger-name">
                        {s.mark ? <PencilCheck className="fw-ledger-check" /> : null}
                        {s.name}
                        {s.mark ? <span className="fw-note fw-ledger-note">most people start here</span> : null}
                      </span>
                      <span role="cell" className="fw-ledger-detail">
                        {s.detail}
                      </span>
                      <span role="cell" className="fw-ledger-who">
                        {s.who}
                      </span>
                      <span role="cell" className="is-num fw-mono">
                        {s.cadence}
                      </span>
                    </div>
                  ))}
                </div>
                {/* EDIT: replace with your real pricing note, or remove. */}
                <p className="fw-ledger-foot">Flat monthly pricing, quoted after the consultation. No hourly surprises.</p>
              </div>
            </section>

            {/* ---------- How it works ---------- */}
            <section className="fw-section fw-how" id="how" aria-labelledby="how-title">
              <div className="fw-wrap fw-how-grid">
                <figure className="fw-how-photo">
                  <Photo
                    name="ledger-closeup.webp"
                    alt="An open ruled ledger notebook with soft pencil marks, a wooden pencil and an off-white calculator on teal cloth"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
                <div className="fw-how-body">
                  <header className="fw-account-head">
                    <p className="fw-kicker">Account</p>
                    <h2 id="how-title" className="fw-h2">
                      How a consultation goes
                    </h2>
                  </header>
                  <div className="fw-entries fw-ledger-row fw-ledger-cols" aria-hidden="true">
                    <span>Entry</span>
                    <span>What happens</span>
                    <span className="is-num">Time</span>
                  </div>
                  <ol className="fw-entries">
                    {STEPS.map((s, i) => (
                      <li key={s.what} className="fw-ledger-row">
                        <span className="fw-mono fw-entry-no">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <strong>{s.what}</strong>
                          <span className="fw-entry-detail">{s.detail}</span>
                        </span>
                        <span className="is-num fw-mono">{s.time}</span>
                      </li>
                    ))}
                  </ol>
                  {/* EDIT: change if your consultation is paid. */}
                  <p className="fw-how-total">
                    <span>Cost of the consultation</span>
                    <span className="fw-mono fw-total-figure">
                      Free
                      <PencilUnderline />
                    </span>
                  </p>
                </div>
              </div>
            </section>

            {/* ---------- Placeholders for real proof ---------- */}
            <section className="fw-section fw-proof fw-paper" aria-label="Client words and credentials">
              <div className="fw-wrap fw-proof-grid">
                {/* EDIT: replace with a real client quote, with their permission. Never invent one. */}
                <div className="fw-placeholder">
                  <p className="fw-placeholder-label">Add a real client quote here</p>
                  <p>A sentence or two from a client, in their own words, with their first name and business.</p>
                </div>
                {/* EDIT: list only credentials you actually hold. */}
                <div className="fw-placeholder">
                  <p className="fw-placeholder-label">Add your real credentials here</p>
                  <p>For example your enrolled agent or CPA status and your memberships. Only what you hold.</p>
                </div>
              </div>
            </section>

            {/* ---------- Consultation request ---------- */}
            <section className="fw-section fw-consult fw-paper" id="consultation" aria-labelledby="consult-title">
              <div className="fw-wrap fw-consult-grid">
                <div className="fw-consult-copy">
                  <p className="fw-kicker">New clients</p>
                  <h2 id="consult-title" className="fw-h2">
                    Request a bookkeeping consultation
                  </h2>
                  <p>
                    Five quick answers about your books, then where to reach you. Rough numbers are fine. We&rsquo;ve
                    seen every kind of mess and none of it surprises us.
                  </p>
                  <ul className="fw-checklist">
                    <li>
                      <PencilCheck /> We call you, so you don&rsquo;t wait on hold
                    </li>
                    <li>
                      <PencilCheck /> You get a flat price in writing
                    </li>
                  </ul>
                  <p className="fw-consult-alt">
                    Rather talk now? Call <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a>.
                  </p>
                </div>
                <ConsultationForm />
              </div>
            </section>

            {/* ---------- Past clients ---------- */}
            <section className="fw-returning" aria-labelledby="returning-title">
              <div className="fw-wrap fw-returning-grid">
                <h2 id="returning-title" className="fw-h2">
                  Filed with us last year?
                </h2>
                <p>
                  Hold your spot for next season before the calendar fills. It takes a minute, and we&rsquo;ll send your
                  document checklist once you&rsquo;re booked.
                </p>
                <button type="button" className="fw-btn fw-btn-light" onClick={openSeason}>
                  Book my next tax season
                </button>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
