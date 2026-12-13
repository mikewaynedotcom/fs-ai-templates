import { useState } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Callout, Dim, TitleBlock } from "./Drawing";
import EstimateForm from "./EstimateForm";
import "./theme.css";
import "./site.css";

// EDIT: the list of work you take on (section A2).
const SERVICES = [
  { name: "Kitchens", body: "Layout changes, cabinetry, counters and tile, with the plumbing and wiring behind them done right." },
  { name: "Bathrooms", body: "A full gut or a careful refresh. Waterproofing goes in and gets tested before any tile goes down." },
  { name: "Basements", body: "We deal with moisture first and finish second, so the room stays dry and warm once it's done." },
  { name: "Brownstone restoration", body: "Plaster, original trim, parlor floors and stairs. We save what can be saved before we replace anything." },
  { name: "Flooring", body: "Old wood floors patched and refinished. New tile laid on a flat, sound base." },
  { name: "Smaller jobs", body: "Not sure it's big enough to ask about? Ask anyway. We'll tell you plainly if it isn't a fit." },
];

// EDIT: how your estimate process works (section A3).
const STEPS = [
  { title: "You send a few photos", body: "Four photos and a few lines about the room are enough for us to start." },
  { title: "We come and measure", body: "We look at the room and check what we can behind the walls. We also ask how you use the space." },
  { title: "You get a written quote", body: "Demolition, materials, labor and permits each get their own line, so you can see where the money goes." },
  { title: "We follow up, then build", body: "We check in a few days later to answer questions. Changing your mind is part of the process." },
];

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

