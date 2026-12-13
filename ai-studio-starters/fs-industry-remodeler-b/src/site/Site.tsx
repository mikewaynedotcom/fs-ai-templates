import { useState, type CSSProperties } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Pin, Swatch, Tag, type Material } from "./Board";
import EstimateForm from "./EstimateForm";
import "./theme.css";
import "./site.css";

// EDIT: the work you take on. Each card gets a material swatch and a hand-lettered tag.
const SERVICES: { name: string; body: string; m: Material; tag: string }[] = [
  {
    name: "Kitchens",
    body: "New layouts or the same footprint done better. Cabinetry, counters and tile, with the plumbing and wiring behind them done right.",
    m: "moss",
    tag: "cabinet paint",
  },
  {
    name: "Bathrooms",
    body: "A full gut or a careful refresh. Waterproofing goes in and gets tested before any tile goes down.",
    m: "tile",
    tag: "clay tile",
  },
  {
    name: "Brownstone restoration",
    body: "Plaster, original trim, parlor floors and stairs. We save what can be saved before we replace anything.",
    m: "plaster",
    tag: "lime plaster",
  },
  {
    name: "Flooring",
    body: "Old wood floors patched and refinished. New tile laid on a flat, sound base.",
    m: "oak",
    tag: "white oak",
  },
  {
    name: "Basements",
    body: "We deal with moisture first and finish second, so the room stays dry and warm once it's done.",
    m: "stone",
    tag: "limestone",
  },
  {
    name: "Smaller jobs",
    body: "A vanity swap, new hardware, one wall of tile. Ask anyway. We'll tell you plainly if it isn't a fit.",
    m: "brass",
    tag: "brass pull",
  },
];

// EDIT: how your estimate works. One material per step, pinned in order.
const STEPS: { title: string; body: string; m: Material; tag: string }[] = [
  {
    title: "You send a few photos",
    body: "Four photos and a few lines about the room are enough for us to start.",
    m: "tile",
    tag: "step one",
  },
  {
    title: "We visit with samples",
    body: "We measure, check what we can behind the walls and bring real materials to hold up in your light.",
    m: "oak",
    tag: "step two",
  },
  {
    title: "You get a written estimate",
    body: "Demolition, materials, labor and permits each get their own line, so you can see where the money goes.",
    m: "brass",
    tag: "step three",
  },
  {
    title: "We follow up, then build",
    body: "We check in a few days later to answer questions. Changing your mind about a finish is part of the process.",
    m: "plaster",
    tag: "step four",
  },
];

// EDIT: the finish list beside the finished-room photo.
const FINISHES: { m: Material; name: string; note: string }[] = [
  { m: "tile", name: "Clay wall tile", note: "Glazed by hand, set to wainscot height" },
  { m: "plaster", name: "Lime plaster", note: "Troweled, and it breathes in a damp room" },
  { m: "stone", name: "Honed limestone", note: "Vanity top, sealed twice" },
  { m: "brass", name: "Unlacquered brass", note: "Darkens with use, on purpose" },
];

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;
const STEP_TILTS = [-1, 0.8, -0.4, 1.1];

