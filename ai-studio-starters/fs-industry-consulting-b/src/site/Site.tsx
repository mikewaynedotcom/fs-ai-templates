import { useEffect, useState, type ReactNode } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { AssessmentFlow, Arrow } from "./AssessmentFlow";
import { FieldMap } from "./FieldMap";
import { Contours } from "./contours";
import { QUADRANTS, SERVICES } from "./assessment";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#method", label: "Method" },
  { href: "#map", label: "The map" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Site() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <div className="mf-site">
      <a className="mf-skip" href="#assessment">
        Skip to the assessment
      </a>

      <header className="mf-head">
        {/* EDIT: business name */}
        <a href="#top" className="mf-mark" aria-label={`${BRAND.name}, back to top`}>
          <span className="mf-mark-a">Meridian</span>
          <span className="mf-mark-b">Field Studio</span>
        </a>
        <button
          type="button"
          className="mf-menu-btn"
          aria-expanded={open}
          aria-controls="mf-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="mf-nav" className={`mf-nav ${open ? "is-open" : ""}`} aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="mf-btn mf-btn--sm" href="#assessment" onClick={() => setOpen(false)}>
            Take the assessment
          </a>
        </nav>
      </header>

      <main id="top">
        {/* ---------- Opening ---------- */}
        <section className="mf-hero" aria-labelledby="mf-h1">
          <Contours seed={11} cx={18} cy={78} count={12} />
          <div className="mf-hero-copy">
            <Marker sheet="00" coord="40°40′38″ N · 73°58′22″ W" name="Brooklyn, New York" />
            {/* EDIT: what you do and where */}
            <h1 id="mf-h1" className="mf-h1">
              Before we plan the route, we find out where you are standing.
            </h1>
            <p className="mf-deck-text">
              Meridian Field Studio works with owners of small and mid-sized businesses. Every
              engagement begins with six questions on index cards. They take about three minutes and
              they show both of us where to look first.
            </p>
            <div className="mf-hero-cta">
              <a className="mf-btn" href="#assessment">
                Start the six cards <Arrow />
              </a>
              <a className="mf-link" href="#method">
                How the survey works
              </a>
            </div>
          </div>
          <figure className="mf-hero-fig">
            <Photo
              name="field-notebook.webp"
              alt="A woman's hand holding a pencil over an open olive field notebook with hand-drawn contour lines, on an oak table in window light."
              width={1536}
              height={1024}
              fetchPriority="high"
            />
            <figcaption className="mf-scrawl mf-scrawl--hero">
              <svg viewBox="0 0 90 60" aria-hidden="true">
                <path d="M84 6C60 8 30 18 14 46M8 36c2 4 4 8 6 11 4-2 8-3 12-4" />
              </svg>
              Every first meeting starts on paper.
            </figcaption>
          </figure>
          <p className="mf-hero-strip">
            <span>Management consultants for owner-led businesses</span>
            <span>Calls by phone, video or at the studio</span>
          </p>
        </section>

        {/* ---------- 01 Method ---------- */}
        <Sheet
          id="method"
          n="01"
          coord="40°40′41″ N · 73°58′12″ W"
          name="Method"
          title="We survey the ground first. The plan comes after."
        >
          <div className="mf-method">
            <div className="mf-cols">
              {/* EDIT: your approach, in your own words */}
              <p className="mf-lead">
                Most owners we meet already carry a long list of things they have been told to fix.
                Hire a manager. Raise prices. Post more. Each one sounds reasonable, and together
                they are exhausting.
              </p>
              <p>
                We start somewhere smaller. Before we suggest anything, we want to know two things:
                how clear the direction of the business is, and how solid the ground under it is.
                Those two answers decide what we would do first, and what we would leave alone for
                now.
              </p>
              <p>
                We are a small practice. The person you speak to on the first call is the person who
                does the work. We write everything down in plain English, and everything we make is
                yours to keep.
              </p>
            </div>
            <div className="mf-method-notes">
              <Scribble tilt="left" label="Who we work with">
                {/* EDIT: your client profile */}
                Owner-led studios, practices, shops, service firms and small makers.
              </Scribble>
              <Scribble tilt="right" label="Who we are not for">
                If you need a large team on site for a year, we will say so on the first call.
              </Scribble>
            </div>
          </div>
        </Sheet>

        {/* ---------- 02 The map ---------- */}
        <Sheet
          id="map"
          n="02"
          coord="40°40′47″ N · 73°58′05″ W"
          name="The map"
          title="Two readings place every business on the map."
          alt
        >
          <div className="mf-mapgrid">
            <div className="mf-mapplate">
              <FieldMap title="The Meridian field map" />
              <p className="mf-plate-cap">
                <span className="mf-mono-label">Plate 1</span> East is direction. North is footing.
              </p>
            </div>
            <div className="mf-mapcopy">
              <p className="mf-lead">
                <strong>Direction</strong> is whether you could explain, in a sentence, where the
                business is going and why. <strong>Footing</strong> is whether the base underneath
                can carry it.
              </p>
              <dl className="mf-regions">
                {(["drifting", "compounding", "stretched", "outrunning"] as const).map((k, i) => (
                  <div key={k}>
                    <dt>
                      <span className="mf-mono-label">
                        {["North west", "North east", "South west", "South east"][i]}
                      </span>
                      {QUADRANTS[k].label}
                    </dt>
                    <dd>
                      {QUADRANTS[k].short} First move: {QUADRANTS[k].service.toLowerCase()}.
                    </dd>
                  </div>
                ))}
              </dl>
              <Scribble tilt="left">
                None of the four is a grade. Each one just changes the first move.
              </Scribble>
            </div>
          </div>
        </Sheet>

        {/* ---------- 03 Services ---------- */}
        <Sheet
          id="services"
          n="03"
          coord="40°40′52″ N · 73°57′58″ W"
          name="Services"
          title="Four kinds of work. We will tell you which one fits, if any."
        >
          <ol className="mf-index">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="mf-index-row">
                <span className="mf-index-no" aria-hidden="true">
                  No. {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mf-index-name">
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                </div>
                <p className="mf-index-body">{s.body}</p>
                <p className="mf-index-len">{s.length}</p>
              </li>
            ))}
          </ol>
          <div className="mf-placeholder" role="note">
            {/* EDIT: how you price */}
            Add your fee structure here. Each piece of work has a fixed fee, agreed in writing after
            the discovery call.
          </div>
        </Sheet>

        {/* ---------- Photo spread ---------- */}
        <section className="mf-spread" aria-label="The studio">
          <figure className="mf-spread-a">
            <Photo
              name="studio-cards.webp"
              alt="A consultant in an olive cardigan pinning an index card to a cork board in a bright Brooklyn studio."
              width={1024}
              height={1536}
              loading="lazy"
            />
          </figure>
          <div className="mf-spread-text">
            <p className="mf-mono-label">Field notes</p>
            {/* EDIT: where you meet clients */}
            <p className="mf-spread-quote">
              Working sessions happen at a long table under a north-facing window. We are just as
              happy to come to you.
            </p>
          </div>
          <figure className="mf-spread-b">
            <Photo
              name="card-stack.webp"
              alt="A stack of cream index cards tied with rust string beside an olive notebook and a folded map, in late afternoon light."
              width={1536}
              height={1024}
              loading="lazy"
            />
            <figcaption className="mf-scrawl">
              <svg viewBox="0 0 90 60" aria-hidden="true">
                <path d="M6 54C26 50 52 36 70 12M60 14c4-1 8-2 11-3 0 4 1 8 2 12" />
              </svg>
              Your six cards end up in a stack like this.
            </figcaption>
          </figure>
        </section>

        {/* ---------- 04 Assessment ---------- */}
        <section id="assessment" className="mf-survey" aria-labelledby="assessment-h">
          <Contours seed={5} cx={88} cy={20} count={16} light />
          <div className="mf-survey-in">
            <div className="mf-survey-copy">
              <Marker sheet="04" coord="40°40′58″ N · 73°57′51″ W" name="The assessment" light />
              <h2 id="assessment-h" className="mf-h2">
                Where does your business sit on the map?
              </h2>
              <p>
                Answer quickly. Your first instinct is usually right. At the end you will see your
                marked position, a plain read of what it means and where we would begin.
              </p>
              <dl className="mf-survey-notes">
                <div>
                  <dt>Your answers</dt>
                  <dd>
                    They come to us and nobody else. We read them before the call so you do not have
                    to explain the basics twice.
                  </dd>
                </div>
                <div>
                  <dt>The scoring</dt>
                  <dd>
                    Growth, demand and focus set how far east you sit. Operations, team and cash set
                    how far north.
                  </dd>
                </div>
              </dl>
            </div>
            <AssessmentFlow />
          </div>
        </section>

        {/* ---------- 05 After ---------- */}
        <Sheet
          id="after"
          n="05"
          coord="40°41′03″ N · 73°57′44″ W"
          name="After you book"
          title="What happens after you book."
        >
          <ol className="mf-route">
            {/* EDIT: your process */}
            <li>
              <span className="mf-route-pin" aria-hidden="true" />
              <span className="mf-mono-label">Within one working day</span>
              <p>We confirm an exact time and send two or three questions based on your cards.</p>
            </li>
            <li>
              <span className="mf-route-pin" aria-hidden="true" />
              <span className="mf-mono-label">The call, thirty minutes</span>
              <p>
                You talk for most of it. We tell you what we would do first and whether we are the
                right people for it.
              </p>
            </li>
            <li>
              <span className="mf-route-pin" aria-hidden="true" />
              <span className="mf-mono-label">If it is a fit</span>
              <p>
                You get a short written proposal with a fixed fee. If it is not, we say so and point
                you somewhere useful.
              </p>
            </li>
          </ol>
          <div className="mf-placeholder mf-placeholder--quote" role="note">
            Add a real client quote here, with their permission and their name.
          </div>
        </Sheet>

        {/* ---------- 06 Contact ---------- */}
        <Sheet
          id="contact"
          n="06"
          coord="40°41′09″ N · 73°57′36″ W"
          name="Contact"
          title="Come and find the studio."
          alt
        >
          <div className="mf-contact">
            {/* EDIT: how to reach you; contact details live in src/brand.ts */}
            <p className="mf-lead">
              Calls happen by phone or video unless you would rather meet in person. The studio is
              in Brooklyn, a short walk from the subway.
            </p>
            <dl className="mf-dl">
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
                <dt>Studio</dt>
                <dd>{BRAND.address}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            </dl>
            <a className="mf-btn" href="#assessment">
              Start with the six cards <Arrow />
            </a>
          </div>
        </Sheet>
      </main>

      <footer className="mf-foot">
        <p className="mf-mark mf-mark--foot">
          <span className="mf-mark-a">Meridian</span>
          <span className="mf-mark-b">Field Studio</span>
        </p>
        <p>
          Management consultants in Brooklyn, New York. © {new Date().getFullYear()} {BRAND.name}.
        </p>
        <a className="mf-staff" href="/dashboard">
          Staff
        </a>
      </footer>
    </div>
  );
}

