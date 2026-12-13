import { useEffect, useState } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { ConsultForm } from "./ConsultForm";
import { PRACTICE_AREAS } from "./practice";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#practice", n: "1", label: "Practice areas" },
  { href: "#how", n: "2", label: "How it works" },
  { href: "#consult", n: "3", label: "Request a consultation" },
  { href: "#office", n: "4", label: "The office" },
];

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [area, setArea] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
    );
  }, []);

  function startWith(key: string) {
    setArea(key);
    document.getElementById("consult")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="site-cb" id="top">
      <a className="cb-skip" href="#consult">
        Skip to the consultation form
      </a>

      {/* Top strip: dateline + required advertising notice */}
      <div className="cb-strip">
        <div className="cb-wrap cb-strip-in">
          <span>Brooklyn, New York{today ? ` · ${today}` : ""}</span>
          {/* EDIT: confirm the exact advertising label your state requires. */}
          <span className="cb-strip-adv">Attorney advertising</span>
        </div>
      </div>

      {/* Masthead */}
      <header className="cb-masthead">
        <div className="cb-wrap">
          <div className="cb-mast-row">
            <p className="cb-mast-side cb-mast-left">
              Family · Estates · Closings
              <br />
              Housing · Immigration · Business
            </p>
            <a href="#top" className="cb-mast-name">
              {/* EDIT: business name */}
              Carrow <span className="cb-amp">&amp;</span> Bell
            </a>
            <p className="cb-mast-side cb-mast-right">
              Attorneys at Law
              <br />
              <a href={BRAND.phoneHref}>{BRAND.phone}</a>
            </p>
          </div>
          <div className="cb-double-rule" aria-hidden="true" />
          <nav className="cb-nav" aria-label="Sections">
            <button
              type="button"
              className="cb-menu-btn"
              aria-expanded={menu}
              aria-controls="cb-nav-list"
              onClick={() => setMenu((m) => !m)}
            >
              <span>Sections</span>
              <svg aria-hidden="true" viewBox="0 0 18 12" width="18" height="12" fill="none" stroke="currentColor" strokeWidth="1.4">
                {menu ? <path d="M3 1l12 10M15 1L3 11" /> : <path d="M0 1h18M0 6h18M0 11h18" />}
              </svg>
            </button>
            <ul id="cb-nav-list" className={menu ? "is-open" : ""}>
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setMenu(false)}>
                    <span className="cb-sect">§ {l.n}</span> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* LEAD STORY */}
        <section className="cb-wrap cb-lead" aria-labelledby="cb-lead-head">
          <div className="cb-lead-main">
            <p className="cb-kicker">A neighborhood law office</p>
            {/* EDIT: headline */}
            <h1 id="cb-lead-head" className="cb-headline">
              When a legal question keeps you up at night, a Brooklyn attorney calls you back.
            </h1>
            <p className="cb-deck">
              Family matters, wills, closings, housing court, immigration and small business. Tell us what is going on and
              we will call you at a time that suits you.
            </p>

            <figure className="cb-hero-fig">
              <div className="cb-photo-frame">
                <Photo
                  name="reading-room.webp"
                  alt="A quiet law office reading room with shelves of bound volumes, a brass lamp and a wooden table by a window"
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                />
                <span className="cb-annot" aria-hidden="true">
                  <span>the table where we meet</span>
                  <svg viewBox="0 0 120 60" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M112 6c-20 4-52 14-74 34-6 6-10 11-13 15" />
                    <path d="M18 44l7 12 10-6" />
                  </svg>
                </span>
              </div>
              <figcaption>
                Our reading room, where first consultations happen. {/* EDIT: caption */}
                <span className="cb-credit">Replace with a photo of your office</span>
              </figcaption>
            </figure>

            <div className="cb-columns cb-dropcap">
              {/* EDIT: lead story body */}
              <p>
                Most people call a lawyer during a hard week. A letter arrived, a date was set, a parent passed, a closing is
                close. We keep the first step small. Choose the part of the law your question belongs to, then write a few
                lines about it and tell us when you can talk.
              </p>
              <p>
                An attorney reads every request. When we call, we listen first, then tell you in plain English what usually
                happens next and whether we are the right office for it. If we are not, we try to point you to someone who
                is.
                <sup>
                  <a href="#fn-1" id="fnref-1" aria-label="Note 1">
                    1
                  </a>
                </sup>
              </p>
              <p>
                We work from a brownstone office near the courthouses, and we meet clients in person or by video.
                Evening appointments are available for people who cannot leave work. {/* EDIT */}
              </p>
            </div>
          </div>

          <aside className="cb-lead-side" aria-label="In this edition">
            <p className="cb-side-label">In this edition</p>
            <ol className="cb-toc">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>
                    <span className="cb-sect">§ {l.n}</span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="cb-side-box">
              <p className="cb-side-label">Need to talk?</p>
              <p className="cb-side-text">Request a consultation online, or call the office during business hours.</p>
              <a className="cb-btn cb-btn-block" href="#consult">
                Request a consultation
              </a>
              <p className="cb-side-phone">
                <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                <span>{BRAND.hours}</span>
              </p>
            </div>
            <p className="cb-margin-note">
              <span className="cb-mn-mark">Note.</span> There is no cost to send a request. We tell you what a consultation
              costs before you book one. {/* EDIT: your fee policy */}
            </p>
          </aside>
        </section>

        {/* § 1 PRACTICE AREAS: the legal index */}
        <section id="practice" className="cb-section" aria-labelledby="cb-practice-head">
          <div className="cb-wrap">
            <header className="cb-sec-head">
              <span className="cb-sec-num">§ 1</span>
              <h2 id="cb-practice-head">Practice areas</h2>
              <p className="cb-sec-deck">An index of the matters we take on. The notes in the margin say what to do first.</p>
            </header>

            <ol className="cb-index">
              {PRACTICE_AREAS.map((a, i) => {
                const mark = String.fromCharCode(97 + i);
                return (
                  <li key={a.key} className="cb-entry">
                    <div className="cb-entry-num" aria-hidden="true">
                      § {a.num}
                    </div>
                    <div className="cb-entry-body">
                      <h3>
                        <span className="cb-vh">Section {a.num}: </span>
                        {a.label}
                        <sup className="cb-entry-ref" aria-hidden="true">
                          {mark}
                        </sup>
                      </h3>
                      <p className="cb-entry-sum">{a.summary}</p>
                      <p className="cb-entry-covers">
                        <span>Covers</span> {a.covers}
                      </p>
                      <button type="button" className="cb-entry-go" onClick={() => startWith(a.key)}>
                        Start a request about {a.label.toLowerCase()}
                        <svg aria-hidden="true" viewBox="0 0 20 10" width="18" height="9" fill="none" stroke="currentColor" strokeWidth="1.4">
                          <path d="M0 5h18M14 1l4 4-4 4" />
                        </svg>
                      </button>
                    </div>
                    <p className="cb-entry-note">
                      <span className="cb-note-ref" aria-hidden="true">
                        {mark}
                      </span>
                      <span className="cb-vh">First step: </span>
                      {a.note}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* § 2 HOW IT WORKS */}
        <section id="how" className="cb-section cb-how" aria-labelledby="cb-how-head">
          <div className="cb-wrap cb-how-grid">
            <div className="cb-how-text">
              <header className="cb-sec-head">
                <span className="cb-sec-num">§ 2</span>
                <h2 id="cb-how-head">How it works</h2>
              </header>
              <div className="cb-columns cb-columns-wide">
                <h3 className="cb-run-head">First, the request.</h3>
                <p>
                  You choose a practice area and write a short note. Leave out private details. We only need enough to know
                  who should call you.
                </p>
                <h3 className="cb-run-head">Then, a call back.</h3>
                <p>
                  An attorney calls at the time you picked. The first call is short. We ask a few questions, then tell you
                  honestly whether we can help.
                </p>
                <h3 className="cb-run-head">Then, a consultation.</h3>
                <p>
                  If it is a fit, we book a proper sit-down, in the office or by video. We tell you what to bring, and what it
                  costs, before you agree to anything.
                </p>
                <h3 className="cb-run-head">Only then, an agreement.</h3>
                <p>
                  You become a client when we both sign an engagement letter that spells out the work and the fee. Until then,
                  you owe us nothing.
                  <sup>
                    <a href="#fn-2" id="fnref-2" aria-label="Note 2">
                      2
                    </a>
                  </sup>
                </p>
              </div>

              {/* Pull quote placeholder: never invent one */}
              <figure className="cb-quote-slot">
                <span className="cb-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>Add a real client quote here</blockquote>
                <figcaption>
                  Use a client’s own words, with written permission. Your state’s advertising rules may require a disclaimer
                  beside it. {/* EDIT: or delete this block */}
                </figcaption>
              </figure>
            </div>

            <figure className="cb-how-fig">
              <Photo
                name="attorney-hands.webp"
                alt="An attorney's hands reviewing a printed page with a navy fountain pen at a wooden desk"
                width={1024}
                height={1024}
                loading="lazy"
              />
              <figcaption>Every request is read by an attorney before we call. {/* EDIT: caption */}</figcaption>
            </figure>
          </div>
        </section>

        {/* § 3 REQUEST A CONSULTATION */}
        <section id="consult" className="cb-section cb-consult" aria-labelledby="cb-consult-head">
          <div className="cb-wrap cb-consult-grid">
            <div className="cb-consult-intro">
              <header className="cb-sec-head">
                <span className="cb-sec-num">§ 3</span>
                <h2 id="cb-consult-head">Request a consultation</h2>
              </header>
              <p className="cb-consult-lede">Three short steps. It takes about two minutes, and works fine on a phone.</p>
              <ul className="cb-margin-list">
                <li>
                  <span className="cb-mn-mark">i.</span> Pick the area closest to your question. We will reroute it if needed.
                </li>
                <li>
                  <span className="cb-mn-mark">ii.</span> A date matters more than detail. Court dates and closings set the
                  order of our calls.
                </li>
                <li>
                  <span className="cb-mn-mark">iii.</span> Rather talk now? Call <a href={BRAND.phoneHref}>{BRAND.phone}</a>.
                </li>
              </ul>
            </div>
            <div className="cb-consult-form">
              <ConsultForm area={area} onArea={setArea} />
            </div>
          </div>
        </section>

        {/* § 4 THE OFFICE */}
        <section id="office" className="cb-section cb-office" aria-labelledby="cb-office-head">
          <div className="cb-wrap cb-office-grid">
            <figure className="cb-office-fig">
              <div className="cb-photo-frame">
                <Photo
                  name="brownstone-window.webp"
                  alt="Morning view from an office window onto a tree-lined Brooklyn street of brownstones"
                  width={1024}
                  height={1536}
                  loading="lazy"
                />
                <span className="cb-annot cb-annot-office" aria-hidden="true">
                  <span>our street most mornings</span>
                  <svg viewBox="0 0 90 50" width="90" height="50" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M6 6c18 2 40 12 60 30" />
                    <path d="M56 38l11 1-2-11" />
                  </svg>
                </span>
              </div>
            </figure>
            <div className="cb-office-text">
              <header className="cb-sec-head">
                <span className="cb-sec-num">§ 4</span>
                <h2 id="cb-office-head">The office</h2>
              </header>
              <dl className="cb-facts">
                <div>
                  <dt>Address</dt>
                  <dd>{BRAND.address}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{BRAND.hours}</dd>
                </div>
                <div>
                  <dt>Telephone</dt>
                  <dd>
                    <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd className="cb-ph-inline">Add the languages your staff speak</dd>
                </div>
              </dl>

              <h3 className="cb-sub">The attorneys</h3>
              <div className="cb-people">
                {/* EDIT: one block per attorney. Use real names, admissions and photos only. */}
                <div className="cb-person-slot">
                  <span>Add attorney name, photo and bar admission here</span>
                </div>
                <div className="cb-person-slot">
                  <span>Add attorney name, photo and bar admission here</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footnotes */}
        <section className="cb-wrap cb-notes" aria-labelledby="cb-notes-head">
          <h2 id="cb-notes-head" className="cb-notes-head">
            Notes
          </h2>
          <ol>
            <li id="fn-1">
              Referrals are a courtesy. We do not receive a fee for them. {/* EDIT */}
              <a href="#fnref-1" aria-label="Back to note 1 in the text">
                ↩
              </a>
            </li>
            <li id="fn-2">
              Information on this site is general and is not legal advice for your situation. Reading it, or sending a request,
              does not create an attorney-client relationship.{" "}
              <a href="#fnref-2" aria-label="Back to note 2 in the text">
                ↩
              </a>
            </li>
          </ol>
        </section>
      </main>

      <footer className="cb-footer">
        <div className="cb-wrap">
          <div className="cb-double-rule" aria-hidden="true" />
          <div className="cb-foot-grid">
            <p className="cb-foot-name">
              Carrow <span className="cb-amp">&amp;</span> Bell
              <span>Attorneys at Law · Brooklyn</span>
            </p>
            <div className="cb-disclaimer">
              {/* EDIT: Attorney advertising disclaimer. Placeholder text: have your attorney confirm the wording your state requires. */}
              <p className="cb-disclaimer-label">Attorney advertising</p>
              <p>
                Placeholder disclaimer. Prior results do not guarantee a similar outcome. This website is for general
                information and is not legal advice. Contacting us does not create an attorney-client relationship. Please do
                not send confidential information until we have agreed to represent you. Attorney responsible for this
                website: <span className="cb-ph-inline">add name and office address</span>.
              </p>
            </div>
            <ul className="cb-foot-links">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <a className="cb-staff" href="/dashboard">
                  Staff
                </a>
              </li>
            </ul>
          </div>
          <p className="cb-colophon">
            © {BRAND.name}. Set in Libre Caslon and IBM Plex Sans.
          </p>
        </div>
      </footer>
    </div>
  );
}