export default function Site() {
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);

  return (
    <div className="site-hb">
      <a className="skip" href="#estimate">
        Skip to the estimate request
      </a>

      <header className="hdr">
        <div className="sheet hdr-in">
          {/* EDIT: logo / wordmark */}
          <a href="#top" className="wordmark" onClick={close}>
            <span className="wordmark-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="28" height="28">
                <path d="M4 28V12l12-8 12 8v16" />
                <path d="M11 28v-9h10v9" />
                <path d="M2 28h28" />
              </svg>
            </span>
            <span className="wordmark-name">{BRAND.name}</span>
          </a>
          <button className="menu-btn" type="button" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu((m) => !m)}>
            {menu ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={`nav ${menu ? "is-open" : ""}`} aria-label="Main">
            <a href="#work" onClick={close}>
              What we take on
            </a>
            <a href="#process" onClick={close}>
              How we price
            </a>
            <a href="#rooms" onClick={close}>
              Finished rooms
            </a>
            <a href={tel(BRAND.phone)} className="nav-phone" onClick={close}>
              {BRAND.phone}
            </a>
            <a href="#estimate" className="btn btn-primary nav-cta" onClick={close}>
              Request an estimate
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* A1 HERO */}
        <section className="hero sec" aria-labelledby="hero-title">
          <div className="sheet grid">
            <div className="hero-copy">
              <Callout code="A1">Renovation and remodeling in Brooklyn</Callout>
              {/* EDIT: headline */}
              <h1 id="hero-title" className="hero-title">
                Brooklyn rooms, rebuilt to the inch.
              </h1>
              {/* EDIT: intro */}
              <p className="hero-lede">
                We remodel kitchens and baths, and we restore old brownstone interiors. Send a few photos of the room and tell us what
                you have in mind. We'll come measure, then send a written quote priced line by line.
              </p>
              <div className="hero-actions">
                <a href="#estimate" className="btn btn-primary btn-lg">
                  Request an estimate
                </a>
                <a href="#process" className="text-link">
                  How we price a job
                </a>
              </div>
            </div>

            <figure className="hero-fig">
              <Dim label={`12' - 4"`} className="dim-top" />
              <div className="frame hero-frame">
                {/* EDIT: hero photo (public/images/kitchen-hero.webp) */}
                <Photo
                  name="kitchen-hero.webp"
                  alt="A renovated brownstone kitchen with plaster walls, terracotta tile, a limestone counter and oak shelves"
                  fetchPriority="high"
                />
                {/* Handwritten site note. Move it with --note-x / --note-y in site.css if you change the photo. */}
                <div className="hand-note" aria-hidden="true">
                  <span>honed limestone, oiled oak shelves</span>
                  <svg viewBox="0 0 120 90" width="120" height="90">
                    <path d="M6 8 C 40 6, 84 22, 106 74" />
                    <path d="M93 67 L106 76 L109 60" />
                  </svg>
                </div>
                <Dim label={`9' - 0"`} dir="v" className="dim-side" />
              </div>
              <figcaption className="fig-cap">Kitchen, parlor floor. Plaster walls, terracotta floor, limestone counter.</figcaption>
            </figure>

            <TitleBlock sheet="A1" section="Kitchen elevation" note="Verify in field" />
          </div>
        </section>

        {/* A2 SERVICES */}
        <section id="work" className="work sec" aria-labelledby="work-title">
          <div className="sheet grid">
            <div className="sec-head">
              <Callout code="A2">What we take on</Callout>
              <h2 id="work-title" className="h2">
                Most of our work happens inside old Brooklyn houses.
              </h2>
              <p className="sec-lede">
                Plenty of jobs mix two of these. Tell us about the whole house if you like, and we'll help you decide what to do
                first.
              </p>
            </div>
            <ol className="schedule">
              {SERVICES.map((s, i) => (
                <li key={s.name} className="schedule-row">
                  <span className="schedule-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="schedule-name">{s.name}</h3>
                  <p className="schedule-body">{s.body}</p>
                </li>
              ))}
            </ol>
            <TitleBlock sheet="A2" section="Scope schedule" />
          </div>
        </section>

        {/* A3 PROCESS */}
        <section id="process" className="process sec" aria-labelledby="process-title">
          <div className="sheet grid">
            <figure className="process-fig">
              <div className="frame process-frame">
                {/* EDIT: work-in-progress photo (public/images/tile-hands.webp) */}
                <Photo name="tile-hands.webp" alt="A tile setter pressing a terracotta floor tile into fresh mortar" loading="lazy" />
              </div>
              <Dim label={`12" x 12" tile, 1/8" joint`} className="dim-bottom" />
            </figure>
            <div className="process-copy">
              <Callout code="A3">How an estimate works</Callout>
              <h2 id="process-title" className="h2">
                A quote you can read line by line.
              </h2>
              <ol className="steps">
                {STEPS.map((s, i) => (
                  <li key={s.title}>
                    <span className="steps-n">{i + 1}</span>
                    <div>
                      <h3 className="steps-title">{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <TitleBlock sheet="A3" section="Estimate sequence" />
          </div>
        </section>

        {/* A4 FINISHED ROOMS */}
        <section id="rooms" className="rooms sec" aria-labelledby="rooms-title">
          <div className="sheet grid">
            <div className="rooms-copy">
              <Callout code="A4">Finished rooms</Callout>
              <h2 id="rooms-title" className="h2">
                Quiet materials that age well.
              </h2>
              <p className="sec-lede">
                We like lime plaster, clay tile, stone and solid wood, because they can be repaired when they wear. You'll see
                samples in your own light before anything is ordered.
              </p>
              <ul className="spec-notes" aria-label="Materials in this bathroom">
                <li>
                  <span>1</span>Lime plaster walls, hand troweled
                </li>
                <li>
                  <span>2</span>Terracotta hex floor
                </li>
                <li>
                  <span>3</span>Honed limestone vanity top
                </li>
                <li>
                  <span>4</span>Solid oak vanity base
                </li>
              </ul>
              {/* EDIT: replace with a real client quote, with their permission. Never invent one. */}
              <div className="placeholder-block">
                <p>Add a real client quote here</p>
                <p className="placeholder-sub">A sentence or two from a past client, with their first name and neighborhood.</p>
              </div>
            </div>
            <figure className="rooms-fig">
              <Dim label={`5' - 6"`} className="dim-top" />
              <div className="frame rooms-frame">
                {/* EDIT: finished project photo (public/images/bath-finished.webp) */}
                <Photo
                  name="bath-finished.webp"
                  alt="A finished bathroom with plaster walls, a terracotta hex tile floor, a limestone top on an oak vanity and a round mirror"
                  loading="lazy"
                />
                <Dim label={`8' - 10"`} dir="v" className="dim-side" />
              </div>
              <figcaption className="fig-cap">Example room. Replace with a photo of your own finished work.</figcaption>
            </figure>
            <TitleBlock sheet="A4" section="Bath finishes" />
          </div>
        </section>

        {/* A5 ESTIMATE REQUEST */}
        <section id="estimate" className="estimate sec" aria-labelledby="estimate-title">
          <div className="sheet grid">
            <div className="estimate-head">
              <Callout code="A5">Request an estimate</Callout>
              <h2 id="estimate-title" className="h2">
                Tell us about the room.
              </h2>
              {/* EDIT: say whether estimates are free for you */}
              <p className="sec-lede">
                Four short steps. Photos are optional, though they help a lot. We'll get back to you to set up a visit.
              </p>
              <p className="estimate-alt">
                Rather talk it through? Call <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
                <br />
                {BRAND.hours}
              </p>
            </div>
            <div className="estimate-form">
              <EstimateForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="sheet ftr-in">
          <div className="ftr-name">
            <p className="ftr-word">{BRAND.name}</p>
            <p>Renovation and remodeling, Brooklyn NY</p>
          </div>
          {/* EDIT: contact details live in src/brand.ts */}
          <dl className="ftr-block">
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
              <dt>Shop</dt>
              <dd>{BRAND.address}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{BRAND.hours}</dd>
            </div>
          </dl>
          <div className="ftr-meta">
            {/* EDIT: add your license and insurance details only if you have them. */}
            <p className="placeholder-inline">Add your license and insurance details here</p>
            <p>
              &copy; {new Date().getFullYear()} {BRAND.name} &middot;{" "}
              <a href="/dashboard" className="staff-link">
                Staff
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
