import { useEffect, useState, type CSSProperties } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Arrow, FloorPlan, TagMark } from "./Drawings";
import ProposalForm from "./ProposalForm";
import RepairForm from "./RepairForm";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#services", label: "Owner services" },
  { href: "#how", label: "How it starts" },
  { href: "#questions", label: "Questions" },
  { href: "#tenants", label: "Tenant repairs" },
];

// EDIT: owner services. Each one hangs on its own brass key tag.
// `drop` is how far the tag hangs below the rail (px) and `tilt` its resting angle.
const SERVICES = [
  {
    name: "Rent collection",
    text: "Collected on the first, followed up the same week when it's late, reported in one monthly statement.",
    drop: 34,
    tilt: -2,
  },
  {
    name: "Repairs and the trades",
    text: "Tenants call us. We send trades we have worked with before and stay under the limit you set.",
    drop: 74,
    tilt: 1.5,
  },
  {
    name: "Leasing and renewals",
    text: "Showings, screening and lease paperwork. Renewals go out early so good tenants stay.",
    drop: 48,
    tilt: -1,
  },
  {
    name: "City notices",
    text: "We watch violations and inspection dates for your address and deal with them before fines add up.",
    drop: 62,
    tilt: 2,
  },
  {
    name: "Heating season",
    text: "The boiler is serviced before the first cold night. Heat calls are answered after hours too.",
    drop: 28,
    tilt: -1.5,
  },
];

// EDIT: the four steps, drawn along a dimension line.
const STEPS = [
  {
    title: "You send the request",
    text: "The form below takes about three minutes. No documents yet.",
  },
  {
    title: "We walk the building",
    text: "Usually within a week, with you or your super. The cellar too.",
  },
  {
    title: "You read a written proposal",
    text: "Our fee and exactly what it covers, in language your accountant will follow.",
  },
  {
    title: "We take the keys",
    text: "We introduce ourselves to your tenants and start rent collection the next month.",
  },
];

