import { useEffect, useState } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { ConsultForm } from "./ConsultForm";
import { PRACTICE_AREAS, ROMAN } from "./practice";
import { Arrow, Deckle, Monogram } from "./Ornaments";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#practice", label: "Practice areas" },
  { href: "#process", label: "What happens" },
  { href: "#write", label: "Write to us" },
  { href: "#office", label: "The office" },
];

const PROCESS = [
  {
    head: "You write a short note.",
    body: "Choose the practice area that fits and tell us the plain version. Leave out private details. We only need enough to know who should call you.",
  },
  {
    head: "An attorney reads it.",
    body: "Every note goes to the attorney who handles that kind of matter. Court dates and closings set the order of our calls.",
  },
  {
    head: "We call at the time you chose.",
    body: "The first call is short. We listen, ask a few questions, and tell you honestly whether we are the right office for it.",
  },
  {
    head: "If it fits, we meet.",
    body: "We book a proper consultation in the office or by video, and tell you what it costs before you agree to anything.",
  },
];

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [area, setArea] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    );
  }, []);

  function startWith(key: string) {
    setArea(key);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("write")
      ?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="site-ar" id="top">
      <a className="ar-skip" href="#write">
        Skip to the consultation form
      </a>

      <header className="ar-bar">
        <div className="ar-wrap ar-bar-in">
          <a href="#top" className="ar-bar-brand" aria-label={`${BRAND.name}, back to top`}>
            <Monogram size={44} />
            <span className="ar-bar-name">
              <span className="ar-sc">{BRAND.name}</span>
              {/* EDIT: confirm the exact advertising label your state requires. */}
              <span className="ar-bar-adv">Attorney advertising</span>
            </span>
          </a>
          <button
            type="button"
            className="ar-menu-btn"
            aria-expanded={menu}
            aria-controls="ar-nav"
            onClick={() => setMenu((m) => !m)}
          >
            Menu
            <svg
              aria-hidden="true"
              viewBox="0 0 18 10"
              width="18"
              height="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            >
              {menu ? <path d="M3 1l12 8M15 1L3 9" /> : <path d="M0 1h18M4 9h14" />}
            </svg>
          </button>
          <nav id="ar-nav" className={`ar-nav${menu ? " is-open" : ""}`} aria-label="Sections">
            <ul>
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setMenu(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="ar-bar-phone" href={BRAND.phoneHref}>
              {BRAND.phone}
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* THE OPENING LETTER */}
        <section className="ar-letter" aria-labelledby="ar-letter-head">
          <div className="ar-wrap ar-letter-grid">
            <div className="ar-letter-sheet">
              <p className="ar-dateline">
                <span className="ar-sc">Brooklyn, New York</span>
                {today ? <span className="ar-date"> · {today}</span> : null}
              </p>
              <p className="ar-salute">Dear neighbor,</p>
              {/* EDIT: headline */}
              <h1 id="ar-letter-head" className="ar-headline">
                Write to us about what is weighing on you. An attorney will call you back.
              </h1>
              <div className="ar-letter-body">
                {/* EDIT: opening letter */}
                <p>
                  Most people reach out to a lawyer during a hard week. A letter arrived, a date was
                  set, a parent passed, a closing is close. We keep the first step small and
                  personal.
                </p>
                <p>
                  Choose the part of the law your question belongs to, write a few lines, and tell
                  us when you can talk. We handle family matters, wills and estates, closings,
                  housing court, immigration and small business.
                </p>
              </div>
              <div className="ar-signoff">
                <p className="ar-signoff-close">With care,</p>
                <p className="ar-signature">{BRAND.name}</p>
                <p className="ar-signoff-role ar-sc">Attorneys at law · Brooklyn</p>
              </div>
              <div className="ar-letter-actions">
                <a className="ar-btn" href="#write">
                  Write to us
                  <Arrow />
                </a>
                <p className="ar-letter-call">
                  Or call the office at <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                </p>
              </div>
            </div>

            <figure className="ar-letter-fig">
              <Photo
                name="stationery.webp"
                alt="Thick cotton correspondence cards with deckled edges, an envelope closed with an aubergine wax seal, and a gold fountain pen on linen"
                width={1536}
                height={1024}
                fetchPriority="high"
              />
              <figcaption>
                Our correspondence cards. {/* EDIT: caption */}
                <span className="ar-ph-inline">Replace with a photo of your office</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* PRACTICE AREAS: correspondence cards in an asymmetric stack */}
        <section id="practice" className="ar-practice" aria-labelledby="ar-practice-head">
          <Deckle tone="var(--ar-cotton)" seed={11} />
          <div className="ar-wrap ar-practice-grid">
            <header className="ar-sec-head ar-practice-head">
              <p className="ar-kicker ar-sc">Practice areas</p>
              <h2 id="ar-practice-head">Six kinds of matters we take on.</h2>
              <p className="ar-sec-deck">
                Each card says what the area covers and what to do first. Pick one and we start your
                note from there.
              </p>
              <p className="ar-margin">
                <span className="ar-sc">A note on fees.</span> Writing to us costs nothing. We tell
                you what a consultation costs before you book one. {/* EDIT: your fee policy */}
              </p>
            </header>

            <ol className="ar-stack">
              {PRACTICE_AREAS.map((a, i) => (
                <li key={a.key} className={`ar-card ar-card-${i + 1}`}>
                  <div className="ar-card-inner">
                    <p className="ar-card-no ar-sc">
                      <span className="ar-vh">Practice area </span>No. {ROMAN[a.num - 1]}
                    </p>
                    <h3>{a.label}</h3>
                    <p className="ar-card-sum">{a.summary}</p>
                    <p className="ar-card-covers">
                      <span className="ar-sc">Includes</span> {a.covers}
                    </p>
                    <p className="ar-card-note">
                      <span className="ar-sc">First step</span> {a.note}
                    </p>
                    <button type="button" className="ar-card-go" onClick={() => startWith(a.key)}>
                      Write to us about {a.label.toLowerCase()}
                      <Arrow />
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHAT HAPPENS */}
        <section id="process" className="ar-process" aria-labelledby="ar-process-head">
          <Deckle tone="var(--ar-ivory)" seed={23} />
          <div className="ar-wrap ar-process-grid">
            <figure className="ar-process-fig">
              <Photo
                name="writing-hands.webp"
                alt="A woman's hands writing a note with a fountain pen on an ivory card at a walnut desk"
                width={1024}
                height={1024}
                loading="lazy"
              />
              <figcaption>
                Every note is read by an attorney before we call. {/* EDIT: caption */}
              </figcaption>
            </figure>
            <div className="ar-process-text">
              <header className="ar-sec-head">
                <p className="ar-kicker ar-sc">What happens</p>
                <h2 id="ar-process-head">From your note to a conversation.</h2>
              </header>
              <ol className="ar-steps">
                {PROCESS.map((s, i) => (
                  <li key={s.head}>
                    <span className="ar-step-n" aria-hidden="true">
                      {ROMAN[i]}
                    </span>
                    <div>
                      <h3>{s.head}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="ar-process-fine">
                You become a client only when we both sign an engagement letter that spells out the
                work and the fee.
                <sup>
                  <a href="#fn-1" id="fnref-1" aria-label="Note 1">
                    1
                  </a>
                </sup>
              </p>

              {/* Client quote placeholder: never invent one */}
              <figure className="ar-quote-slot">
                <blockquote>Add a real client quote here</blockquote>
                <figcaption>
                  Use a client’s own words, with written permission. Your state’s advertising rules
                  may require a disclaimer beside it. {/* EDIT: or delete this block */}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* WRITE TO US */}
        <section id="write" className="ar-write" aria-labelledby="ar-write-head">
          <Deckle tone="var(--ar-aub)" seed={41} />
          <div className="ar-wrap ar-write-grid">
            <div className="ar-write-intro">
              <p className="ar-kicker ar-sc">Request a consultation</p>
              <h2 id="ar-write-head">Write to us.</h2>
              <p className="ar-write-lede">
                Three short pages. About two minutes, and it works well on a phone.
              </p>
              <dl className="ar-write-notes">
                <div>
                  <dt className="ar-sc">Not sure of the area?</dt>
                  <dd>Pick the closest one. We will pass your note to the right attorney.</dd>
                </div>
                <div>
                  <dt className="ar-sc">Have a date?</dt>
                  <dd>
                    A court date or closing matters more than detail. It sets the order of our
                    calls.
                  </dd>
                </div>
                <div>
                  <dt className="ar-sc">Rather talk now?</dt>
                  <dd>
                    Call <a href={BRAND.phoneHref}>{BRAND.phone}</a>. {BRAND.hours}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="ar-write-card">
              <ConsultForm area={area} onArea={setArea} />
            </div>
          </div>
        </section>

        {/* THE OFFICE */}
        <section id="office" className="ar-office" aria-labelledby="ar-office-head">
          <Deckle tone="var(--ar-ivory)" seed={57} />
          <div className="ar-wrap ar-office-grid">
            <div className="ar-office-text">
              <header className="ar-sec-head">
                <p className="ar-kicker ar-sc">The office</p>
                <h2 id="ar-office-head">A parlor floor near the courthouses.</h2>
              </header>
              <p className="ar-office-lede">
                We meet clients in person or by video. Evening appointments are available for people
                who cannot leave work.
                {/* EDIT */}
              </p>
              <dl className="ar-letterhead">
                <div>
                  <dt className="ar-sc">Address</dt>
                  <dd>{BRAND.address}</dd>
                </div>
                <div>
                  <dt className="ar-sc">Hours</dt>
                  <dd>{BRAND.hours}</dd>
                </div>
                <div>
                  <dt className="ar-sc">Telephone</dt>
                  <dd>
                    <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="ar-sc">Email</dt>
                  <dd>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="ar-sc">Languages</dt>
                  <dd>
                    <span className="ar-ph-inline">Add the languages your staff speak</span>
                  </dd>
                </div>
              </dl>

              <h3 className="ar-sub">The attorneys</h3>
              <div className="ar-people">
                {/* EDIT: one block per attorney. Use real names, admissions and photos only. */}
                <div className="ar-person-slot">
                  Add an attorney’s name, photo and bar admission here
                </div>
                <div className="ar-person-slot">
                  Add an attorney’s name, photo and bar admission here
                </div>
              </div>
            </div>
            <figure className="ar-office-fig">
              <Photo
                name="parlor-office.webp"
                alt="A brownstone parlor office with a tall shuttered window, a walnut writing desk and two aubergine velvet chairs"
                width={1024}
                height={1536}
                loading="lazy"
              />
              <figcaption>
                The parlor, where first consultations happen. {/* EDIT: caption */}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="ar-wrap ar-notes" aria-labelledby="ar-notes-head">
          <h2 id="ar-notes-head" className="ar-notes-head ar-sc">
            Notes
          </h2>
          <ol>
            <li id="fn-1">
              Information on this site is general and is not legal advice for your situation.
              Reading it, or sending a note, does not create an attorney-client relationship.{" "}
              <a href="#fnref-1" aria-label="Back to note 1 in the text">
                Back to the text
              </a>
            </li>
          </ol>
        </section>
      </main>

      <footer className="ar-footer">
        <Deckle tone="var(--ar-cotton)" seed={73} />
        <div className="ar-foot-body">
          <div className="ar-wrap ar-foot-grid">
            <div className="ar-foot-brand">
              <Monogram size={112} blind />
              <p className="ar-foot-name">{BRAND.name}</p>
              <p className="ar-foot-sub ar-sc">Attorneys at law · Brooklyn</p>
            </div>
            <div className="ar-disclaimer">
              {/* EDIT: Attorney advertising disclaimer. Placeholder text: have your attorney confirm the wording your state requires. */}
              <p className="ar-sc ar-disclaimer-label">Attorney advertising</p>
              <p>
                Placeholder disclaimer. Prior results do not guarantee a similar outcome. This
                website is for general information and is not legal advice. Contacting us does not
                create an attorney-client relationship. Please do not send confidential information
                until we have agreed to represent you. Attorney responsible for this website:{" "}
                <span className="ar-ph-inline">add name and office address</span>.
              </p>
            </div>
            <ul className="ar-foot-links">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <a className="ar-staff" href="/dashboard">
                  Staff
                </a>
              </li>
            </ul>
          </div>
          <p className="ar-wrap ar-colophon">© {BRAND.name}. Set in EB Garamond and Public Sans.</p>
        </div>
      </footer>
    </div>
  );
}
