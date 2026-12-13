// Penrose & Hart Accounting: the public site, organized around a year-at-a-glance wall calendar.
// /?season=book opens the "Book your next tax season" view for past tax clients.
import { useEffect, useState } from "react";
import "./theme.css";
import "./site.css";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { ConsultationForm, SeasonForm } from "./Forms";
import { Ring, Tick } from "./marks";
import {
  KEY_DATES,
  MONTHS,
  MONTH_NOTES,
  calendarYear,
  datesIn,
  monthWeeks,
  shownDay,
} from "./calendar";

/* EDIT: services, laid out across the year. `months` are 0 (January) to 11 (December).
   `any: true` draws a dotted line: the service can start in any month. */
const SERVICES: { name: string; detail: string; when: string; months?: number[]; any?: boolean }[] =
  [
    {
      name: "Monthly bookkeeping",
      detail:
        "Accounts reconciled and every transaction sorted, with a profit and loss you can read.",
      when: "Every month",
      months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    },
    {
      name: "Catch-up bookkeeping",
      detail:
        "We rebuild the months you missed from statements and receipts, then keep you current.",
      when: "Starts any month",
      any: true,
    },
    {
      name: "Payroll",
      detail: "Pay runs, direct deposit, payroll tax filings and year-end W-2s.",
      when: "Every pay period",
      months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    },
    {
      name: "New York sales tax",
      detail: "We track what you collect and file each quarterly return.",
      when: "Quarterly",
      months: [2, 5, 8, 11],
    },
    {
      name: "Business tax returns",
      detail:
        "Sole proprietor, partnership, S-corp and LLC returns, prepared from books we already keep.",
      when: "January to March",
      months: [0, 1, 2],
    },
    {
      name: "Personal tax returns",
      detail:
        "Federal, New York State and City. The owner's return often sits right next to the business one.",
      when: "January to April",
      months: [0, 1, 2, 3],
    },
    {
      name: "Year-end planning",
      detail: "A call before December closes, so the new year starts with no surprises.",
      when: "November and December",
      months: [10, 11],
    },
  ];

/* EDIT: how a consultation goes. */
const STEPS = [
  {
    day: "Today",
    what: "You tell us where the books stand",
    detail: "The short form below. Rough answers are fine, and a shoebox counts.",
  },
  {
    day: "Next business day",
    what: "We call you",
    detail: "Someone from our office calls at the time you picked.",
  },
  {
    day: "That week",
    what: "A thirty-minute consultation",
    detail: "We look at a statement or two together and ask plain questions.",
  },
  {
    day: "Within a week",
    what: "A written plan and a flat monthly price",
    detail: "What we fix first, what it costs, and the month you're caught up.",
  },
];

const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;
const SHORT = MONTHS.map((m) => m.slice(0, 3));
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function Logo() {
  return (
    <a href="#top" className="ph-logo" aria-label={`${BRAND.name}, back to top`}>
      {/* EDIT: business name */}
      <span className="ph-logo-name">
        Penrose <em>&amp;</em> Hart
      </span>
      <span className="ph-logo-sub">Accounting · Brooklyn</span>
    </a>
  );
}

function Header({ onSeason }: { onSeason: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="ph-header">
      <div className="ph-wrap ph-header-inner">
        <Logo />
        <button
          type="button"
          className="ph-menu-btn"
          aria-expanded={open}
          aria-controls="ph-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="ph-nav" className={`ph-nav${open ? " is-open" : ""}`} aria-label="Main">
          <a href="#year" onClick={close}>
            The year
          </a>
          <a href="#services" onClick={close}>
            Services
          </a>
          <a href="#how" onClick={close}>
            How it works
          </a>
          <button
            type="button"
            className="ph-nav-link"
            onClick={() => {
              close();
              onSeason();
            }}
          >
            Past clients
          </button>
          <a href="#consultation" className="ph-btn ph-btn-small" onClick={close}>
            Request a consultation
          </a>
        </nav>
      </div>
    </header>
  );
}

