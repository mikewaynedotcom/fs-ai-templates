// Harbor & Pine Insurance — public site, laid out like a calm weather report.
import { useEffect, useState } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { COVERAGE_GLYPH, COVERAGES, MONTHS } from "./coverage";
import { Arrow, Barometer, Glyph } from "./Glyphs";
import ReviewForm from "./ReviewForm";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#board", label: "Coverage board" },
  { href: "#almanac", label: "Renewal almanac" },
  { href: "#about", label: "About us" },
];

// EDIT: the detail line under each coverage on the board. Who tends to need it.
const WHO: Record<string, string> = {
  "general-liability": "Almost every business that meets the public. Most landlords ask to see it.",
  property: "Anyone with a lease, a kitchen or equipment they could not replace overnight.",
  "workers-comp": "Every New York business with employees, part-time staff included.",
  "commercial-auto": "Caterers, florists, cleaners and anyone who drives for the work.",
  "professional-liability": "Bookkeepers, designers, coaches and other advice-based work.",
  cyber: "Any business that takes cards or keeps client files on a laptop.",
};

// EDIT: the steps of a review, shown as a short outlook.
const OUTLOOK = [
  {
    when: "Today",
    title: "You send the form",
    body: "Two short pages. A guess about your coverage is fine.",
    glyph: "partly" as const,
  },
  {
    when: "Within a business day",
    title: "We call you back",
    body: "At the time you picked. Have your declarations page nearby if you can.",
    glyph: "wind" as const,
  },
  {
    when: "At the review",
    title: "We read it together",
    body: "What you have, what may be missing, and what your landlord or clients ask for.",
    glyph: "umbrella" as const,
  },
  {
    when: "After",
    title: "You decide",
    body: "If a change makes sense we quote it. If not, you leave knowing where you stand.",
    glyph: "sun" as const,
  },
];

