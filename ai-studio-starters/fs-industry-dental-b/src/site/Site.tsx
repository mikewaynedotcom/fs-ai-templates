import { useEffect, useRef, useState } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { SERVICES, serviceById, type Service } from "./services";
import { AppointmentCard } from "./AppointmentCard";
import "./theme.css";
import "./site.css";

/* Hollis Dental Studio. One page for the home view, and one page per service
   (#service-whitening, #service-aligners ...). Each service page ends with the
   perforated appointment card that holds the callback form. */

const serviceFromHash = (hash: string) => {
  const m = hash.match(/^#service-(.+)$/);
  return m ? (serviceById(m[1]) ?? null) : null;
};

function useHashView() {
  // `hash` is read on the client only (no window during server render).
  const [hash, setHash] = useState("");
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const read = () => {
      setHash(location.hash);
      setTick((t) => t + 1);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const svc = serviceFromHash(hash);
  // Runs after the matching view has rendered: top of a service page, or the home anchor.
  useEffect(() => {
    if (!tick) return;
    if (svc) window.scrollTo({ top: 0 });
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [tick, hash, svc]);
  return svc;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const links = [
    ["#services", "Services"],
    ["#first-visit", "First visit"],
    ["#questions", "Insurance"],
    ["#visit", "Visit us"],
  ];
  return (
    <header className="hd">
      <div className="frame hd-in">
        <a href="#top" className="wordmark" aria-label={`${BRAND.name}, home`}>
          {/* EDIT: wordmark */}
          <span className="wm-name">{BRAND.shortName}</span>
          <span className="wm-sub">Dental Studio</span>
        </a>
        <button
          type="button"
          className="hd-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={`hd-nav ${open ? "is-open" : ""}`} aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="hd-phone" href={BRAND.phoneHref}>
            {BRAND.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ---------- Home view ---------- */

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="frame">
        {/* EDIT: neighborhood line */}
        <p className="kicker">A small dental studio in Brooklyn</p>
        <h1 id="hero-h" className="hero-h">
          Quiet, careful dentistry on a Brooklyn side street.
        </h1>
        <div className="hero-under">
          <p className="hero-lede">
            We see fewer patients each day, so every visit has room to breathe. Choose the care you
            need, leave your number, and we call you back to book.
          </p>
          <a className="btn-solid" href="#services">
            Choose a service
          </a>
        </div>
      </div>
      <div className="frame hero-photo-wrap">
        <figure className="hero-photo">
          <Photo
            name="waiting-nook.webp"
            alt="A woman with short gray hair sits on an oak bench with a cup of tea, looking out a tall window in a calm, pale room"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
        </figure>
        <aside className="hero-panel" aria-label="Opening hours">
          <p className="panel-kicker">This week</p>
          <ul>
            {BRAND.hours.map(([d, h]) => (
              <li key={d}>
                <span>{d}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function ServiceIndex() {
  return (
    <section className="svc-index" id="services" aria-labelledby="services-h">
      <div className="frame">
        <div className="sec-intro">
          <p className="kicker">Services</p>
          <h2 id="services-h" className="h2">
            Five ways we can help. Each one has its own page and its own callback card.
          </h2>
        </div>
        <ol className="svc-list">
          {SERVICES.map((s, i) => (
            <li key={s.id} className={s.urgent ? "is-urgent" : ""}>
              <a href={`#service-${s.id}`} className="svc-row">
                <span className="svc-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="svc-name">{s.label}</span>
                <span className="svc-lede">{s.lede}</span>
                <span className="svc-go">{s.urgent ? "Same-day help" : "Open the page"}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="svc-call">
          In pain right now? Please call <a href={BRAND.phoneHref}>{BRAND.phone}</a> before you fill
          in a form.
        </p>
      </div>
    </section>
  );
}

// EDIT: the first-visit steps.
const STEPS: [string, string][] = [
  [
    "We call you back",
    "A real person from our front desk, at the time you picked. We check your insurance while we're on the phone.",
  ],
  [
    "We sit down and talk",
    "Before anyone looks at your teeth, we ask what has been bothering you and what worries you.",
  ],
  [
    "A gentle look",
    "Photos and an exam, with X-rays only if they are due. We say what we're doing before we do it.",
  ],
  [
    "A plan in plain words",
    "What we saw, what can wait, what can't, and what each part costs. You take it home and decide.",
  ],
];

function FirstVisit() {
  return (
    <section className="first" id="first-visit" aria-labelledby="fv-h">
      <div className="frame first-grid">
        <div className="first-head">
          <p className="kicker">Your first visit</p>
          <h2 id="fv-h" className="h2">
            Here is what happens, step by step.
          </h2>
          <p className="first-aside">You can pause at any point. Raise a hand and we stop.</p>
        </div>
        <ol className="first-steps">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="first-n" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio" aria-labelledby="studio-h">
      <div className="frame studio-grid">
        <figure className="studio-photo">
          <Photo
            name="consult-table.webp"
            alt="A dentist in a sand-colored jacket talks with a laughing patient across a small oak table by a sage wall"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </figure>
        <div className="studio-copy">
          <p className="kicker">The studio</p>
          <h2 id="studio-h" className="h2">
            Every visit starts at a table, before the chair.
          </h2>
          {/* EDIT: write about the real team here */}
          <p>
            We are a dentist, our hygienists and a front desk that answers the phone. We plan longer
            appointments on purpose, so there is time to explain and time to stop if you need a
            minute.
          </p>
          <p>
            If it has been years since you saw a dentist, nobody here will lecture you about it.
          </p>
          <div className="placeholder">
            <span className="ph-label">Placeholder</span>
            Add a real patient quote here, with their permission. First name and neighborhood only.
          </div>
        </div>
      </div>
    </section>
  );
}

// EDIT: answers for your practice.
const FAQ: [string, string][] = [
  [
    "Do you take my insurance?",
    "Tell us your plan on the callback card. We check your coverage before you come in, so you know what you'll owe.",
  ],
  [
    "What if I don't have insurance?",
    "You get a written price for everything before we start. Ask us about payment plans.",
  ],
  [
    "Can I bring my child along?",
    "Yes. There is a quiet corner in the waiting room with books, and the front desk will keep an eye out.",
  ],
  [
    "What if I need to cancel?",
    "Call us as early as you can. We will find you another time without any fuss.",
  ],
];

function Questions() {
  return (
    <section className="questions" id="questions" aria-labelledby="q-h">
      <div className="frame q-grid">
        <div className="q-copy">
          <p className="kicker">Insurance and practical questions</p>
          <h2 id="q-h" className="h2">
            The things people ask us on the phone.
          </h2>
          <div className="q-list">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div className="placeholder">
            <span className="ph-label">Placeholder</span>
            List the insurance plans you accept here.
          </div>
        </div>
        <figure className="q-photo">
          <Photo
            name="linen-still.webp"
            alt="A folded sage towel, a small white ceramic cup and a sprig of olive leaves on sand-colored linen"
            width={1024}
            height={1024}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-h">
      <div className="frame visit-grid">
        <h2 id="visit-h" className="visit-h">
          Come and see us.
        </h2>
        {/* EDIT: real address, hours and contact (placeholders, set in src/brand.ts) */}
        <dl className="visit-list">
          <div>
            <dt>Address</dt>
            <dd>{BRAND.address}</dd>
          </div>
          <div>
            <dt>Phone</dt>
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
            <dt>Hours</dt>
            <dd>
              {BRAND.hours.map(([d, h]) => (
                <span key={d} className="visit-hour">
                  {d}: {h}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ---------- Service page view ---------- */

function ServicePage({ s }: { s: Service }) {
  const h1 = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    h1.current?.focus({ preventScroll: true });
  }, [s.id]);
  const others = SERVICES.filter((x) => x.id !== s.id);
  const n = SERVICES.findIndex((x) => x.id === s.id) + 1;

  return (
    <article className="sp" aria-labelledby="sp-h">
      <div className="frame">
        <nav className="sp-crumbs" aria-label="Breadcrumb">
          <a href="#services">All services</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{s.label}</span>
        </nav>

        <header className="sp-head">
          <p className="kicker">
            Service {String(n).padStart(2, "0")} of {String(SERVICES.length).padStart(2, "0")}
          </p>
          <h1 id="sp-h" className="sp-h" ref={h1} tabIndex={-1}>
            {s.label}
          </h1>
          <p className="sp-lede">{s.lede}</p>
        </header>

        {s.urgent && (
          <p className="sp-urgent">
            <strong>In pain right now? Call us first: </strong>
            <a href={BRAND.phoneHref}>{BRAND.phone}</a>. Use the card below only if you can't get
            through.
          </p>
        )}

        <div className="sp-grid">
          <div className="sp-body">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <aside className="sp-note">
              <span className="panel-kicker">From the front desk</span>
              <p>{s.deskNote}</p>
            </aside>
          </div>
          <div className="sp-expect">
            <h2 className="sp-h2">What to expect</h2>
            <dl>
              {s.expect.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
              <div>
                <dt>First visit length</dt>
                <dd>{s.length}</dd>
              </div>
            </dl>
          </div>
        </div>

        <AppointmentCard key={s.id} service={s} />

        <nav className="sp-others" aria-label="Other services">
          <p className="kicker">Other services</p>
          <ul>
            {others.map((o) => (
              <li key={o.id}>
                <a href={`#service-${o.id}`}>{o.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}

export default function Site() {
  const svc = useHashView();
  return (
    <div className="site-hollis" id="top">
      {/* Skip link moves focus without changing the hash (a hash change would switch views). */}
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {svc ? (
          <ServicePage s={svc} />
        ) : (
          <>
            <Hero />
            <ServiceIndex />
            <FirstVisit />
            <Studio />
            <Questions />
            <Visit />
          </>
        )}
      </main>
      <footer className="ft">
        <div className="frame ft-in">
          <span className="ft-name">{BRAND.name}</span>
          <span>{BRAND.neighborhood}</span>
          <span>© {new Date().getFullYear()}</span>
          <a className="ft-staff" href="/dashboard">
            Staff
          </a>
        </div>
      </footer>
    </div>
  );
}