/** The next circled date from today. Rendered after mount so server and browser agree. */
function NextDate() {
  const [next, setNext] = useState<{ label: string; date: string } | null>(null);
  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const all = [now.getFullYear(), now.getFullYear() + 1].flatMap((y) =>
      KEY_DATES.map((k) => ({ label: k.label, d: shownDay(y, k) })),
    );
    const n = all.filter((x) => x.d >= now).sort((a, b) => a.d.getTime() - b.d.getTime())[0];
    if (n)
      setNext({
        label: n.label,
        date: n.d.toLocaleDateString("en-US", { month: "long", day: "numeric" }),
      });
  }, []);
  return (
    <p className="ph-next" aria-live="polite">
      <span className="ph-next-label">Next date on our calendar</span>
      {next ? (
        <span className="ph-next-value">
          <Ring className="is-small">{next.date}</Ring>
          <span>{next.label}</span>
        </span>
      ) : (
        <span className="ph-next-value">&nbsp;</span>
      )}
    </p>
  );
}

/* ---------- Signature: the year at a glance ---------- */

function MonthSheet({ year, month }: { year: number; month: number }) {
  const dates = datesIn(year, month);
  const circled = new Set(dates.map((d) => d.shown.getDate()));
  return (
    <li className={`ph-month${dates.length ? " has-dates" : ""}`}>
      <h3 className="ph-month-name">
        {MONTHS[month]}
        <span className="ph-month-no" aria-hidden="true">
          {String(month + 1).padStart(2, "0")}
        </span>
      </h3>
      <div className="ph-days" aria-hidden="true">
        {WEEKDAYS.map((w, i) => (
          <span key={`h${i}`} className={`ph-day-head${i === 0 || i === 6 ? " is-weekend" : ""}`}>
            {w}
          </span>
        ))}
        {monthWeeks(year, month)
          .flat()
          .map((d, i) => (
            <span key={i} className={`ph-day${i % 7 === 0 || i % 7 === 6 ? " is-weekend" : ""}`}>
              {d && circled.has(d) ? <Ring className="is-day">{d}</Ring> : d}
            </span>
          ))}
      </div>
      {dates.length ? (
        <ul className="ph-month-dates">
          {dates.map((d) => (
            <li key={d.label + d.shown.getDate()}>
              <span className="ph-month-date">
                <span className="ph-sr">{MONTHS[month]} </span>
                {d.shown.getDate()}
              </span>
              <span>
                {d.label}
                <span className="ph-month-who">{d.who}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="ph-month-note">{MONTH_NOTES[month]}</p>
    </li>
  );
}

function YearCalendar() {
  const [year] = useState(() => calendarYear());
  return (
    <section className="ph-year" id="year" aria-labelledby="year-title">
      <div className="ph-wrap">
        <header className="ph-year-head">
          <div>
            <p className="ph-tab">The year at a glance</p>
            <h2 id="year-title" className="ph-h2">
              Every date that matters, circled before it arrives.
            </h2>
          </div>
          <p className="ph-year-number" aria-label={`Calendar year ${year}`}>
            {year}
          </p>
        </header>
        <div className="ph-year-legend">
          <span className="ph-legend-key">
            <Ring className="is-day">15</Ring>
            <span>A date we track for you</span>
          </span>
          <p>
            Typical federal and New York dates. A date that lands on a weekend moves to the Monday,
            and a holiday can move it again. We confirm your dates by email each January.
          </p>
        </div>
        <ol className="ph-months">
          {MONTHS.map((_, m) => (
            <MonthSheet key={m} year={year} month={m} />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Services across the year ---------- */

function YearPlanner() {
  return (
    <section className="ph-section ph-planner" id="services" aria-labelledby="services-title">
      <div className="ph-wrap">
        <header className="ph-split-head">
          <div>
            <p className="ph-tab">Services</p>
            <h2 id="services-title" className="ph-h2">
              What we keep for you, month by month.
            </h2>
          </div>
          <p className="ph-split-copy">
            Most clients start with catch-up work and stay for the monthly books. Tax season is
            easier when the same people kept the books all year.
          </p>
        </header>

        <div className="ph-plan" role="table" aria-label="Services across the year">
          <div className="ph-plan-row ph-plan-cols" role="row">
            <span role="columnheader" className="ph-plan-label-head">
              Service
            </span>
            {SHORT.map((m, i) => (
              <span key={m} role="columnheader" className="ph-plan-month" aria-label={MONTHS[i]}>
                <span aria-hidden="true">{m}</span>
              </span>
            ))}
          </div>
          {SERVICES.map((s) => (
            <div key={s.name} className="ph-plan-row" role="row">
              <span role="rowheader" className="ph-plan-label">
                <strong>{s.name}</strong>
                <span className="ph-plan-detail">{s.detail}</span>
                <span className="ph-plan-when">{s.when}</span>
              </span>
              {s.any ? (
                <span role="cell" className="ph-plan-any">
                  <span className="ph-sr">{s.when}</span>
                </span>
              ) : (
                MONTHS.map((m, i) => {
                  const on = s.months?.includes(i) ?? false;
                  return (
                    <span key={m} role="cell" className={`ph-plan-cell${on ? " is-on" : ""}`}>
                      <span className="ph-sr">
                        {m}: {on ? "yes" : "no"}
                      </span>
                    </span>
                  );
                })
              )}
            </div>
          ))}
        </div>
        {/* EDIT: replace with your real pricing note, or remove. */}
        <p className="ph-plan-foot">Flat monthly pricing, quoted after the consultation.</p>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="ph-footer">
      <div className="ph-wrap ph-footer-grid">
        <div>
          <p className="ph-footer-name">{BRAND.name}</p>
          <p className="ph-footer-line">
            Bookkeeping, payroll and tax returns for Brooklyn business owners.
          </p>
        </div>
        {/* EDIT: real contact details live in src/brand.ts */}
        <dl className="ph-footer-contact">
          <div>
            <dt>Call</dt>
            <dd>
              <a href={telHref}>{BRAND.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </dd>
          </div>
          <div>
            <dt>Office</dt>
            <dd>{BRAND.address}</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>{BRAND.hours}</dd>
          </div>
        </dl>
      </div>
      <div className="ph-wrap ph-footer-base">
        <span>
          © {new Date().getFullYear()} {BRAND.name}
        </span>
        <a href="/dashboard" className="ph-staff">
          Staff
        </a>
      </div>
    </footer>
  );
}

/* ---------- Past clients view ---------- */

function SeasonView({ onLeave }: { onLeave: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <section className="ph-season" aria-labelledby="season-title">
        <div className="ph-wrap ph-season-grid">
          <div className="ph-season-copy">
            <p className="ph-tab">For people who filed with us before</p>
            <h1 id="season-title" className="ph-display" tabIndex={-1}>
              Book your next <em>tax season</em>.
            </h1>
            <p className="ph-lede">
              Welcome back. Pick the month that suits you and we&rsquo;ll hold your spot. Early
              appointments fill first, and an early start makes April calmer for both of us.
            </p>
            <figure className="ph-season-photo">
              <Photo
                name="morning-desk.webp"
                alt="A quiet office desk by a window with teal and cream file folders, a coral mug and a trailing plant"
                width={1024}
                height={1024}
              />
            </figure>
            <button type="button" className="ph-btn-text" onClick={onLeave}>
              New here? See everything we do
            </button>
          </div>
          <div className="ph-season-form">
            <SeasonForm />
          </div>
        </div>
      </section>
      <YearCalendar />
    </>
  );
}

/* ---------- Page ---------- */

export default function Site() {
  const [season, setSeason] = useState(false);

  useEffect(() => {
    const read = () =>
      setSeason(new URLSearchParams(window.location.search).get("season") === "book");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const openSeason = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("season", "book");
    url.hash = "";
    window.history.pushState({}, "", url);
    setSeason(true);
  };
  const leaveSeason = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("season");
    window.history.pushState({}, "", url);
    setSeason(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="ph-theme ph-site" id="top">
      <a href={season ? "#season-title" : "#main"} className="ph-skip">
        Skip to content
      </a>
      <Header onSeason={openSeason} />
      <main id="main">
        {season ? (
          <SeasonView onLeave={leaveSeason} />
        ) : (
          <>
            {/* ---------- Hero ---------- */}
            <section className="ph-hero" aria-labelledby="hero-title">
              <div className="ph-wrap ph-hero-grid">
                <div className="ph-hero-copy">
                  <p className="ph-tab">Accounting for Brooklyn business owners</p>
                  {/* EDIT: headline */}
                  <h1 id="hero-title" className="ph-display">
                    Your whole year, already on <em>our calendar</em>.
                  </h1>
                  <p className="ph-lede">
                    We keep your books current every month, so tax deadlines arrive as dates we
                    planned for. Tell us where your books stand today and we&rsquo;ll call you with
                    a plan.
                  </p>
                  <div className="ph-hero-actions">
                    <a href="#consultation" className="ph-btn">
                      Request a bookkeeping consultation
                    </a>
                    <button type="button" className="ph-btn-text" onClick={openSeason}>
                      Filed with us before? Book next season
                    </button>
                  </div>
                  <NextDate />
                </div>
                <figure className="ph-hero-photo">
                  <Photo
                    name="hero-two-women-table.webp"
                    alt="A bookkeeper in a teal sweater walks a flower shop owner through a folder at a table in a mint green office"
                    width={1024}
                    height={1536}
                    fetchPriority="high"
                  />
                </figure>
              </div>
            </section>

            <YearCalendar />

            <YearPlanner />

            {/* ---------- How it works ---------- */}
            <section className="ph-section ph-how" id="how" aria-labelledby="how-title">
              <div className="ph-wrap ph-how-grid">
                <div className="ph-how-side">
                  <p className="ph-tab">How it works</p>
                  <h2 id="how-title" className="ph-h2">
                    How a consultation goes.
                  </h2>
                  {/* EDIT: change if your consultation is paid. */}
                  <p className="ph-how-free">
                    The consultation is free, and there&rsquo;s nothing to prepare.
                  </p>
                  <figure className="ph-how-photo">
                    <Photo
                      name="receipt-tape.webp"
                      alt="A curl of blank adding-machine tape on mint paper beside a coral pencil and a teal notebook"
                      width={1536}
                      height={1024}
                      loading="lazy"
                    />
                  </figure>
                </div>
                <ol className="ph-days-list">
                  {STEPS.map((s) => (
                    <li key={s.what}>
                      <span className="ph-days-when">{s.day}</span>
                      <span className="ph-days-body">
                        <strong>{s.what}</strong>
                        <span>{s.detail}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ---------- Placeholders for real proof ---------- */}
            <section className="ph-section ph-proof" aria-label="Client words and credentials">
              <div className="ph-wrap ph-proof-grid">
                {/* EDIT: replace with a real client quote, with their permission. Never invent one. */}
                <div className="ph-placeholder ph-placeholder-wide">
                  <p className="ph-placeholder-label">Add a real client quote here</p>
                  <p>
                    A sentence or two from a client, in their own words, with their first name and
                    business.
                  </p>
                </div>
                {/* EDIT: list only credentials you actually hold. */}
                <div className="ph-placeholder">
                  <p className="ph-placeholder-label">Add your real credentials here</p>
                  <p>Your enrolled agent or CPA status and your memberships. Only what you hold.</p>
                </div>
              </div>
            </section>

            {/* ---------- Consultation request ---------- */}
            <section
              className="ph-section ph-consult"
              id="consultation"
              aria-labelledby="consult-title"
            >
              <div className="ph-wrap">
                <header className="ph-split-head">
                  <div>
                    <p className="ph-tab">New clients</p>
                    <h2 id="consult-title" className="ph-h2">
                      Request a bookkeeping consultation.
                    </h2>
                  </div>
                  <div className="ph-split-copy">
                    <p>
                      Five quick answers about your books, then where to reach you. Your answers
                      print on the tape as you go, so you can see what we&rsquo;ll read before we
                      call.
                    </p>
                    <p className="ph-consult-alt">
                      Rather talk now? Call <a href={telHref}>{BRAND.phone}</a>.
                    </p>
                  </div>
                </header>
                <ConsultationForm />
              </div>
            </section>

            {/* ---------- Past clients ---------- */}
            <section className="ph-returning" aria-labelledby="returning-title">
              <div className="ph-wrap ph-returning-grid">
                <div>
                  <h2 id="returning-title" className="ph-h2">
                    Filed with us last year?
                  </h2>
                  <p>
                    Hold your spot for next season before the calendar fills. It takes a minute, and
                    we&rsquo;ll email your document checklist once you&rsquo;re booked.
                  </p>
                </div>
                <ul className="ph-returning-months" aria-label="Appointment months">
                  {["Jan", "Feb", "Mar", "Apr"].map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <button type="button" className="ph-btn ph-btn-light" onClick={openSeason}>
                  <Tick /> Book my next tax season
                </button>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