export default function Site() {
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);

  return (
    <div className="site-mf">
      <a className="skip" href="#estimate">
        Skip to the estimate request
      </a>

      <header className="hdr">
        <div className="board hdr-in">
          {/* EDIT: logo / wordmark */}
          <a href="#top" className="wordmark" onClick={close}>
            <span className="wordmark-chips" aria-hidden="true">
              <Swatch m="moss" />
              <Swatch m="brass" />
              <Swatch m="tile" />
            </span>
            <span className="wordmark-name">{BRAND.name}</span>
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menu}
            aria-controls="site-nav"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={`nav ${menu ? "is-open" : ""}`} aria-label="Main">
            <a href="#work" onClick={close}>
              What we take on
            </a>
            <a href="#process" onClick={close}>
              How estimates work
            </a>
            <a href="#rooms" onClick={close}>
              Finishes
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
        {/* HERO: copy and a swatch collage on the left, one large photo on the right */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="board hero-grid">
            <div className="hero-copy">
              <p className="kicker">Renovation and remodeling in Brooklyn</p>
              {/* EDIT: headline */}
              <h1 id="hero-title" className="hero-title">
                Good rooms start <em>at the sample board.</em>
              </h1>
              {/* EDIT: intro */}
              <p className="hero-lede">
                We remodel kitchens and baths, and we restore old brownstone interiors. Send a few
                photos of your room. We'll come by with real samples and leave you a written
                estimate.
              </p>
              <div className="hero-actions">
                <a href="#estimate" className="btn btn-primary btn-lg">
                  Request an estimate
                </a>
                <a href="#process" className="text-link">
                  See how it works
                </a>
              </div>
            </div>

            <div className="collage" aria-hidden="true">
              <div className="piece p-tile" style={tilt(-4)}>
                <Pin />
                <Swatch m="tile" />
                <Tag tilt={-6}>clay tile</Tag>
              </div>
              <div className="piece p-plaster" style={tilt(2.5)}>
                <Pin />
                <Swatch m="plaster" />
                <Tag tilt={3}>lime plaster</Tag>
              </div>
              <div className="piece p-brass" style={tilt(-8)}>
                <Pin />
                <Swatch m="brass" />
                <Tag tilt={-2}>brass</Tag>
              </div>
              <div className="piece p-moss" style={tilt(3)}>
                <Pin />
                <Swatch m="moss" />
                <Tag tilt={4}>moss green</Tag>
              </div>
              <div className="piece p-oak" style={tilt(-1.5)}>
                <Pin />
                <Swatch m="oak" />
                <Tag tilt={-3}>white oak plank</Tag>
              </div>
            </div>

            <figure className="hero-photo">
              <Pin className="pin-photo" />
              {/* EDIT: hero photo (public/images/moss-kitchen.webp) */}
              <Photo
                name="moss-kitchen.webp"
                alt="A renovated brownstone kitchen with moss green cabinets, a limestone counter, brass fixtures and plaster walls"
                fetchPriority="high"
              />
              <figcaption>
                <Tag tilt={-2} className="tag-on-photo">
                  example room
                </Tag>
                <span>Moss cabinetry, honed limestone, unlacquered brass, lime plaster.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* WHAT WE TAKE ON: swatch cards of different sizes pinned to the board */}
        <section id="work" className="work sec" aria-labelledby="work-title">
          <div className="board work-grid">
            <div className="sec-head">
              <p className="kicker">What we take on</p>
              <h2 id="work-title" className="h2">
                Most of our work happens inside old Brooklyn houses.
              </h2>
              <p className="sec-lede">
                Plenty of jobs mix two of these. Tell us about the whole house if you like, and
                we'll help you decide what to do first.
              </p>
            </div>
            <ul className="cards">
              {SERVICES.map((s, i) => (
                <li key={s.name} className={`card card-${i + 1}`}>
                  <Pin />
                  <Swatch m={s.m} className="card-sw" />
                  <Tag tilt={i % 2 ? 3 : -3} className="card-tag">
                    {s.tag}
                  </Tag>
                  <h3 className="card-name">{s.name}</h3>
                  <p className="card-body">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* HOW AN ESTIMATE WORKS: four steps, four materials */}
        <section id="process" className="process sec" aria-labelledby="process-title">
          <div className="board process-grid">
            <div className="process-head">
              <p className="kicker">How an estimate works</p>
              <h2 id="process-title" className="h2">
                You see and touch the finishes before you sign anything.
              </h2>
              <p className="sec-lede">
                Every estimate is written out line by line. If a finish changes, the number changes
                with it, and you see both.
              </p>
            </div>
            <figure className="process-photo">
              {/* EDIT: process photo (public/images/sample-table.webp) */}
              <Photo
                name="sample-table.webp"
                alt="Hands arranging a clay tile, an oak offcut, a brass pull and a plaster sample on a worktable"
                loading="lazy"
              />
            </figure>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className="step" style={tilt(STEP_TILTS[i] ?? 0)}>
                  <Pin />
                  <Swatch m={s.m} className="step-sw" />
                  <div className="step-text">
                    <Tag tilt={-3} className="step-tag">
                      {s.tag}
                    </Tag>
                    <h3 className="step-title">{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FINISHES: a finished room and its materials list */}
        <section id="rooms" className="rooms sec" aria-labelledby="rooms-title">
          <div className="board rooms-grid">
            <figure className="rooms-photo">
              <Pin className="pin-photo" />
              {/* EDIT: finished room photo (public/images/clay-bath.webp) */}
              <Photo
                name="clay-bath.webp"
                alt="A finished bathroom with clay wall tile, plaster above, a limestone vanity top on oak and a brass faucet"
                loading="lazy"
              />
              <figcaption>Example room. Replace with a photo of your own finished work.</figcaption>
            </figure>
            <div className="rooms-copy">
              <p className="kicker">Finishes</p>
              <h2 id="rooms-title" className="h2">
                Quiet materials that can be repaired.
              </h2>
              <p className="sec-lede">
                We like lime plaster, clay tile, stone and solid wood. They wear in rather than wear
                out, and a scratch can be fixed.
              </p>
              <div className="finish-card">
                <Pin />
                <p className="finish-head">On the board for this bath</p>
                <ul className="finish-list">
                  {FINISHES.map((f) => (
                    <li key={f.name}>
                      <Swatch m={f.m} className="finish-sw" />
                      <span>
                        <b>{f.name}</b>
                        <small>{f.note}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* EDIT: replace with a real client quote, with their permission. Never invent one. */}
              <div className="placeholder-block">
                <p>Add a real client quote here</p>
                <p className="placeholder-sub">
                  A sentence or two from a past client, with their first name and neighborhood.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ESTIMATE REQUEST */}
        <section id="estimate" className="estimate sec" aria-labelledby="estimate-title">
          <div className="board estimate-grid">
            <div className="estimate-head">
              <p className="kicker">Request an estimate</p>
              <h2 id="estimate-title" className="h2">
                Tell us about the room.
              </h2>
              {/* EDIT: say whether estimates are free for you */}
              <p className="sec-lede">
                Four short steps. Photos are optional, though they help a lot. We'll be in touch to
                set up a visit.
              </p>
              <p className="estimate-alt">
                Rather talk it through? Call <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
                <br />
                {BRAND.hours}
              </p>
            </div>
            <div className="estimate-card">
              <Pin />
              <EstimateForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="board ftr-in">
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
              <dt>Workshop</dt>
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