// EDIT: owner questions. Replace answers with your real terms.
const QUESTIONS = [
  {
    q: "How do you charge?",
    a: "A monthly fee based on the rent we collect, plus a leasing fee when we place a new tenant. Both numbers are in your written proposal before you decide anything.",
  },
  {
    q: "What size buildings do you take on?",
    a: "Anything from one rented floor in a townhouse up to walk-ups of about twenty apartments. If yours is bigger, send the request anyway and we'll tell you honestly if we're a fit.",
  },
  {
    q: "Who do my tenants call at night?",
    a: "Our after-hours line. Tenants also have their own repair form on this page, which goes to our maintenance desk and never to our sales team.",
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

const tel = (p: string) => `tel:${p.replace(/[^0-9+]/g, "")}`;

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
    <div className="site-keystone">
      <a className="kl-skip" href="#main">
        Skip to content
      </a>

      <header className="kl-header">
        <div className="kl-wrap kl-header__bar">
          <a href="#top" className="kl-mark" aria-label={`${BRAND.name}, back to top`}>
            {/* EDIT: wordmark */}
            <TagMark />
            <span className="kl-mark__name">{BRAND.shortName}</span>
            <span className="kl-mark__sub">Management</span>
          </a>
          <button
            type="button"
            className="kl-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="kl-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav id="kl-nav" className={`kl-nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
                {n.label}
              </a>
            ))}
            <a className="kl-nav__cta" href="#proposal" onClick={() => setMenuOpen(false)}>
              Request a proposal
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero with the floor plan ---------- */}
        <section className="kl-hero" id="top" aria-labelledby="hero-title">
          <div className="kl-wrap kl-hero__grid">
            <div className="kl-hero__copy">
              <p className="kl-eyebrow">Property management in Brooklyn</p>
              {/* EDIT: headline */}
              <h1 id="hero-title" className="kl-hero__title">
                For Brooklyn owners who like to know <em>exactly</em> what happened at their
                building.
              </h1>
              <p className="kl-hero__lede">
                {BRAND.shortName} looks after rental buildings, from a single floor-through to
                walk-ups of about twenty apartments. Tell us about yours. We'll walk it with you,
                then send a written proposal with our fee and what it covers.
              </p>
              <div className="kl-hero__actions">
                <a className="kl-btn" href="#proposal">
                  Request a management proposal
                  <Arrow />
                </a>
                <a className="kl-quietlink" href="#tenants">
                  Rent from us? Report a repair
                </a>
              </div>
            </div>
            <figure className="kl-hero__plan">
              <FloorPlan />
              <figcaption className="kl-titleblock">
                <span className="kl-titleblock__cell kl-titleblock__cell--wide">
                  <span className="kl-titleblock__k">Drawing</span>
                  <span className="kl-titleblock__v">A typical floor-through we look after</span>
                </span>
                <span className="kl-titleblock__cell">
                  <span className="kl-titleblock__k">Office</span>
                  <a className="kl-titleblock__v" href={tel(BRAND.phone)}>
                    {BRAND.phone}
                  </a>
                </span>
                <span className="kl-titleblock__cell">
                  <span className="kl-titleblock__k">Hours</span>
                  <span className="kl-titleblock__v">{BRAND.hours}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Owner services on key tags ---------- */}
        <section className="kl-services" id="services" aria-labelledby="services-title">
          <div className="kl-wrap kl-services__grid">
            <div className="kl-services__intro">
              <p className="kl-eyebrow">For owners</p>
              <h2 id="services-title" className="kl-h2">
                The keys we hold for you.
              </h2>
              <p className="kl-p">
                Owning a rental building can mean being on call every night. We take that part. You
                still make the decisions that matter, and every one of them is in writing.
              </p>
              <p className="kl-p kl-p--quiet">
                Each building we manage gets its own tagged key ring, signed out and back in at the
                office.
              </p>
            </div>
            <ul className="kl-board" aria-label="Owner services">
              {SERVICES.map((s) => (
                <li
                  key={s.name}
                  className="kl-board__peg"
                  style={{ "--drop": `${s.drop}px`, "--tilt": `${s.tilt}deg` } as CSSProperties}
                >
                  <div className="kl-tag">
                    <div className="kl-tag__face">
                      <span className="kl-tag__hole" aria-hidden="true" />
                      <h3 className="kl-tag__name">{s.name}</h3>
                      <p className="kl-tag__text">{s.text}</p>
                    </div>
                  </div>
                </li>
              ))}
              <li
                className="kl-board__peg kl-board__peg--blank"
                style={{ "--drop": "52px", "--tilt": "1deg" } as CSSProperties}
              >
                <a className="kl-tag kl-tag--blank" href="#proposal">
                  <span className="kl-tag__face">
                    <span className="kl-tag__hole" aria-hidden="true" />
                    <span className="kl-tag__name">Your building</span>
                    <span className="kl-tag__text">
                      This tag is still blank. Request a proposal to fill it in.
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------- How it starts ---------- */}
        <section className="kl-how" id="how" aria-labelledby="how-title">
          <div className="kl-wrap kl-how__grid">
            <figure className="kl-how__photo">
              {/* EDIT: photo slot "owner-meeting.webp" */}
              <Photo
                name="owner-meeting.webp"
                alt="A property manager and a building owner reviewing a floor plan together at a kitchen table"
                width={1536}
                height={1024}
                loading="lazy"
              />
              <figcaption>The walkthrough ends at a table, going over what we saw.</figcaption>
            </figure>
            <div className="kl-how__copy">
              <p className="kl-eyebrow">How it starts</p>
              <h2 id="how-title" className="kl-h2">
                Four steps, and none of them cost you anything.
              </h2>
              <ol className="kl-measure">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="kl-measure__step">
                    <span className="kl-measure__n">Step {i + 1}</span>
                    <h3 className="kl-measure__title">{s.title}</h3>
                    <p className="kl-measure__text">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- The proposal request ---------- */}
        <section className="kl-request" id="proposal" aria-labelledby="proposal-title">
          <div className="kl-wrap kl-request__grid">
            <div className="kl-request__aside">
              <p className="kl-eyebrow">Owner proposals</p>
              <h2 id="proposal-title" className="kl-h2">
                Request a management proposal.
              </h2>
              <p className="kl-p">
                A few questions about the building and what's been taking your time. A person on our
                team reads every request and replies within one business day.
              </p>
              <figure className="kl-request__photo">
                {/* EDIT: photo slot "green-stairwell.webp" */}
                <Photo
                  name="green-stairwell.webp"
                  alt="A clean walk-up stairwell with a wooden banister, green painted walls and morning light"
                  width={1024}
                  height={1536}
                  loading="lazy"
                />
              </figure>
            </div>
            <ProposalForm />
          </div>
        </section>

        {/* ---------- Questions ---------- */}
        <section className="kl-questions" id="questions" aria-labelledby="questions-title">
          <div className="kl-wrap kl-questions__grid">
            <div className="kl-questions__head">
              <p className="kl-eyebrow">Questions owners ask</p>
              <h2 id="questions-title" className="kl-h2">
                Straight answers before you sign anything.
              </h2>
              {/* EDIT: replace with a real quote from an owner you manage for (with their permission). */}
              <aside className="kl-placeholder" aria-label="Placeholder for a client quote">
                <p className="kl-placeholder__title">Add a real owner quote here</p>
                <p className="kl-placeholder__text">
                  One or two sentences from an owner you manage for, with their first name and
                  neighborhood. Leave this block out until you have one.
                </p>
              </aside>
            </div>
            <div className="kl-faq">
              {QUESTIONS.map((item) => (
                <details key={item.q} className="kl-faq__item">
                  <summary>
                    <span>{item.q}</span>
                    <svg className="kl-icon kl-faq__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Tenant repair desk (separate from the owner pipeline) ---------- */}
        <section className="kl-tenants" id="tenants" aria-labelledby="tenants-title">
          <div className="kl-wrap kl-tenants__grid">
            <div className="kl-tenants__intro">
              <p className="kl-tenants__desk">Tenant repair desk</p>
              <h2 id="tenants-title" className="kl-h2">
                Report a repair.
              </h2>
              <p className="kl-p">
                If you rent in a building we manage, this form goes to our maintenance desk. It is
                kept apart from owner requests, and you don't need a login.
              </p>
              <div className="kl-tenants__warn">
                <p>
                  <strong>Smell gas, see smoke, or water near wiring?</strong> Leave and call 911
                  first.
                </p>
                <p>
                  For no heat or a flood after hours, send this form and call{" "}
                  <a href={tel(BRAND.emergencyPhone)}>{BRAND.emergencyPhone}</a>.
                </p>
              </div>
              <figure className="kl-tenants__photo">
                {/* EDIT: photo slot "super-at-work.webp" */}
                <Photo
                  name="super-at-work.webp"
                  alt="A building superintendent checking a radiator valve in a bright, empty apartment"
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
              </figure>
            </div>
            <RepairForm />
          </div>
        </section>
      </main>

      <footer className="kl-footer">
        <div className="kl-wrap kl-footer__inner">
          <div className="kl-footer__mark">
            <TagMark />
            <span>
              <span className="kl-mark__name">{BRAND.shortName}</span>
              <span className="kl-mark__sub">Management</span>
            </span>
          </div>
          {/* EDIT: contact details live in src/brand.ts */}
          <address className="kl-footer__contact">
            <span>{BRAND.address}</span>
            <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <span>{BRAND.hours}</span>
          </address>
          <div className="kl-footer__meta">
            <span>
              © {year} {BRAND.name}
            </span>
            <a href="/dashboard">Staff</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
