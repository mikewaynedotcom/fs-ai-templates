import { useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import Facade from "./Facade";
import ProposalForm from "./ProposalForm";
import RepairForm from "./RepairForm";
import { Cornice, Railing, StoopNumber } from "./Ornaments";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#services", label: "What we handle" },
  { href: "#how", label: "How it starts" },
  { href: "#questions", label: "Questions" },
  { href: "#tenants", label: "Tenants" },
];

// EDIT: the services list (the "building directory" in floor 01).
const SERVICES = [
  {
    name: "Rent and owner statements",
    text: "We collect rent, follow up the same week when it's late, and send you one statement a month you can read over coffee.",
  },
  {
    name: "Repairs and the trades who do them",
    text: "Tenants call us, not you. We send plumbers and electricians we've worked with before and approve bills against the limit you set.",
  },
  {
    name: "Leasing and renewals",
    text: "Listings, showings, tenant screening and lease paperwork. Renewals go out early so a good tenant doesn't drift away.",
  },
  {
    name: "City notices and inspections",
    text: "We keep an eye on violations and inspection dates for your address and deal with them before fines start adding up.",
  },
  {
    name: "Heating season",
    text: "The boiler gets serviced before the first cold night, and heat complaints get answered at night too.",
  },
];

// EDIT: the four steps (drawn as stoop treads in floor 02).
const STEPS = [
  { title: "You send the request", text: "The form below takes about three minutes. No documents needed yet." },
  { title: "We walk the building", text: "Usually within a week, with you or with your super. We look at the cellar too." },
  { title: "You get a written proposal", text: "Our fee and exactly what's included, in plain language you can show your accountant." },
  { title: "We take the keys", text: "We introduce ourselves to your tenants and set up rent collection from the next month." },
];

