import { useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import RepairOrder from "./RepairOrder";
import "./theme.css";
import "./site.css";

// EDIT: navigation labels and anchors
const NAV = [
  { href: "#how", label: "After hours" },
  { href: "#check", label: "What we check" },
  { href: "#pricing", label: "Pricing" },
  { href: "#dropoff", label: "Dropping off" },
];

// EDIT: the walk-around every car gets
const CHECKS = [
  { item: "Tire tread and pressure", note: "We measure the tread and write the number down for you." },
  { item: "Brake pads and rotors", note: "Pad thickness on every wheel, front and back." },
  { item: "Fluids", note: "Oil, coolant, brake fluid, transmission fluid and washer fluid." },
  { item: "Battery and charging", note: "A quick load test, so a cold morning doesn't surprise you." },
  { item: "Belts and hoses", note: "Cracks and slow leaks." },
  { item: "Lights and wipers", note: "Every bulb, both blades." },
  { item: "Steering and suspension", note: "Worn links and tired shocks." },
  { item: "Warning lights", note: "If a light is on, we read the code and explain it in plain words." },
];

// The carbon copy: each big heading carries its own words in data-cc, and CSS prints
// them again in cobalt, a hair off register, like the second sheet of a repair order.

export default function Site() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <div className="lk-theme lk-site">
      <a className="lk-skip" href="#request">
        Skip to the service request
      </a>

      {/* ---------- Header ---------- */}
      <header className="lk-header">
        <div className="lk-wrap lk-header-row">
          <a className="lk-logo" href="#top" aria-label={`${BRAND.name}, back to top`}>
            {/* EDIT: logo. A wordmark set in Archivo Expanded. */}
            <span className="lk-logo-word">{BRAND.shortName}</span>
            <span className="lk-logo-sub">Auto Care · Brooklyn</span>
          </a>
          <button
            type="button"
            className="lk-menu-btn"
            aria-expanded={menu}
            aria-controls="lk-nav"
            onClick={() => setMenu((m) => !m)}
          >
            <span>{menu ? "Close" : "Menu"}</span>
            <svg className="lk-ico" viewBox="0 0 24 24" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
          <nav id="lk-nav" className={`lk-nav${menu ? " is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
                {n.label}
              </a>
            ))}
            <a className="lk-btn lk-btn-sm" href="#request" onClick={() => setMenu(false)}>
              Request service
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="lk-hero" aria-labelledby="lk-hero-title">
          <div className="lk-wrap lk-hero-grid">
            <div className="lk-hero-copy">
              <p className="lk-kicker">
                <span className="lk-dot" aria-hidden="true" />
                {/* EDIT: hours line */}
                Open {BRAND.hours}
              </p>
              <h1 id="lk-hero-title" className="lk-cc lk-display" data-cc="Tell us what the car is doing tonight.">
                Tell us what the car is doing tonight.
              </h1>
              <div className="lk-hero-sub">
              <p className="lk-lede">
                {/* EDIT: hero paragraph */}
                {BRAND.name} is a neighborhood repair shop in Brooklyn. Fill in a repair order after we close, and we
                call you by {BRAND.callbackBy} with a time to bring the car in or a price for the work. Nobody touches
                your car until you've heard the number.
              </p>
              <div className="lk-hero-actions">
                <a className="lk-btn" href="#request">
                  Start a repair order
                  <svg className="lk-ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </a>
                <a className="lk-textlink" href={BRAND.phoneHref}>
                  Daytime? Call {BRAND.phone}
                </a>
              </div>
              </div>
            </div>

            <figure className="lk-hero-photo">
              {/* EDIT: photo slot · bay-hero.webp (1536x1024) */}
              <Photo
                name="bay-hero.webp"
                alt="A technician in a blue work shirt reads a tablet beside a silver sedan raised on a lift in a bright repair bay."
                width={1536}
                height={1024}
                fetchPriority="high"
              />
              <div className="lk-tag" aria-hidden="true">
                <span className="lk-tag-hole" />
                <span className="lk-tag-line">After 6 pm?</span>
                <span className="lk-tag-line">Use the order form.</span>
                <span className="lk-tag-line lk-tag-hand">We read every one before {BRAND.callbackBy}.</span>
              </div>
            </figure>
          </div>
        </section>

        {/* ---------- How after-hours works ---------- */}
        <section id="how" className="lk-section lk-how" aria-labelledby="lk-how-title">
          <div className="lk-wrap">
            <div className="lk-section-head">
              <p className="lk-eyebrow">After hours</p>
              <h2 id="lk-how-title" className="lk-cc lk-h2" data-cc="How a late-night request becomes a morning call.">
                How a late-night request becomes a morning call.
              </h2>
            </div>
            <ol className="lk-formrow">
              <li className="lk-fbox lk-fbox-a">
                <span className="lk-fbox-no">01</span>
                <span className="lk-fbox-label">Tonight</span>
                <p className="lk-fbox-body">
                  You fill in the repair order: what the car is doing and how you'd like to drop it off. About five
                  minutes, from wherever you are.
                </p>
              </li>
              <li className="lk-fbox lk-fbox-b">
                <span className="lk-fbox-no">02</span>
                <span className="lk-fbox-label">By {BRAND.callbackBy}</span>
                <p className="lk-fbox-body">
                  One of us reads it and calls you. We may ask a question or two so we know where to look.
                </p>
              </li>
              <li className="lk-fbox lk-fbox-c">
                <span className="lk-fbox-no">03</span>
                <span className="lk-fbox-label">You decide</span>
                <p className="lk-fbox-body">Book a time, or ask for a written estimate first. Either is fine with us.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------- What we check ---------- */}
        <section id="check" className="lk-section lk-check" aria-labelledby="lk-check-title">
          <div className="lk-wrap lk-check-grid">
            <figure className="lk-check-photo">
              {/* EDIT: photo slot · tread-check.webp (1024x1024) */}
              <Photo
                name="tread-check.webp"
                alt="A technician presses a tread depth gauge into the groove of a tire."
                width={1024}
                height={1024}
                loading="lazy"
              />
              <svg className="lk-circle" viewBox="0 0 200 200" aria-hidden="true">
                <path d="M104 24c42 3 72 32 70 74-2 44-38 74-80 72-40-2-70-34-68-74 2-38 32-68 76-70 12 0 22 3 30 8" />
              </svg>
              <figcaption className="lk-note">
                <span>This number goes on your paperwork,</span>
                <span>and we'll show you where it sits on the gauge.</span>
              </figcaption>
            </figure>

            <div className="lk-check-copy">
              <p className="lk-eyebrow">What we check</p>
              <h2 id="lk-check-title" className="lk-cc lk-h2" data-cc="The same walk-around, every car.">
                The same walk-around, every car.
              </h2>
              <p className="lk-body">
                {/* EDIT: inspection promise */}
                Whatever brought you in, we look over the whole car and write down what we find. You get the results on
                paper. When something needs attention we tell you how soon, and when it can wait, we say so.
              </p>
              <ul className="lk-checklist">
                {CHECKS.map((c, i) => (
                  <li key={c.item}>
                    <span className="lk-cl-box" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                    </span>
                    <span className="lk-cl-no" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="lk-cl-text">
                      <span className="lk-cl-item">{c.item}</span>
                      <span className="lk-cl-note">{c.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Pricing note ---------- */}
        <section id="pricing" className="lk-section lk-pricing" aria-labelledby="lk-pricing-title">
          <div className="lk-wrap lk-pricing-grid">
            <div className="lk-pricing-head">
              <p className="lk-eyebrow">A note on price</p>
              <h2 id="lk-pricing-title" className="lk-cc lk-h2" data-cc="You hear the price before we start.">
                You hear the price before we start.
              </h2>
            </div>
            <div className="lk-pricing-copy">
              <p className="lk-body">
                {/* EDIT: pricing policy, in your own words */}
                Every job starts with a written estimate, with parts and labor on separate lines. If we find
                something else once the car is up on the lift, we stop and call you. Nothing goes on the bill without
                your OK, and you can always take the car home with just the diagnosis.
              </p>
              <div className="lk-placeholder" role="note">
                <span className="lk-ph-label">Placeholder</span>
                <p>
                  Add your diagnostic fee and hourly labor rate here, and say whether the diagnostic fee comes off the
                  repair.
                </p>
                <dl className="lk-ph-lines">
                  <div>
                    <dt>Diagnostic check</dt>
                    <dd>$ ____</dd>
                  </div>
                  <div>
                    <dt>Labor, per hour</dt>
                    <dd>$ ____</dd>
                  </div>
                  <div>
                    <dt>Oil change, from</dt>
                    <dd>$ ____</dd>
                  </div>
                </dl>
              </div>
              <div className="lk-placeholder lk-placeholder-quote" role="note">
                <span className="lk-ph-label">Placeholder</span>
                <p>Add a real customer quote here, with their first name and neighborhood, once you have their permission.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Dropping off ---------- */}
        <section id="dropoff" className="lk-section lk-drop" aria-labelledby="lk-drop-title">
          <div className="lk-wrap lk-drop-grid">
            <div className="lk-drop-copy">
              <p className="lk-eyebrow">Dropping off after we close</p>
              <h2 id="lk-drop-title" className="lk-cc lk-h2" data-cc="Leave the car and get on with your evening.">
                Leave the car and get on with your evening.
              </h2>
              <ol className="lk-steps">
                {/* EDIT: drop-off steps for your lot and building */}
                <li>
                  <span className="lk-step-no">1</span>
                  <p>
                    <strong>Park in front of the bay doors.</strong> Any spot on our side of the street works overnight.
                  </p>
                </li>
                <li>
                  <span className="lk-step-no">2</span>
                  <p>
                    <strong>Take a key envelope</strong> from the box by the door. Write your name and ticket number
                    on it.
                  </p>
                </li>
                <li>
                  <span className="lk-step-no">3</span>
                  <p>
                    <strong>Drop the key through the slot.</strong> It lands in a locked box inside that only staff can
                    open.
                  </p>
                </li>
                <li>
                  <span className="lk-step-no">4</span>
                  <p>
                    <strong>Send the repair order</strong> if you haven't yet, so we know what the car needs before we
                    pick up the phone.
                  </p>
                </li>
              </ol>
              <p className="lk-small">
                {/* EDIT */}
                Would you rather wait while we work? There's coffee and Wi-Fi in the front room.
              </p>
            </div>
            <figure className="lk-drop-photo">
              {/* EDIT: photo slot · key-drop.webp (1024x1536) */}
              <Photo
                name="key-drop.webp"
                alt="A shop counter with a steel key drop box on the wall, car keys on hooks with blank tags, and a clipboard of carbon forms."
                width={1024}
                height={1536}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* ---------- The repair order ---------- */}
        <section id="request" className="lk-section lk-request" aria-labelledby="lk-request-title">
          <div className="lk-wrap lk-request-grid">
            <div className="lk-request-intro">
              <p className="lk-eyebrow lk-eyebrow-light">Service request</p>
              <h2 id="lk-request-title" className="lk-cc lk-cc-light lk-h2" data-cc="Fill in a repair order.">
                Fill in a repair order.
              </h2>
              <p className="lk-body">
                The same form we use at the counter. Send it at any hour. In the morning we call you with a time or an
                estimate, whichever you asked for.
              </p>
              <p className="lk-body lk-muted-light">
                Not sure what to call the problem? Describe it the way you'd tell a friend. "Grinding when I stop" is
                plenty to start with.
              </p>
            </div>
            <div className="lk-request-form">
              <RepairOrder />
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="lk-footer">
        <div className="lk-wrap lk-footer-grid">
          <div>
            <p className="lk-footer-name">{BRAND.name}</p>
            <p>{BRAND.address}</p>
          </div>
          <div>
            <p className="lk-footer-label">Hours</p>
            <p>{BRAND.hours}</p>
          </div>
          <div>
            <p className="lk-footer-label">Reach us</p>
            <p>
              <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              <br />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
          </div>
        </div>
        <div className="lk-wrap lk-footer-base">
          <p>
            © {new Date().getFullYear()} {BRAND.name}
          </p>
          <a className="lk-staff" href="/dashboard">
            Staff
          </a>
        </div>
      </footer>
    </div>
  );
}
