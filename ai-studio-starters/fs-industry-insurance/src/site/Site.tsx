// Bramble & Co. Insurance Agency — public site, set like a policy document.
import { useEffect, useState } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { COVERAGES } from "./coverage";
import ReviewForm from "./ReviewForm";
import { SealMark, StampDefs } from "./Stamps";
import "./theme.css";
import "./site.css";

const NAV = [
  { href: "#how", num: "2", label: "How a review works" },
  { href: "#schedule", num: "3", label: "Schedule of coverage" },
  { href: "#about", num: "5", label: "About us" },
];

// EDIT: the last column of the schedule. Who tends to need each line.
const WHO: Record<string, string> = {
  "general-liability": "Almost every business that meets the public. Most landlords ask for it.",
  property: "Anyone with a lease, a kitchen or equipment they could not replace overnight.",
  "workers-comp": "Every New York business with employees, part-time staff included.",
  "commercial-auto": "Caterers, florists, contractors and anyone who delivers.",
  "professional-liability": "Bookkeepers, designers, consultants and other advice-based work.",
  cyber: "Any business that takes cards or keeps client files on a laptop.",
};

const tel = (p: string) => `tel:${p.replace(/\D/g, "")}`;

export default function Site() {
  const [menu, setMenu] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const folio = (n: number, title: string) => (
    <div className="bc-folio" aria-hidden="true">
      <span>
        {BRAND.shortName} · {title}
      </span>
      <span>Page {n} of 5</span>
    </div>
  );

  return (
    <div className="site-bc">
      <StampDefs />
      <a className="bc-skip" href="#request">
        Skip to the request form
      </a>

      {/* Document header band */}
      <header className="bc-band">
        <div className="bc-band-inner">
          <a className="bc-mark" href="#top" aria-label={`${BRAND.name}, back to top`}>
            <SealMark size={36} tilt={-8} />
            <span className="bc-mark-name">
              {/* EDIT: business name lives in src/brand.ts */}
              <strong>{BRAND.shortName}</strong>
              <span>Insurance Agency · Brooklyn</span>
            </span>
          </a>
          <button className="bc-menu-btn" aria-expanded={menu} aria-controls="bc-nav" onClick={() => setMenu((m) => !m)}>
            {menu ? "Close" : "Menu"}
          </button>
          <nav id="bc-nav" className={menu ? "bc-nav is-open" : "bc-nav"} aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)}>
                <span className="bc-nav-num">{n.num}</span>
                {n.label}
              </a>
            ))}
            <a className="bc-nav-cta" href="#request" onClick={() => setMenu(false)}>
              Request a review
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* 1 · Declarations (hero) */}
        <section className="bc-sheet bc-hero" aria-labelledby="bc-h1">
          <div className="bc-hero-text">
            <p className="bc-clause-head">
              <span className="bc-num">1</span> Declarations
            </p>
            {/* EDIT: headline and opening paragraph */}
            <h1 id="bc-h1">Before your policy renews, let's read it together.</h1>
            <p className="bc-lede">
              We are an independent insurance agency in Brooklyn. We sit down with small business owners and read what they
              already pay for. Then we tell you, in plain words, what is missing and what you could drop.
            </p>
            <div className="bc-hero-actions">
              <a className="bc-btn" href="#request">
                Request a coverage review
              </a>
              <p className="bc-hero-call">
                Or call <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
                <br />
                {BRAND.hours}
              </p>
            </div>
            <dl className="bc-decl">
              <div>
                <dt>Cost of a review</dt>
                <dd>Nothing</dd>
              </div>
              <div>
                <dt>Time on the phone</dt>
                <dd>About twenty minutes</dd>
              </div>
              <div>
                <dt>Bring if you can</dt>
                <dd>Your declarations page</dd>
              </div>
            </dl>
          </div>
          <figure className="bc-hero-photo">
            <Photo
              name="hero-bakery.webp"
              alt="A bakery owner in a plum apron sets round sourdough loaves on wooden shelves in early morning light."
              width={1024}
              height={1536}
              fetchPriority="high"
            />
            {/* Signature: a margin note in the agent's hand. EDIT the wording to suit. */}
            <figcaption className="bc-note">
              <svg className="bc-note-arrow" viewBox="0 0 80 60" aria-hidden="true">
                <path d="M74 6 C58 10 40 22 30 40 C26 47 22 52 14 55" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M22 54 L13 56 L17 47" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Bakery, six on staff. Renews in March. Ask about spoilage cover for the walk-in.
            </figcaption>
          </figure>
          {folio(1, "Declarations")}
        </section>

        {/* 2 · How a review works: numbered clauses */}
        <section id="how" className="bc-sheet bc-terms" aria-labelledby="bc-how">
          <div className="bc-section-head">
            <p className="bc-clause-head">
              <span className="bc-num">2</span> Terms of a review
            </p>
            <h2 id="bc-how">How a coverage review works</h2>
          </div>
          <div className="bc-terms-grid">
            <ol className="bc-clauses">
              <li>
                <span className="bc-cnum">2.1</span>
                <div>
                  <h3>You tell us about the business.</h3>
                  <p>Two short pages on this site. Guesses are fine. Most people are not sure what they have, and that is why they ask.</p>
                </div>
              </li>
              <li>
                <span className="bc-cnum">2.2</span>
                <div>
                  <h3>We call you back at the time you picked.</h3>
                  <p>Usually within one business day. The call takes about twenty minutes, and you can take it from behind the counter.</p>
                </div>
              </li>
              <li>
                <span className="bc-cnum">2.3</span>
                <div>
                  <h3>We read your current policy with you.</h3>
                  <p>Send the declarations page, or just tell us your carrier. We look for gaps, and for things you are paying for twice.</p>
                </div>
              </li>
              <li>
                <span className="bc-cnum">2.4</span>
                <div>
                  <h3>You decide what happens next.</h3>
                  <p>
                    If what you have is right, we say so and leave it alone. If we can do better, we quote it. Either way we note
                    your renewal month and call two months before it comes around.
                  </p>
                </div>
              </li>
            </ol>
            <figure className="bc-terms-photo">
              <Photo
                name="agent-desk.webp"
                alt="An open plum binder with blank pages, a fountain pen, a cup of tea and a trailing plant on a wooden desk."
                width={1536}
                height={1024}
                loading="lazy"
              />
              <figcaption>Every review ends with a written summary you can keep in the binder, or the drawer.</figcaption>
            </figure>
          </div>
          {folio(2, "Terms of a review")}
        </section>

        {/* 3 · Schedule of coverage */}
        <section id="schedule" className="bc-sheet bc-schedule" aria-labelledby="bc-sched">
          <div className="bc-section-head bc-section-head-split">
            <div>
              <p className="bc-clause-head">
                <span className="bc-num">3</span> Schedule of coverage
              </p>
              <h2 id="bc-sched">The lines we review for small businesses</h2>
            </div>
            <p className="bc-section-note">
              You probably do not need all of these. The review is how we find out which ones matter for the way you work.
            </p>
          </div>
          <div className="bc-table-wrap">
            <table className="bc-table">
              <caption className="bc-sr">Coverage lines, the question each answers, and who usually needs it</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Coverage</th>
                  <th scope="col">The question it answers</th>
                  <th scope="col">Often needed by</th>
                </tr>
              </thead>
              <tbody>
                {COVERAGES.map((c, i) => (
                  <tr key={c.id}>
                    <td className="bc-td-num">3.{i + 1}</td>
                    <th scope="row">{c.label}</th>
                    <td>{c.note}</td>
                    <td className="bc-td-who">{WHO[c.id]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="bc-schedule-foot">
            Also on request: liquor liability, commercial umbrella, bonds and event cover. Ask on the call.
          </p>
          {folio(3, "Schedule of coverage")}
        </section>

        {/* 4 · Request */}
        <section id="request" className="bc-sheet bc-request" aria-labelledby="bc-req">
          <div className="bc-request-side">
            <p className="bc-clause-head">
              <span className="bc-num">4</span> Request
            </p>
            <h2 id="bc-req">Ask for a coverage review</h2>
            <p>Two short pages. We read them before we call, so the call is about your business and not about filling in forms.</p>
            <ul className="bc-side-list">
              <li>There is no cost and no obligation to switch.</li>
              <li>If the policy you have is right, we tell you.</li>
              <li>We never pass your details to anyone else.</li>
            </ul>
            <p className="bc-side-call">
              Rather talk now?
              <br />
              <a href={tel(BRAND.phone)}>{BRAND.phone}</a>
            </p>
          </div>
          <ReviewForm />
          {folio(4, "Request")}
        </section>

        {/* 5 · About */}
        <section id="about" className="bc-sheet bc-about" aria-labelledby="bc-about">
          <figure className="bc-about-photo">
            <Photo
              name="coffee-review.webp"
              alt="Two women talk over coffee at a small round table; one takes notes while the other explains with her hands."
              width={1024}
              height={1024}
              loading="lazy"
            />
          </figure>
          <div className="bc-about-text">
            <p className="bc-clause-head">
              <span className="bc-num">5</span> About the agency
            </p>
            <h2 id="bc-about">A small agency that picks up the phone</h2>
            {/* EDIT: replace with the agency's own story */}
            <p>
              We work with businesses on our own blocks: the bakery that opens at six, the daycare on the second floor, the
              bookkeeper who works from her front room. Being independent means we can show you policies from more than one
              carrier and say honestly which one fits.
            </p>
            <p>When something goes wrong, you call us. We stay on it with the carrier until it is settled.</p>
            {/* EDIT: placeholders. Fill with real material only. */}
            <div className="bc-placeholder">Add a real client quote here, with their permission.</div>
            <div className="bc-placeholder">Add the carriers your agency is appointed with.</div>
          </div>
          {folio(5, "About the agency")}
        </section>
      </main>

      <footer className="bc-footer">
        <div className="bc-footer-inner">
          <div className="bc-footer-brand">
            <SealMark size={56} tilt={6} />
            <p>
              <strong>{BRAND.name}</strong>
              <br />
              {BRAND.address}
            </p>
          </div>
          <dl className="bc-footer-facts">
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
          <div className="bc-footer-legal">
            {/* EDIT: your New York agency license number goes here */}
            <span className="bc-placeholder bc-placeholder-inline">Add your New York agency license number</span>
            <p>Coverage is subject to the terms of each policy. A review is general guidance, not a quote or a binder.</p>
          </div>
          <div className="bc-footer-end">
            <span>
              © {year} {BRAND.name}
            </span>
            <span className="bc-endmark">End of document</span>
            <a className="bc-staff" href="/dashboard">
              Staff
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
