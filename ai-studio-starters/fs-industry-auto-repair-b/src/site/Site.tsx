import { useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import GaugeDial from "./GaugeDial";
import { Plate } from "./Plate";
import RequestForm from "./RequestForm";
import { weekRows } from "./hours";
import "./theme.css";
import "./site.css";

// EDIT: navigation labels and anchors
const NAV = [
  { href: "#after-hours", label: "After hours" },
  { href: "#board", label: "Services" },
  { href: "#answers", label: "How we work" },
  { href: "#drop-off", label: "Dropping off" },
];

// EDIT: the painted service board. Names match SERVICES in order.ts. No prices on purpose:
// every car is different, so each line says "Ask for a quote" until you add real numbers.
const BOARD = [
  {
    name: "Oil change",
    note: "Oil and filter, fluids topped up, a look underneath while it's up.",
  },
  { name: "Brakes", note: "Pads, rotors and brake fluid. We measure every wheel." },
  {
    name: "Check engine light",
    note: "We read the code and tell you what it means in plain words.",
  },
  { name: "Tires", note: "Rotation, balancing, flats and new tires." },
  { name: "AC and heat", note: "Weak air, no heat, strange smells from the vents." },
  { name: "Inspection", note: "New York State inspection, and a once-over before a long drive." },
  { name: "Strange noise", note: "Squeal, grind, clunk or hum. Describe it and we'll find it." },
];

// EDIT: how the shop treats every driver
const ANSWERS = [
  {
    title: "We show you the part.",
    body: "If something is worn, you see it before we replace it, and you can keep the old one.",
  },
  {
    title: "Plain words, every time.",
    body: "We explain what we found the way we'd explain it to a neighbor. Ask as many questions as you like.",
  },
  {
    title: "No surprise work.",
    body: "If we find something else once the car is up, we stop and call you before we touch it.",
  },
  {
    title: "Diagnosis only is fine.",
    body: "You can take the car home with just the findings and decide later.",
  },
];

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const week = weekRows();

  return (
    <div className="rs-theme rs-site">
      <a className="rs-skip" href="#request">
        Skip to the service request
      </a>

      {/* ---------- Header ---------- */}
      <header className="rs-header">
        <div className="rs-wrap rs-header-row">
          <a className="rs-logo" href="#top" aria-label={`${BRAND.name}, back to top`}>
            {/* EDIT: logo. A small enamel badge and the name in Big Shoulders. */}
            <span className="rs-logo-badge" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" />
                <path d="M9 26a12 12 0 0 1 22 0" />
                <path d="M20 22l7-8" />
              </svg>
            </span>
            <span className="rs-logo-text">
              <span className="rs-logo-name">{BRAND.shortName}</span>
              <span className="rs-logo-sub">Garage · Brooklyn</span>
            </span>
          </a>
          <button
            type="button"
            className="rs-menu-btn"
            aria-expanded={menu}
            aria-controls="rs-nav"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav id="rs-nav" className={`rs-nav${menu ? " is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
                {n.label}
              </a>
            ))}
            <a className="rs-btn rs-btn-sm" href="#request" onClick={() => setMenu(false)}>
              Request service
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="rs-hero" aria-labelledby="rs-hero-title">
          <div className="rs-wrap rs-hero-grid">
            <div className="rs-hero-copy">
              <p className="rs-kicker">Neighborhood auto repair in Brooklyn</p>
              <h1 id="rs-hero-title" className="rs-display">
                {/* EDIT: hero headline */}
                Tell us about the car tonight. <span>We'll call you first thing.</span>
              </h1>
              <p className="rs-lede">
                {/* EDIT: hero paragraph */}
                Send a service request after we close. By {BRAND.callbackBy} one of us calls with a
                time to bring the car in or a price for the work, and nothing starts until you say
                yes.
              </p>
              <div className="rs-hero-actions">
                <a className="rs-btn" href="#request">
                  Send a service request
                </a>
                <a className="rs-link" href={BRAND.phoneHref}>
                  During the day, call {BRAND.phone}
                </a>
              </div>
            </div>
            <div className="rs-hero-sign">
              <GaugeDial />
            </div>
          </div>

          {/* The week's hours, painted along the bottom of the hero */}
          <div className="rs-hours-strip">
            <ul className="rs-wrap rs-hours" aria-label="Opening hours">
              {week.map((d) => (
                <li key={d.day} className={today === d.day ? "is-today" : undefined}>
                  <span className="rs-hours-day">
                    {d.short}
                    {today === d.day && <span className="rs-sr"> (today)</span>}
                  </span>
                  <span className="rs-hours-time">{d.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- After hours ---------- */}
        <section id="after-hours" className="rs-section rs-after" aria-labelledby="rs-after-title">
          <div className="rs-wrap rs-after-grid">
            <div className="rs-after-head">
              <Plate id="rs-after-title">After hours</Plate>
              <p className="rs-intro">
                Most car trouble shows up on the drive home. You don't have to wait until morning to
                tell someone about it.
              </p>
            </div>
            <ol className="rs-log">
              <li>
                <span className="rs-log-when">Tonight</span>
                <div>
                  <h3>You send a request.</h3>
                  <p>
                    The car, what it's doing and how you'd like to get it here. About five minutes
                    from wherever you are.
                  </p>
                </div>
              </li>
              <li>
                <span className="rs-log-when">By {BRAND.callbackBy}</span>
                <div>
                  <h3>We call you.</h3>
                  <p>
                    One of us reads it before we open and rings you. We may ask a question or two so
                    we know where to look.
                  </p>
                </div>
              </li>
              <li>
                <span className="rs-log-when">Your call</span>
                <div>
                  <h3>You choose the next step.</h3>
                  <p>
                    Book a time to bring it in, or ask for a written estimate first. Either is fine
                    with us.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------- Service board ---------- */}
        <section id="board" className="rs-section rs-board-sec" aria-labelledby="rs-board-title">
          <div className="rs-wrap">
            <div className="rs-board-head">
              <Plate id="rs-board-title">Service board</Plate>
              <p className="rs-intro">
                Everyday maintenance and the repairs that come up between. Prices depend on the car,
                so we quote yours before any work begins.
              </p>
            </div>
            <div className="rs-board-grid">
              <div className="rs-board">
                <p className="rs-board-title" aria-hidden="true">
                  Today's work
                </p>
                <ul className="rs-board-list">
                  {BOARD.map((b) => (
                    <li key={b.name}>
                      <span className="rs-board-name">{b.name}</span>
                      <span className="rs-board-lead" aria-hidden="true" />
                      <span className="rs-board-price">Ask for a quote</span>
                      <span className="rs-board-note">{b.note}</span>
                    </li>
                  ))}
                </ul>
                <p className="rs-board-foot">
                  Not on the board? Pick Other on the request and tell us about it.
                </p>
              </div>
              <aside className="rs-board-side">
                <figure className="rs-photo rs-photo-square">
                  {/* EDIT: photo slot · dipstick.webp (1024x1024) */}
                  <Photo
                    name="dipstick.webp"
                    alt="A hand in a navy work jacket draws an oil dipstick from a clean engine, a cream rag in the other hand."
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
                <div className="rs-placeholder" role="note">
                  <span className="rs-ph-label">Placeholder</span>
                  <p>
                    Add your diagnostic fee and labor rate here, and say whether the diagnostic fee
                    comes off the repair. Leave the board lines as "Ask for a quote" until you're
                    ready to post prices.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------- Straight answers ---------- */}
        <section id="answers" className="rs-section rs-answers" aria-labelledby="rs-answers-title">
          <div className="rs-wrap rs-answers-grid">
            <figure className="rs-photo rs-photo-wide">
              {/* EDIT: photo slot · under-hood.webp (1536x1024) */}
              <Photo
                name="under-hood.webp"
                alt="A technician in a navy work jacket talks a customer through what's under the open hood of her car."
                width={1536}
                height={1024}
                loading="lazy"
              />
            </figure>
            <div className="rs-answers-copy">
              <Plate id="rs-answers-title" tone="signal">
                Straight answers
              </Plate>
              <p className="rs-intro">
                {/* EDIT: how you talk to customers */}
                Every driver gets the same welcome and the same explanation, whether it's your first
                car or your fifth.
              </p>
              <dl className="rs-answers-list">
                {ANSWERS.map((a) => (
                  <div key={a.title}>
                    <dt>{a.title}</dt>
                    <dd>{a.body}</dd>
                  </div>
                ))}
              </dl>
              <div className="rs-placeholder" role="note">
                <span className="rs-ph-label">Placeholder</span>
                <p>
                  Add a real customer quote here, with their first name and neighborhood, once you
                  have their permission.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Dropping off ---------- */}
        <section id="drop-off" className="rs-section rs-drop" aria-labelledby="rs-drop-title">
          <div className="rs-wrap rs-drop-grid">
            <div className="rs-drop-copy">
              <Plate id="rs-drop-title" tone="cream">
                Dropping off
              </Plate>
              <p className="rs-intro">Leave the car tonight and get on with your evening.</p>
              <ol className="rs-steps">
                {/* EDIT: drop-off steps for your street and building */}
                <li>
                  <span className="rs-step-no">1</span>
                  <p>
                    <strong>Park in front of the bay doors.</strong> Any spot on our side of the
                    street is fine overnight.
                  </p>
                </li>
                <li>
                  <span className="rs-step-no">2</span>
                  <p>
                    <strong>Take a key envelope</strong> from the box by the door and write your
                    name and request number on it.
                  </p>
                </li>
                <li>
                  <span className="rs-step-no">3</span>
                  <p>
                    <strong>Drop the key through the slot.</strong> It falls into a locked box that
                    only staff can open.
                  </p>
                </li>
                <li>
                  <span className="rs-step-no">4</span>
                  <p>
                    <strong>Send your request</strong> if you haven't yet, so we know what the car
                    needs before we pick up the phone.
                  </p>
                </li>
              </ol>
              <p className="rs-small">
                {/* EDIT */}
                Rather wait while we work? The front room has chairs, coffee and Wi-Fi.
              </p>
            </div>
            <figure className="rs-photo rs-photo-tall">
              {/* EDIT: photo slot · door-dusk.webp (1024x1536) */}
              <Photo
                name="door-dusk.webp"
                alt="A small Brooklyn garage at dusk, its roll-up door half open and warm light falling on a car inside."
                width={1024}
                height={1536}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* ---------- Service request ---------- */}
        <section id="request" className="rs-section rs-request" aria-labelledby="rs-request-title">
          <div className="rs-wrap rs-request-grid">
            <div className="rs-request-intro">
              <Plate id="rs-request-title">Service request</Plate>
              <p className="rs-intro">
                Send it at any hour. In the morning we call with an appointment or an estimate.
              </p>
              <p className="rs-body">
                Not sure what to call the problem? Describe it the way you'd tell a friend.
                "Grinding when I stop" is plenty to start with.
              </p>
              <p className="rs-body rs-quiet">
                In a hurry during the day? Call <a href={BRAND.phoneHref}>{BRAND.phone}</a>.
              </p>
            </div>
            <div className="rs-request-form">
              <RequestForm />
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="rs-footer">
        <div className="rs-wrap rs-footer-grid">
          <div className="rs-footer-id">
            <p className="rs-footer-name">{BRAND.name}</p>
            <p>{BRAND.address}</p>
          </div>
          <div>
            <p className="rs-footer-label">Hours</p>
            <ul className="rs-footer-hours">
              {week.map((d) => (
                <li key={d.day}>
                  <span>{d.short}</span>
                  <span>{d.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="rs-footer-label">Reach us</p>
            <p>
              <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              <br />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
          </div>
        </div>
        <div className="rs-wrap rs-footer-base">
          <p>
            © {new Date().getFullYear()} {BRAND.name}
          </p>
          <a className="rs-staff" href="/dashboard">
            Staff
          </a>
        </div>
      </footer>
    </div>
  );
}
