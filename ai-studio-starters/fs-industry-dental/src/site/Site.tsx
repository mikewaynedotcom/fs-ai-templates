import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { SERVICES } from "./services";
import { CallbackForm } from "./CallbackForm";
import "./theme.css";
import "./site.css";

/** The thin "smile arc" that underlines key words and draws the first-visit timeline. */
function SmileArc({ className = "" }: { className?: string }) {
  return (
    <svg className={`arc ${className}`} viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 5 Q100 30 197 5" />
    </svg>
  );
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
    ["#first-visit", "Your first visit"],
    ["#studio", "The studio"],
    ["#visit", "Find us"],
  ];
  return (
    <header className="hd">
      <div className="wrap hd-in">
        <a href="#top" className="wordmark" aria-label={`${BRAND.name}, back to top`}>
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

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {/* EDIT: neighborhood line */}
          <p className="eyebrow">A small dental studio in Brooklyn</p>
          <h1 className="display">
            Dentistry at a{" "}
            <span className="arc-word">
              calmer pace.
              <SmileArc />
            </span>
          </h1>
          <p className="lede">
            We book fewer patients a day so nobody feels rushed, least of all you. Tell us what you need and we'll call
            you back to find a time.
          </p>
          <div className="hero-actions">
            <a className="btn-solid" href="#services">
              Request a callback
            </a>
            <a className="hero-call" href={BRAND.phoneHref}>
              or call {BRAND.phone}
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <Photo
            name="studio-room.webp"
            alt="A bright treatment room with sage walls, oak cabinets, a cream dental chair and a tall plant by the window"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          {/* EDIT: handwritten comfort note over the photo */}
          <figcaption className="hand hero-note">
            ask for the blanket.
            <br />
            most people do
            <svg viewBox="0 0 60 40" aria-hidden="true">
              <path d="M4 6 C 20 8, 34 16, 46 32 M46 32 l-9 -2 M46 32 l1 -9" />
            </svg>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

// EDIT: small comforts the studio offers. Only list what you really do.
const COMFORTS = [
  ["A hand signal for “pause”", "Raise it and we stop. No questions."],
  ["Headphones, your own playlist", "Or ours. Or silence."],
  ["Numbing gel before any needle", "Every time, without asking."],
  ["A plan in writing", "With costs, before treatment starts."],
];

function Comforts() {
  return (
    <section className="comforts" aria-labelledby="comforts-h">
      <div className="wrap comforts-grid">
        <h2 id="comforts-h" className="h-small">
          Things you can
          <br />
          always ask for
        </h2>
        <ul className="comfort-list">
          {COMFORTS.map(([t, d]) => (
            <li key={t}>
              <span className="comfort-t">{t}</span>
              <span className="comfort-d">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SERVICES[active] ?? SERVICES[0]!;

  // Open a service from the URL hash (#service-whitening) so ads and emails can link to one.
  useEffect(() => {
    const pick = () => {
      const m = location.hash.match(/^#service-(.+)$/);
      const i = m ? SERVICES.findIndex((x) => x.id === m[1]) : -1;
      if (i >= 0) {
        setActive(i);
        document.getElementById("services")?.scrollIntoView();
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = SERVICES.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section className="services" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Services</p>
          <h2 id="services-h" className="h-section">
            Pick what you need.{" "}
            <span className="arc-word">
              We'll call you.
              <SmileArc />
            </span>
          </h2>
        </div>

        <div className="svc">
          <div className="svc-tabs" role="tablist" aria-label="Our services">
            {SERVICES.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${x.id}`}
                tabIndex={i === active ? 0 : -1}
                className={`svc-tab ${x.urgent ? "is-urgent" : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={onKey}
              >
                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-name">{x.short}</span>
              </button>
            ))}
          </div>

          <div className="svc-panel" role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} key={s.id}>
            <div className="svc-info">
              {s.urgent && (
                <p className="urgent-line">
                  <span className="urgent-dot" aria-hidden="true" />
                  <span>
                    In pain right now? Call us now:{" "}
                    <a href={BRAND.phoneHref}>
                      <strong>{BRAND.phone}</strong>
                    </a>
                    . Use the form only if you can't get through.
                  </span>
                </p>
              )}
              <h3 className="svc-title">{s.label}</h3>
              <p className="svc-lede">{s.lede}</p>
              <p className="svc-body">{s.body}</p>
              <ul className="svc-steps">
                {s.steps.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="hand svc-note">{s.note}</p>
            </div>
            <CallbackForm service={s} />
          </div>
        </div>
      </div>
    </section>
  );
}

// EDIT: the first-visit steps.
const STEPS = [
  ["We call you back", "A real person from our front desk, at the time you picked. We check your insurance while we're on the phone."],
  ["Twenty minutes of talking", "Before anyone looks in your mouth, we sit down and ask what's been bothering you and what worries you."],
  ["A gentle look", "Photos and an exam, with X-rays only if they're due. We say what we're doing before we do it."],
  ["A plan in plain words", "What we saw, what can wait, what can't, and what each part costs. You take it home and decide."],
];

function FirstVisit() {
  return (
    <section className="visit1" id="first-visit" aria-labelledby="fv-h">
      <div className="wrap">
        <div className="fv-head">
          <p className="eyebrow">Your first visit</p>
          <h2 id="fv-h" className="h-section">
            Here's what happens, step by step, so nothing surprises you.
          </h2>
        </div>
        <div className="fv-line">
          <svg className="fv-arc" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M10 14 Q500 170 990 14" />
          </svg>
          <ol className="fv-steps">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="fv-step">
                <span className="fv-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="hand fv-note">and you can stop at any step.</p>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio" id="studio" aria-labelledby="studio-h">
      <div className="wrap studio-grid">
        <figure className="studio-photo">
          <Photo
            name="patient-hygienist.webp"
            alt="A patient with curly hair laughing with a hygienist in sage scrubs who holds a cup of water"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </figure>
        <div className="studio-copy">
          <p className="eyebrow">The studio</p>
          <h2 id="studio-h" className="h-section">
            A small team that remembers your name.
          </h2>
          {/* EDIT: write about the real team here */}
          <p>
            We're a dentist, our hygienists and a front desk that picks up the phone. We plan longer appointments on
            purpose, so there's time to explain things and time to stop if you need a minute.
          </p>
          <p>If it's been years since you saw a dentist, nobody here will lecture you about it.</p>
          <div className="placeholder-block">
            <span className="ph-label">Placeholder</span>
            Add a real patient quote here, with their permission. First name and neighborhood only.
          </div>
        </div>
      </div>
    </section>
  );
}

function Practical() {
  return (
    <section className="practical" aria-labelledby="ins-h">
      <div className="wrap practical-grid">
        <div className="practical-copy">
          <h2 id="ins-h" className="h-section">
            Insurance, costs and the practical bits
          </h2>
          {/* EDIT: answers for your practice */}
          <dl className="faq">
            <div>
              <dt>Do you take my insurance?</dt>
              <dd>
                Tell us your plan on the callback form. We check your coverage before you come in, so you know what
                you'll owe.
              </dd>
            </div>
            <div>
              <dt>What if I don't have insurance?</dt>
              <dd>You get a written price for everything before we start. Ask us about payment plans.</dd>
            </div>
            <div>
              <dt>Can I bring my kid along?</dt>
              <dd>Yes. There's a quiet corner in reception with books, and the front desk will keep an eye out.</dd>
            </div>
          </dl>
          <div className="placeholder-block">
            <span className="ph-label">Placeholder</span>
            List the insurance plans you accept here.
          </div>
        </div>
        <figure className="desk-photo">
          <Photo
            name="reception-desk.webp"
            alt="A curved reception desk in sand plaster with an oak top, a green cup of pens and a sprig of eucalyptus"
            width={1024}
            height={1024}
            loading="lazy"
          />
          <figcaption className="hand desk-note">the kettle's always on</figcaption>
        </figure>
      </div>
    </section>
  );
}

function FindUs() {
  return (
    <section className="findus" id="visit" aria-labelledby="find-h">
      <div className="wrap findus-grid">
        <h2 id="find-h" className="display findus-h">
          Come{" "}
          <span className="arc-word">
            say hello.
            <SmileArc />
          </span>
        </h2>
        <dl className="findus-list">
          {/* EDIT: real address, hours and contact (all placeholders now, set in src/brand.ts) */}
          <div>
            <dt>Address</dt>
            <dd>{BRAND.address}</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>{BRAND.hours}</dd>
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
        </dl>
        <a className="btn-light" href="#services">
          Request a callback
        </a>
      </div>
    </section>
  );
}

export default function Site() {
  return (
    <div className="site-ondine">
      <a className="skip" href="#services">
        Skip to services
      </a>
      <Header />
      <main>
        <Hero />
        <Comforts />
        <Services />
        <FirstVisit />
        <Studio />
        <Practical />
        <FindUs />
      </main>
      <footer className="ft">
        <div className="wrap ft-in">
          <span className="ft-name">{BRAND.name}</span>
          <span>© {new Date().getFullYear()}</span>
          <a href="#top">Back to top</a>
          <a className="ft-staff" href="/dashboard">
            Staff
          </a>
        </div>
      </footer>
    </div>
  );
}