// EDIT: owner questions. Replace answers with your real terms.
const QUESTIONS = [
  {
    q: "How do you charge?",
    a: "A monthly fee based on the rent we collect, plus a leasing fee when we place a new tenant. Both numbers are in your written proposal before you decide anything.",
  },
  {
    q: "What size buildings do you take on?",
    a: "Anything from a single rented floor in a brownstone up to walk-ups of about twenty apartments. If yours is bigger, send the request anyway and we'll tell you honestly if we're a fit.",
  },
  {
    q: "Who do my tenants call at night?",
    a: "Our after-hours line. Tenants also have their own repair form on this page, which goes straight to our maintenance desk.",
  },
  {
    q: "I'm leaving another manager. How does the handover work?",
    a: "We ask for the leases, the security deposit records and the vendor list, then write to your tenants so nobody pays the wrong company.",
  },
  {
    q: "Can I still approve big repairs myself?",
    a: "Yes. You set a dollar limit. Anything above it waits for your OK, unless it's an emergency like a burst pipe.",
  },
];

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const year = new Date().getFullYear();

  return (
    <div className="site-halsey">
      <a className="hr-skip" href="#main">
        Skip to content
      </a>

      <header className="hr-header">
        <Cornice />
        <div className="hr-header__bar hr-wrap">
          <a href="#top" className="hr-mark" aria-label={`${BRAND.name}, back to top`}>
            {/* EDIT: wordmark */}
            <span className="hr-mark__name">{BRAND.shortName}</span>
            <span className="hr-mark__sub">Property Co.</span>
          </a>
          <button
            type="button"
            className="hr-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="hr-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <svg viewBox="0 0 24 24" className="hr-icon" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
          <nav id="hr-nav" className={`hr-nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
                {n.label}
              </a>
            ))}
            <a className="hr-nav__cta" href="#proposal" onClick={() => setMenuOpen(false)}>
              Request a proposal
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero: the facade ---------- */}
        <section className="hr-hero hr-wrap" id="top" aria-labelledby="hero-title">
          <div className="hr-hero__copy">
            <p className="hr-eyebrow">Property management in Brooklyn</p>
            {/* EDIT: headline */}
            <h1 id="hero-title" className="hr-hero__title">
              Your Brooklyn building, looked after by people who know the block.
            </h1>
            <p className="hr-hero__lede">
              {BRAND.shortName} manages brownstones and small walk-ups across Brooklyn. Tell us about yours. We'll walk it
              with you, then send a written proposal that spells out the fee and what's covered.
            </p>
            <div className="hr-hero__actions">
              <a className="hr-btn" href="#proposal">
                Request a management proposal
                <svg className="hr-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="hr-link" href="#tenants">
                Rent from us? Report a repair
              </a>
            </div>
            <dl className="hr-hero__facts">
              <div>
                <dt>Call the office</dt>
                <dd>
                  <a href={`tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`}>{BRAND.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Office hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            </dl>
          </div>
          <div className="hr-hero__facade">
            <Facade />
            <p className="hr-hand hr-hand--facade" aria-hidden="true">
              yes, we check the boiler
              <br />down in the cellar too
            </p>
          </div>
        </section>

        {/* ---------- Photo band ---------- */}
        <figure className="hr-band">
          <div className="hr-band__frame">
            {/* EDIT: photo slot "brownstone-row.webp" */}
            <Photo
              name="brownstone-row.webp"
              alt="A row of brownstones with high stoops and iron railings on a tree-lined Brooklyn street in morning light"
              className="hr-band__img"
              width={1536}
              height={1024}
              fetchPriority="high"
            />
          </div>
          <figcaption className="hr-wrap hr-band__caption">
            <span className="hr-band__rule" aria-hidden="true" />
            Most of what we manage sits on blocks like this one. We manage the walk-ups and frame houses around the corner too.
          </figcaption>
        </figure>

        {/* ---------- Floor 01: services ---------- */}
        <section className="hr-floor hr-wrap" id="services" aria-labelledby="services-title">
          <StoopNumber n="01" label="What we handle" />
          <div className="hr-floor__body hr-services">
            <div className="hr-services__intro">
              <h2 id="services-title" className="hr-h2">
                The 6 a.m. leak is our problem now.
              </h2>
              <p className="hr-p">
                Owning a Brooklyn building used to mean being on call. We take that part. You still make the decisions
                that matter, and we keep you posted in writing.
              </p>
              <figure className="hr-keys">
                {/* EDIT: photo slot "keys-at-door.webp" */}
                <Photo
                  name="keys-at-door.webp"
                  alt="A property manager's hands holding a ring of keys at a brownstone's wooden front door"
                  width={1024}
                  height={1536}
                  loading="lazy"
                />
                <figcaption className="hr-hand hr-hand--keys">
                  <svg viewBox="0 0 60 40" className="hr-hand__arrow" aria-hidden="true">
                    <path d="M4 34 C18 30 34 22 48 6 M48 6 l-9 2 M48 6 l-1 9" />
                  </svg>
                  every key tagged
                  <br />
                  and signed out
                </figcaption>
              </figure>
            </div>
            <ul className="hr-directory" aria-label="Services">
              {SERVICES.map((s, i) => (
                <li key={s.name} className="hr-directory__row">
                  <span className="hr-directory__n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="hr-directory__name">{s.name}</h3>
                  <p className="hr-directory__text">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Railing />

        {/* ---------- Floor 02: how it starts (stoop steps) ---------- */}
        <section className="hr-floor hr-wrap" id="how" aria-labelledby="how-title">
          <StoopNumber n="02" label="How it starts" />
          <div className="hr-floor__body">
            <h2 id="how-title" className="hr-h2 hr-h2--narrow">
              Four steps up the stoop, and none of them cost you anything.
            </h2>
            <ol className="hr-treads">
              {STEPS.map((s, i) => (
                <li key={s.title} className="hr-tread" style={{ ["--i" as string]: i }}>
                  <span className="hr-tread__n">Step {i + 1}</span>
                  <h3 className="hr-tread__title">{s.title}</h3>
                  <p className="hr-tread__text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Railing />

        {/* ---------- Floor 03: the proposal request ---------- */}
        <section className="hr-floor hr-floor--limestone" id="proposal" aria-labelledby="proposal-title">
          <div className="hr-wrap hr-floor__inner">
            <StoopNumber n="03" label="For owners" />
            <div className="hr-floor__body hr-request">
              <div className="hr-request__aside">
                <h2 id="proposal-title" className="hr-h2">
                  Request a management proposal.
                </h2>
                <p className="hr-p">
                  A few questions about the building and what's been taking your time. A person on our team reads every
                  request and gets back to you within one business day.
                </p>
                <figure className="hr-request__photo">
                  {/* EDIT: photo slot "empty-apartment.webp" */}
                  <Photo
                    name="empty-apartment.webp"
                    alt="A freshly painted empty apartment with a marble fireplace, tall windows and sunlight on wood floors"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <figcaption>Turnover done right: painted, cleaned and photographed before the listing goes up.</figcaption>
                </figure>
              </div>
              <ProposalForm />
            </div>
          </div>
        </section>

        {/* ---------- Floor 04: questions ---------- */}
        <section className="hr-floor hr-wrap" id="questions" aria-labelledby="questions-title">
          <StoopNumber n="04" label="Questions owners ask" />
          <div className="hr-floor__body hr-questions">
            <h2 id="questions-title" className="hr-h2 hr-h2--narrow">
              Straight answers before you sign anything.
            </h2>
            <div className="hr-faq">
              {QUESTIONS.map((item) => (
                <details key={item.q} className="hr-faq__item">
                  <summary>
                    <span>{item.q}</span>
                    <svg className="hr-icon hr-faq__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
            {/* EDIT: replace with a real quote from an owner you manage for (with their permission). */}
            <aside className="hr-placeholder" aria-label="Placeholder for a client quote">
              <p className="hr-placeholder__title">Add a real owner quote here</p>
              <p className="hr-placeholder__text">
                One or two sentences from an owner you manage for, with their first name and neighborhood. Leave this
                block out until you have one.
              </p>
            </aside>
          </div>
        </section>

        {/* ---------- Garden level: tenants (separate desk) ---------- */}
        <section className="hr-garden" id="tenants" aria-labelledby="tenants-title">
          <Railing className="hr-railing--light" />
          <div className="hr-wrap hr-garden__inner">
            <div className="hr-garden__intro">
              <p className="hr-garden__level">Garden level · For current tenants</p>
              <h2 id="tenants-title" className="hr-h2">
                Report a repair.
              </h2>
              <p className="hr-p">
                If you rent in a building we manage, this form goes to our maintenance desk. It doesn't go to our sales
                team, and it doesn't need an owner's login.
              </p>
              <div className="hr-garden__warn">
                <p>
                  <strong>Smell gas, see smoke or water near wiring?</strong> Leave and call 911 first.
                </p>
                <p>
                  For no heat or a flood after hours, send this form and call{" "}
                  <a href={`tel:${BRAND.emergencyPhone.replace(/[^0-9+]/g, "")}`}>{BRAND.emergencyPhone}</a>.
                </p>
              </div>
            </div>
            <RepairForm />
          </div>
        </section>
      </main>

      <footer className="hr-footer">
        <div className="hr-wrap hr-footer__inner">
          <div className="hr-footer__mark">
            <span className="hr-mark__name">{BRAND.shortName}</span>
            <span className="hr-mark__sub">Property Co.</span>
          </div>
          {/* EDIT: contact details live in src/brand.ts */}
          <address className="hr-footer__contact">
            <span>{BRAND.address}</span>
            <a href={`tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`}>{BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <span>{BRAND.hours}</span>
          </address>
          <div className="hr-footer__meta">
            <span>
              © {year} {BRAND.name}
            </span>
            <a className="hr-footer__staff" href="/dashboard">
              Staff
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
