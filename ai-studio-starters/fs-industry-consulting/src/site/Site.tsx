import { useEffect, useState, type ReactNode } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { AssessmentFlow, Arrow } from "./AssessmentFlow";
import { Matrix } from "./Matrix";
import { QUADRANTS, SERVICES } from "./assessment";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#approach", label: "Approach" },
  { href: "#matrix", label: "The two questions" },
  { href: "#services", label: "Services" },
  { href: "#studio", label: "Contact" },
];

export default function Site() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <div className="nx-site">
      <a className="nx-skip" href="#assessment">
        Skip to the assessment
      </a>

      <header className="nx-head">
        <div className="nx-head-in">
          {/* EDIT: business name */}
          <a href="#top" className="nx-mark">
            Northarc <em>Advisory</em>
          </a>
          <button
            type="button"
            className="nx-menu-btn"
            aria-expanded={open}
            aria-controls="nx-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="nx-nav" className={`nx-nav ${open ? "is-open" : ""}`} aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <a className="nx-nav-cta" href="#assessment" onClick={() => setOpen(false)}>
              Take the assessment
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------- Opening ---------- */}
        <section className="nx-row nx-open" aria-labelledby="nx-h1">
          <div className="nx-num" aria-hidden="true" />
          <div className="nx-body">
            {/* EDIT: what you do and where */}
            <p className="nx-kicker">Management consultants · Brooklyn, New York</p>
            <h1 id="nx-h1" className="nx-h1">
              Find out where your business <em>actually</em> stands, before anyone hands you a plan.
            </h1>
            <p className="nx-deck">
              We work with owners of small and mid-sized businesses. Every engagement starts with the same six
              questions. They take about three minutes, and they show both of us where to look first.
            </p>
            <div className="nx-cta-row">
              <a className="nx-btn" href="#assessment">
                Take the six-question assessment <Arrow />
              </a>
              <a className="nx-link" href="#approach">
                Or read how we work
              </a>
            </div>
          </div>
          <Note label="A note on length">
            This page reads like a short essay. That's on purpose. You should know how we think before you give us
            thirty minutes.
          </Note>
        </section>

        <figure className="nx-row nx-hero-fig">
          <div className="nx-num" aria-hidden="true" />
          <div className="nx-wide nx-photo nx-photo--hero">
            <Photo
              name="hero-notebook.webp"
              alt="A consultant's hands sketching a simple two-by-two grid with a single dot in a notebook, on a stone table in morning light."
              width={1536}
              height={1024}
              fetchPriority="high"
            />
            <svg className="nx-annot" viewBox="0 0 1536 1024" aria-hidden="true">
              <path
                className="nx-annot-ring"
                d="M712 438 C 716 392, 806 388, 812 440 C 818 490, 744 506, 716 478 C 700 462, 704 430, 734 416"
              />
              <path className="nx-annot-line" d="M1116 222 C 1010 236, 880 296, 826 404" />
              <path className="nx-annot-line" d="M806 386 L 826 406 L 848 390" />
              <text className="nx-annot-text" x="1130" y="236">
                you, roughly.
              </text>
            </svg>
          </div>
          <figcaption className="nx-note">
            <span className="nx-note-label">Fig. 1</span>
            Most first meetings start with a sketch like this. Two lines, four boxes, one dot. The dot is where the
            business is today.
          </figcaption>
        </figure>

        {/* ---------- 01 Approach ---------- */}
        <Section id="approach" n="01" title={<>Advice is easy to find. <em>Knowing which advice fits</em> is the work.</>}>
          <div className="nx-body nx-prose">
            {/* EDIT: your approach, in your own words */}
            <p className="nx-drop">
              Most owners we meet already have a long list of things they've been told to fix. Hire a manager.
              Raise prices. Post more. Get a dashboard. Each one is reasonable on its own, and together they're
              exhausting.
            </p>
            <p>
              We start somewhere smaller. Before we suggest anything, we want to know two things: how clear the
              direction of the business is, and how solid the ground under it is. Those two answers decide what
              we'd do first, and just as usefully, what we'd leave alone for now.
            </p>
            <p>
              We are a small practice. The person you speak to on the first call is the person who does the work.
              We write everything down in plain English, and everything we make is yours to keep.
            </p>
          </div>
          <Note label="Who we work with">
            {/* EDIT: your client profile */}
            Owner-led businesses where the owner still answers most questions. Studios, practices, shops, service
            firms and small makers.
          </Note>
          <Note label="Who we're not for" className="nx-note--late">
            If you need a large team on site for a year, we'll say so on the first call and suggest where to look.
          </Note>
        </Section>

        {/* ---------- 02 The matrix ---------- */}
        <Section id="matrix" n="02" title={<>The two questions <em>underneath</em> everything.</>}>
          <div className="nx-body nx-prose">
            <p>
              <strong>Direction</strong> is whether you could explain, in a sentence, where the business is going
              and why. <strong>Footing</strong> is whether the base underneath can carry it. Put them on two axes
              and you get four places a business can sit.
            </p>
            <div className="nx-matrix-plate">
              <Matrix title="The Northarc matrix" />
            </div>
            <p>
              None of the four is a grade. Plenty of good businesses spend years in the bottom left and come out
              fine. What changes is the first move, and that's what the assessment is for.
            </p>
          </div>
          <aside className="nx-note nx-quad-notes" aria-label="What each quadrant usually needs">
            {(["drifting", "compounding", "stretched", "outrunning"] as const).map((k) => (
              <p key={k}>
                <span className="nx-note-label">{QUADRANTS[k].label}</span>
                {QUADRANTS[k].short} First move: <em>{QUADRANTS[k].service.toLowerCase()}</em>.
              </p>
            ))}
          </aside>
        </Section>

        {/* ---------- 03 Services ---------- */}
        <Section id="services" n="03" title={<>Four kinds of work. <em>We'll tell you which one</em>, if any.</>}>
          <ol className="nx-body nx-services">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="nx-service">
                <span className="nx-service-n" aria-hidden="true">
                  {["i", "ii", "iii", "iv"][i]}.
                </span>
                <div>
                  <h3 className="nx-service-name">{s.name}</h3>
                  <p className="nx-service-line">{s.line}</p>
                  <p>{s.body}</p>
                  <p className="nx-service-len">{s.length}</p>
                </div>
              </li>
            ))}
          </ol>
          <Note label="On fees">
            {/* EDIT: how you price */}
            Each piece of work has a fixed fee, agreed in writing after the discovery call. Add your own fee
            structure here.
          </Note>
        </Section>

        <figure className="nx-row nx-room-fig">
          <div className="nx-num" aria-hidden="true" />
          <div className="nx-wide nx-photo">
            <Photo
              name="meeting-room.webp"
              alt="A quiet meeting room with a long oak table, wooden chairs and a single ochre chair at the far end, lit by a tall window."
              width={1536}
              height={1024}
              loading="lazy"
            />
          </div>
          <figcaption className="nx-note">
            <span className="nx-note-label">Fig. 2</span>
            {/* EDIT: where you meet clients */}
            Where most working sessions happen. We're just as happy to come to you.
          </figcaption>
        </figure>

        {/* ---------- 04 Assessment ---------- */}
        <Section id="assessment" n="04" title={<>Where does your business <em>sit</em>?</>}>
          <div className="nx-body">
            <p className="nx-lede">
              Answer honestly and quickly. Your first instinct is usually the right one. At the end you'll see your
              point on the matrix, a plain read of what it means, and where we'd begin.
            </p>
            <AssessmentFlow />
          </div>
          <Note label="What we do with your answers">
            They come to us and nobody else. We read them before the call so you don't have to explain the basics
            twice.
          </Note>
          <Note label="The scoring" className="nx-note--late">
            Growth, demand and focus place you left to right. Operations, team and cash place you bottom to top.
          </Note>
        </Section>

        {/* ---------- 05 After ---------- */}
        <Section id="after" n="05" title={<>What happens <em>after</em> you book.</>}>
          <ol className="nx-body nx-steps">
            {/* EDIT: your process */}
            <li>
              <strong>Within one working day,</strong> we confirm an exact time and send two or three questions
              based on your answers.
            </li>
            <li>
              <strong>The call is thirty minutes.</strong> You talk for most of it. We'll tell you what we'd do
              first and whether we're the right people to do it.
            </li>
            <li>
              <strong>If it's a fit,</strong> you get a short written proposal with a fixed fee. If it isn't, we'll
              say so and point you somewhere useful.
            </li>
          </ol>
          <div className="nx-note">
            <div className="nx-placeholder" role="note">
              Add a real client quote here, with their permission and their name.
            </div>
          </div>
        </Section>

        {/* ---------- 06 Studio ---------- */}
        <Section id="studio" n="06" title={<>Come and <em>find us.</em></>}>
          <div className="nx-body nx-contact">
            {/* EDIT: how to reach you; contact details live in src/brand.ts */}
            <p>
              Calls happen by phone or video unless you'd rather meet in person. The studio is in Brooklyn, a short
              walk from the subway.
            </p>
            <dl className="nx-dl">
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
            <a className="nx-btn" href="#assessment">
              Start with the assessment <Arrow />
            </a>
          </div>
          <figure className="nx-note nx-margin-fig">
            <Photo
              name="rooftops-dusk.webp"
              alt="Brooklyn brownstone rooftops and water towers at dusk, seen through an old studio window."
              width={1024}
              height={1536}
              loading="lazy"
            />
            <figcaption>
              <span className="nx-note-label">Fig. 3</span>
              The view at the end of most days.
            </figcaption>
          </figure>
        </Section>
      </main>

      <footer className="nx-foot">
        <div className="nx-foot-in">
          <p className="nx-mark nx-mark--foot">
            Northarc <em>Advisory</em>
          </p>
          <p>
            Management consultants in Brooklyn, New York. © {new Date().getFullYear()} {BRAND.name}.
          </p>
          <a className="nx-staff" href="/dashboard">
            Staff
          </a>
        </div>
      </footer>
    </div>
  );
}

function Section({ id, n, title, children }: { id: string; n: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="nx-row nx-sec" aria-labelledby={`${id}-h`}>
      <div className="nx-num" aria-hidden="true">
        §{n}
      </div>
      <h2 id={`${id}-h`} className="nx-h2">
        <span className="nx-h2-num" aria-hidden="true">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Note({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <aside className={`nx-note ${className}`}>
      <span className="nx-note-label">{label}</span>
      {children}
    </aside>
  );
}