/** Coordinates-style section marker. */
function Marker({
  sheet,
  coord,
  name,
  light = false,
}: {
  sheet: string;
  coord: string;
  name: string;
  light?: boolean;
}) {
  return (
    <p className={`mf-marker ${light ? "mf-marker--light" : ""}`}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="4.5" />
        <path d="M8 0v4.5M8 11.5V16M0 8h4.5M11.5 8H16" />
      </svg>
      <span className="mf-marker-sheet">Sheet {sheet}</span>
      <span className="mf-marker-coord">{coord}</span>
      <span className="mf-marker-name">{name}</span>
    </p>
  );
}

function Sheet({
  id,
  n,
  coord,
  name,
  title,
  alt = false,
  children,
}: {
  id: string;
  n: string;
  coord: string;
  name: string;
  title: ReactNode;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`mf-sheet ${alt ? "mf-sheet--alt" : ""}`}
      aria-labelledby={`${id}-h`}
    >
      <Contours
        seed={Number(n) * 13 + 3}
        cx={Number(n) % 2 ? 92 : 8}
        cy={Number(n) % 2 ? 12 : 88}
        count={9}
      />
      <div className="mf-sheet-in">
        <Marker sheet={n} coord={coord} name={name} />
        <h2 id={`${id}-h`} className="mf-h2">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** A handwritten-style margin note in rust. */
function Scribble({
  children,
  label,
  tilt = "left",
}: {
  children: ReactNode;
  label?: string;
  tilt?: "left" | "right";
}) {
  return (
    <aside className={`mf-scribble-note mf-scribble-note--${tilt}`}>
      {label && <span className="mf-mono-label">{label}</span>}
      <p>{children}</p>
      <svg viewBox="0 0 120 10" aria-hidden="true">
        <path d="M2 6c18-3 38-4 58-2s40 2 58-1" />
      </svg>
    </aside>
  );
}