const tel = (p: string) => `tel:${p.replace(/\D/g, "")}`;
const monthAt = (i: number) => MONTHS[((i % 12) + 12) % 12] ?? "";

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [needle, setNeedle] = useState(0.1);
  const [active, setActive] = useState<string>(COVERAGES[0].id);
  const [renewal, setRenewal] = useState(() => (new Date().getMonth() + 3) % 12);
  const [today, setToday] = useState("");
  const year = new Date().getFullYear();

  useEffect(() => {
    // the dial settles after first paint; the date is set client-side to avoid a hydration mismatch
    const t = window.setTimeout(() => setNeedle(0.8), 350);
    setToday(new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }));
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const cov = COVERAGES.find((c) => c.id === active) ?? COVERAGES[0];

  return (
    <div className="site-hp" id="top">
      <a className="hp-skip" href="#request">
        Skip to the request form
      </a>

      <header className="hp-bar">
        <div className="hp-bar-inner">
          <a className="hp-mark" href="#top" aria-label={`${BRAND.name}, back to top`}>
            <Glyph name="umbrella" size={34} />
            <span className="hp-mark-name">
              {/* EDIT: business name lives in src/brand.ts */}
              <strong>{BRAND.shortName}</strong>
              <span>Insurance · Brooklyn</span>
            </span>
          </a>
          <p className="hp-bar-date">{today ? `Today's report · ${today}` : " "}</p>
          <button
            className="hp-menu-btn"
            aria-expanded={menu}
            aria-controls="hp-nav"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav id="hp-nav" className={menu ? "hp-nav is-open" : "hp-nav"} aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
                {n.label}
              </a>
            ))}
            <a className="hp-nav-cta" href="#request" onClick={() => setMenu(false)}>
              Request a review
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero: headline and the barometer */}
        <section className="hp-hero" aria-labelledby="hp-h1">
          <div className="hp-hero-copy">
            <p className="hp-kicker">The outlook for your business</p>
            {/* EDIT: hero headline and intro */}
            <h1 id="hp-h1">Know where your coverage stands before the weather turns.</h1>
            <p className="hp-lede">
              {BRAND.shortName} is an independent insurance agency in Brooklyn. Ask for a coverage
              review and we call you back to go over what your business has, what it may be missing
              and when it renews.
            </p>
            <div className="hp-hero-actions">
              <a className="hp-btn" href="#request">
                Request a coverage review
                <Arrow />
              </a>
              <p className="hp-hero-call">
                Or call <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
              </p>
            </div>
          </div>
          <figure className="hp-dial">
            <Barometer
              value={needle}
              label="A dial reading from unsure to settled, with the needle moving toward settled"
            />
            <figcaption>
              <span className="hp-reading-label">Reading</span>
              Not sure what your policy covers? That is a normal place to start. A review moves the
              needle toward settled.
            </figcaption>
          </figure>
        </section>

        {/* Conditions: photo and who we work with */}
        <section className="hp-conditions" aria-labelledby="hp-cond">
          <figure className="hp-cond-photo">
            <Photo
              name="hero-doorway.webp"
              alt="A ceramics studio owner stands in her shop doorway on a grey morning, holding a folded umbrella."
              width={1024}
              height={1536}
              loading="eager"
            />
          </figure>
          <div className="hp-cond-text">
            <p className="hp-kicker">Local conditions</p>
            <h2 id="hp-cond">Small Brooklyn businesses, read one at a time.</h2>
            <p>
              A studio with a kiln. A daycare on the second floor. A caterer with one van and a few
              part-time staff. Each has a landlord, a lease and a policy that renews once a year,
              often without anyone reading it again.
            </p>
            <p>
              We sit down with you, read what you have, and explain it in plain words. Being
              independent means we can compare policies from more than one insurance company.
            </p>
            <dl className="hp-readings">
              <div>
                <dt>Who we work with</dt>
                {/* EDIT: the kinds of businesses the agency serves */}
                <dd>Shops, studios, daycares, caterers, salons and home-based services</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Brooklyn, with phone and video reviews anywhere in New York</dd>
              </div>
              <div>
                <dt>What it costs</dt>
                <dd>The review is free. There is no obligation to buy.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Signature: the coverage forecast board */}
        <section className="hp-board-sec" id="board" aria-labelledby="hp-board-h">
          <div className="hp-sec-head">
            <p className="hp-kicker">The coverage board</p>
            <h2 id="hp-board-h">Six kinds of cover, at a glance.</h2>
            <p className="hp-sec-note">Choose one to read who usually needs it.</p>
          </div>
          <div className="hp-board">
            <ul className="hp-board-strip">
              {COVERAGES.map((c) => {
                const on = c.id === active;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={on ? "hp-board-col is-on" : "hp-board-col"}
                      aria-pressed={on}
                      aria-controls="hp-board-detail"
                      onClick={() => setActive(c.id)}
                    >
                      <Glyph name={COVERAGE_GLYPH[c.id] ?? "partly"} size={52} />
                      <span className="hp-board-name">{c.label}</span>
                      <span className="hp-board-note">{c.note}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="hp-board-detail" id="hp-board-detail" aria-live="polite">
              <Glyph name={COVERAGE_GLYPH[cov.id] ?? "partly"} size={40} />
              <p>
                <strong>{cov.label}.</strong>{" "}
                <span className="hp-detail-label">Who usually needs it:</span> {WHO[cov.id]}
              </p>
              <a href="#request" className="hp-textlink">
                Ask about {cov.label.toLowerCase()}
              </a>
            </div>
          </div>
        </section>

        {/* How a review works, as a short outlook */}
        <section className="hp-outlook" aria-labelledby="hp-outlook-h">
          <div className="hp-sec-head">
            <p className="hp-kicker">How a review works</p>
            <h2 id="hp-outlook-h">The outlook, from your first message to your decision.</h2>
          </div>
          <ol className="hp-outlook-list">
            {OUTLOOK.map((s) => (
              <li key={s.title}>
                <span className="hp-outlook-when">{s.when}</span>
                <Glyph name={s.glyph} size={36} />
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Signature: the renewal almanac */}
        <section className="hp-almanac" id="almanac" aria-labelledby="hp-alm-h">
          <div className="hp-alm-intro">
            <p className="hp-kicker">Renewal almanac</p>
            <h2 id="hp-alm-h">When does your policy renew?</h2>
            <p>
              Business policies usually renew every year. Pick your month and see when we would
              start, so nothing gets decided in a rush.
            </p>
            <figure className="hp-alm-photo">
              <Photo
                name="coral-umbrella.webp"
                alt="A coral umbrella leaning against a pale green wall by a brownstone step after rain."
                width={1024}
                height={1024}
                loading="lazy"
              />
            </figure>
          </div>
          <div className="hp-alm-page">
            <fieldset className="hp-alm-months">
              <legend>Your renewal month</legend>
              <div className="hp-alm-grid">
                {MONTHS.map((m, i) => (
                  <label key={m} className="hp-alm-month">
                    <input
                      type="radio"
                      name="hp-alm"
                      checked={renewal === i}
                      onChange={() => setRenewal(i)}
                      aria-label={m}
                    />
                    <span aria-hidden="true">{m.slice(0, 3)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="hp-alm-entries" aria-live="polite">
              <h3>
                Almanac for a <em>{monthAt(renewal)}</em> renewal
              </h3>
              <ol>
                <li>
                  <span className="hp-alm-when">{monthAt(renewal - 2)}</span>
                  <span className="hp-alm-what">
                    <strong>We send a reminder.</strong> About 60 days ahead, while there is still
                    time to compare.
                  </span>
                </li>
                <li>
                  <span className="hp-alm-when">{monthAt(renewal - 1)}</span>
                  <span className="hp-alm-what">
                    <strong>We review it together.</strong> What changed in your business this year,
                    and what the policy says.
                  </span>
                </li>
                <li className="is-renewal">
                  <span className="hp-alm-when">{monthAt(renewal)}</span>
                  <span className="hp-alm-what">
                    <strong>Your policy renews.</strong> You go in knowing what you have and why.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Request */}
        <section className="hp-request" id="request" aria-labelledby="hp-req-h">
          <div className="hp-req-side">
            <p className="hp-kicker">Request a review</p>
            <h2 id="hp-req-h">Tell us a little. We will call you back.</h2>
            <p>
              It takes about two minutes. You do not need your policy in front of you. We work from
              what you remember and check the rest together.
            </p>
            <dl className="hp-req-facts">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            </dl>
          </div>
          <ReviewForm />
        </section>

        {/* About */}
        <section className="hp-about" id="about" aria-labelledby="hp-about-h">
          <figure className="hp-about-photo">
            <Photo
              name="agent-window.webp"
              alt="An agent takes a call at a table by a rainy window, writing a note in a notebook."
              width={1536}
              height={1024}
              loading="lazy"
            />
          </figure>
          <div className="hp-about-text">
            <p className="hp-kicker">About the agency</p>
            <h2 id="hp-about-h">A neighborhood agency that picks up the phone.</h2>
            {/* EDIT: your own story. Keep it true. */}
            <p>
              We are an independent agency, so we work for you and not for one insurance company. We
              explain what each policy does in plain words and help you choose.
            </p>
            <p>
              When something goes wrong, you call us. We stay with it until the claim is settled.
            </p>
            {/* EDIT: placeholders. Fill with real material only. */}
            <div className="hp-placeholder">
              Add a real client quote here, with their permission.
            </div>
            <div className="hp-placeholder">
              Add the insurance companies your agency is appointed with.
            </div>
          </div>
        </section>
      </main>

      <footer className="hp-footer">
        <div className="hp-footer-inner">
          <div className="hp-footer-brand">
            <Glyph name="umbrella" size={44} />
            <p>
              <strong>{BRAND.name}</strong>
              <br />
              {BRAND.address}
            </p>
          </div>
          <dl className="hp-footer-facts">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{BRAND.hours}</dd>
            </div>
          </dl>
          <div className="hp-footer-legal">
            {/* EDIT: your New York agency license number goes here */}
            <span className="hp-placeholder hp-placeholder-inline">
              Add your New York agency license number
            </span>
            <p>
              Coverage is subject to the terms of each policy. A review is general guidance, not a
              quote or a binder.
            </p>
          </div>
          <div className="hp-footer-end">
            <span>
              © {year} {BRAND.name}
            </span>
            <a className="hp-staff" href="/dashboard">
              Staff
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
