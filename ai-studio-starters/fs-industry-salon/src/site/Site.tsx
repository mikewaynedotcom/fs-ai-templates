import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { submitLead } from "@/lib/leads";
import {
  FIRST_AVAILABLE,
  SERVICES,
  SOURCES,
  STYLISTS,
  TIME_SLOTS,
  longDay,
  nextDays,
  serviceById,
  startOf,
  type Service,
} from "./menu";
import { buildIcs, downloadIcs } from "./ics";
import "./theme.css";
import "./site.css";

type Reminder = "text" | "email";
type Errors = { name?: string; phone?: string; email?: string; source?: string };
type Step = 1 | 2 | 3 | 4;
type Booking = {
  service: string;
  stylist: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  reminder: Reminder;
  source: string;
};

const EMPTY: Booking = {
  service: "",
  stylist: "",
  date: "",
  time: "",
  name: "",
  phone: "",
  email: "",
  reminder: "text",
  source: "",
};

const STEP_TITLES: Record<Step, string> = {
  1: "Choose a service",
  2: "Choose who you'd like",
  3: "Pick a day and time",
  4: "Your details",
};

function Arrow() {
  return (
    <svg className="oriel-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [b, setB] = useState<Booking>(EMPTY);
  const [step, setStep] = useState<Step>(1);
  const [rebookService, setRebookService] = useState<Service | null>(null);
  const bookRef = useRef<HTMLElement>(null);

  // Read ?src= / utm_source= / ?rebook= once on the client.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const src = (q.get("src") || q.get("utm_source") || "").toLowerCase();
    const rebook = serviceById(q.get("rebook"));
    setB((cur) => ({
      ...cur,
      source:
        src.includes("instagram") || src === "ig"
          ? "Instagram"
          : src === "rebook" || rebook
            ? "Rebooking link"
            : cur.source,
      service: rebook ? rebook.id : cur.service,
    }));
    if (rebook) {
      setRebookService(rebook);
      setStep(2);
    }
  }, []);

  const goBook = (serviceId?: string) => {
    if (serviceId) {
      setB((cur) => ({ ...cur, service: serviceId }));
      setStep(2);
    }
    setMenuOpen(false);
    bookRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-oriel">
      <a className="oriel-skip" href="#book">
        Skip to booking
      </a>

      {/* Vertical running line along the page edge, like a magazine folio. EDIT: wording */}
      <p className="oriel-folio" aria-hidden="true">
        {BRAND.name} &nbsp;·&nbsp; Hair &amp; Nails &nbsp;·&nbsp; Brooklyn, New York &nbsp;·&nbsp; The appointment issue
      </p>

      <header className="oriel-mast">
        <a href="#top" className="oriel-wordmark" aria-label={`${BRAND.name}, back to top`}>
          {/* EDIT: wordmark */}
          Studio <em>Oriel</em>
        </a>
        <button
          type="button"
          className="oriel-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="oriel-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="oriel-nav" className={menuOpen ? "is-open" : ""} aria-label="Main">
          <a href="#menu" onClick={() => setMenuOpen(false)}>
            Price list
          </a>
          <a href="#rebook" onClick={() => setMenuOpen(false)}>
            Rebook
          </a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>
            Visit
          </a>
          <a href="#book" className="oriel-nav-cta" onClick={() => setMenuOpen(false)}>
            Book a chair
          </a>
        </nav>
      </header>

      <main id="top">
        {/* ---------- Spread 1: cover ---------- */}
        <section className="oriel-cover" aria-labelledby="cover-title">
          <figure className="oriel-cover-photo">
            {/* EDIT: hero photo slot (portrait, 2:3) */}
            <Photo
              name="hero-curls.webp"
              alt="A stylist's hands separating and defining a client's natural curls with a wide-tooth comb"
              width={1024}
              height={1536}
              fetchPriority="high"
            />
            <figcaption className="oriel-annotation" aria-hidden="true">
              <span>curls defined by hand</span>
              <svg viewBox="0 0 120 60" className="oriel-annotation-arrow">
                <path d="M4 6c26 4 58 12 78 28 8 6 14 12 20 20M102 54l1-14M102 54l-13-4" />
              </svg>
            </figcaption>
          </figure>

          <div className="oriel-cover-copy">
            <p className="oriel-kicker">Hair &amp; nails · Brooklyn</p>
            <h1 id="cover-title" className="oriel-cover-title">
              Book the chair <em>you keep coming back to.</em>
            </h1>
            <div className="oriel-cover-standfirst">
              {/* EDIT: intro */}
              <p>
                {BRAND.name} is a small hair and nail studio. Pick a service and a time here, and we send you
                a reminder the day before.
              </p>
              <p>After your visit, we text you a link to book your usual again.</p>
            </div>
            <div className="oriel-cover-actions">
              <a href="#book" className="oriel-btn">
                Book an appointment <Arrow />
              </a>
              <a href="#menu" className="oriel-textlink">
                Read the price list
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Spread 2: the price list ---------- */}
        <section id="menu" className="oriel-menu" aria-labelledby="menu-title">
          <header className="oriel-section-head">
            <p className="oriel-kicker">The price list</p>
            <h2 id="menu-title">
              What we do, <em>and where prices start.</em>
            </h2>
            <p className="oriel-section-note">
              Prices depend on length and density. We confirm yours before we start.
            </p>
          </header>

          <div className="oriel-menu-grid">
            <div className="oriel-menu-col">
              <h3 className="oriel-menu-group">Hair</h3>
              <PriceList items={SERVICES.filter((s) => s.group === "Hair")} onBook={goBook} />
            </div>
            <div className="oriel-menu-col oriel-menu-col--nails">
              <figure className="oriel-menu-photo">
                {/* EDIT: nail detail photo slot (square) */}
                <Photo
                  name="manicure-detail.webp"
                  alt="A nail technician painting deep oxblood polish on a client's nail, the other nails finished in sheer nude"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
              </figure>
              <h3 className="oriel-menu-group">Nails</h3>
              <PriceList items={SERVICES.filter((s) => s.group === "Nails")} onBook={goBook} />
            </div>
          </div>
        </section>

        {/* ---------- Spread 3: booking ---------- */}
        <section id="book" ref={bookRef} className="oriel-book" aria-labelledby="book-title">
          <header className="oriel-section-head oriel-section-head--book">
            <p className="oriel-kicker">Book a chair</p>
            <h2 id="book-title">
              Fill in the card. <em>We keep a seat for you.</em>
            </h2>
          </header>
          <BookingFlow b={b} setB={setB} step={step} setStep={setStep} />
        </section>

        {/* ---------- Rebook your usual ---------- */}
        <RebookSection preset={rebookService} onRebook={goBook} />

        {/* ---------- Spread 4: visit ---------- */}
        <section id="visit" className="oriel-visit" aria-labelledby="visit-title">
          <figure className="oriel-visit-photo">
            {/* EDIT: interior photo slot (landscape, 3:2) */}
            <Photo
              name="salon-corner.webp"
              alt="A quiet corner of the studio with an arched brass mirror, an oxblood velvet chair, plants and folded blush towels"
              width={1536}
              height={1024}
              loading="lazy"
            />
          </figure>
          <div className="oriel-visit-copy">
            <p className="oriel-kicker">Visit</p>
            <h2 id="visit-title">
              A quiet room <em>on a busy street.</em>
            </h2>
            <dl className="oriel-facts">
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
                  <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={BRAND.instagramUrl} rel="noopener">
                    {BRAND.instagram}
                  </a>
                </dd>
              </div>
            </dl>
            {/* EDIT: your own house notes */}
            <p className="oriel-visit-note">
              Running late? Text us and we will tell you honestly if we can still fit you in. Need a different
              time? Reply to your reminder and we will move it.
            </p>
            {/* EDIT: replace with a real client quote, with their permission */}
            <div className="oriel-placeholder" role="note">
              Add a real client quote here, with the client's permission and first name.
            </div>
          </div>
        </section>
      </main>

      <footer className="oriel-footer">
        <p className="oriel-footer-mark">
          Studio <em>Oriel</em>
        </p>
        <p>
          {BRAND.address}
          <br />
          <a href={`tel:${BRAND.phone.replace(/[^\d+]/g, "")}`}>{BRAND.phone}</a> ·{" "}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </p>
        <p className="oriel-footer-small">
          © {new Date().getFullYear()} {BRAND.name}
          <a href="/dashboard" className="oriel-staff">
            Staff
          </a>
        </p>
      </footer>
    </div>
  );
}

/* ---------------- Price list with dotted leaders ---------------- */

function PriceList({ items, onBook }: { items: Service[]; onBook: (id: string) => void }) {
  return (
    <ul className="oriel-prices">
      {items.map((s) => (
        <li key={s.id} className="oriel-price">
          <div className="oriel-price-line">
            <span className="oriel-price-name">{s.name}</span>
            <span className="oriel-leader" aria-hidden="true" />
            <span className="oriel-price-amount">{s.price}</span>
          </div>
          <div className="oriel-price-meta">
            <p>{s.note}</p>
            <button type="button" className="oriel-price-book" onClick={() => onBook(s.id)}>
              Book<span className="oriel-sr"> {s.name}</span>
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Rebook your usual ---------------- */

function RebookSection({ preset, onRebook }: { preset: Service | null; onRebook: (id: string) => void }) {
  const [pick, setPick] = useState(preset?.id ?? SERVICES[0]?.id ?? "");
  useEffect(() => {
    if (preset) setPick(preset.id);
  }, [preset]);
  return (
    <section id="rebook" className="oriel-rebook" aria-labelledby="rebook-title">
      <div className="oriel-rebook-inner">
        <p className="oriel-kicker">Rebook your usual</p>
        {preset ? (
          <>
            <h2 id="rebook-title">
              Welcome back. <em>Your {preset.name.toLowerCase()} is ready to book.</em>
            </h2>
            <p>We picked the service from your link. Choose a stylist and a time on the card above.</p>
            <a href="#book" className="oriel-btn oriel-btn--light">
              Go to the card <Arrow />
            </a>
          </>
        ) : (
          <>
            <h2 id="rebook-title">
              Same again? <em>Start from your usual.</em>
            </h2>
            <p>
              After each visit we text you a link that opens this page with your service already chosen. Lost it?
              Pick your usual here.
            </p>
            <div className="oriel-rebook-form">
              <label htmlFor="rebook-pick">Your usual</label>
              <select id="rebook-pick" value={pick} onChange={(e) => setPick(e.target.value)}>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button type="button" className="oriel-btn oriel-btn--light" onClick={() => onRebook(pick)}>
                Rebook <Arrow />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- Booking flow + live appointment card ---------------- */

function BookingFlow({
  b,
  setB,
  step,
  setStep,
}: {
  b: Booking;
  setB: React.Dispatch<React.SetStateAction<Booking>>;
  step: Step;
  setStep: (s: Step) => void;
}) {
  const days = useMemo(() => nextDays(10), []);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string } | null>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const service = serviceById(b.service);
  const set = <K extends keyof Booking>(k: K, v: Booking[K]) => {
    setB((cur) => ({ ...cur, [k]: v }));
    setErrors((e) => {
      const next: Errors = { ...e };
      delete (next as Record<string, string | undefined>)[k];
      return next;
    });
  };

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // Move focus to the new step's heading only when the visitor is working in the form.
    const form = headRef.current?.closest("form");
    if (form && form.contains(document.activeElement)) headRef.current?.focus({ preventScroll: true });
  }, [step]);

  const canNext: Record<Step, boolean> = {
    1: Boolean(b.service),
    2: Boolean(b.stylist),
    3: Boolean(b.date && b.time),
    4: true,
  };

  function validate() {
    const e: Errors = {};
    if (!b.name.trim()) e.name = "Please add your name.";
    const digits = b.phone.replace(/\D/g, "");
    if (b.reminder === "text" && digits.length < 10) e.phone = "Add a mobile number so we can text your reminder.";
    else if (b.phone && digits.length < 10) e.phone = "That number looks short. Please check it.";
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim());
    if (b.reminder === "email" && !emailOk) e.email = "Add an email address so we can send your reminder.";
    else if (b.email.trim() && !emailOk) e.email = "That email address doesn't look right.";
    if (!b.source) e.source = "Please choose one.";
    return e;
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (step < 4) {
      if (canNext[step]) setStep((step + 1) as Step);
      return;
    }
    const e = validate();
    setErrors(e);
    const keys = Object.keys(e);
    if (keys.length) {
      document.getElementById(`bk-${keys[0]}`)?.focus();
      return;
    }
    setBusy(true);
    setFailed(null);
    try {
      const res = await submitLead({
        kind: "booking",
        pipeline: "appointments",
        name: b.name.trim(),
        ...(b.phone.trim() ? { phone: b.phone.trim() } : {}),
        ...(b.email.trim() ? { email: b.email.trim() } : {}),
        status: "booked",
        source: b.source,
        details: {
          service: service?.name ?? b.service,
          stylist: b.stylist,
          date: b.date,
          time: b.time,
          reminder: b.reminder,
          source: b.source,
        },
      });
      setDone({ id: res.id });
      requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } catch (err) {
      setFailed(err instanceof Error ? err.message : "Something went wrong. Please call us to book.");
    } finally {
      setBusy(false);
    }
  }

  function addToCalendar() {
    if (!done || !service) return;
    const ics = buildIcs({
      id: done.id,
      title: `${service.name} at ${BRAND.name}`,
      start: startOf(b.date, b.time),
      minutes: service.minutes,
      description: `${service.name} with ${b.stylist}. ${BRAND.address}. Questions: ${BRAND.phone}`,
    });
    downloadIcs(`${BRAND.name.replace(/\s+/g, "-").toLowerCase()}-appointment.ics`, ics);
  }

  function startOver() {
    setB((cur) => ({ ...EMPTY, source: cur.source }));
    setDone(null);
    setErrors({});
    setStep(1);
  }

  return (
    <div className={`oriel-book-grid${done ? " is-done" : ""}`}>
      <AppointmentCard b={b} service={service} done={done} cardRef={cardRef} onCalendar={addToCalendar} onAgain={startOver} />

      {!done && (
        <form className="oriel-steps" onSubmit={submit} noValidate>
          <ol className="oriel-progress" aria-label="Booking steps">
            {([1, 2, 3, 4] as Step[]).map((n) => (
              <li key={n} aria-current={n === step ? "step" : undefined} className={n < step ? "is-past" : ""}>
                <span className="oriel-progress-num">{n}</span>
                <span className="oriel-progress-label">{STEP_TITLES[n]}</span>
              </li>
            ))}
          </ol>

          <h3 ref={headRef} tabIndex={-1} className="oriel-step-title">
            <span className="oriel-step-count">Step {step} of 4</span>
            {STEP_TITLES[step]}
          </h3>

          {step === 1 && (
            <fieldset className="oriel-fieldset">
              <legend className="oriel-sr">Service</legend>
              {(["Hair", "Nails"] as const).map((g) => (
                <div key={g} className="oriel-choice-group">
                  <p className="oriel-choice-group-label">{g}</p>
                  <div className="oriel-choices">
                    {SERVICES.filter((s) => s.group === g).map((s) => (
                      <label key={s.id} className={`oriel-choice${b.service === s.id ? " is-on" : ""}`}>
                        <input
                          type="radio"
                          name="service"
                          value={s.id}
                          checked={b.service === s.id}
                          onChange={() => set("service", s.id)}
                        />
                        <span className="oriel-choice-name">{s.name}</span>
                        <span className="oriel-choice-meta">{s.price}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="oriel-fieldset">
              <legend className="oriel-sr">Stylist</legend>
              <div className="oriel-choices oriel-choices--stack">
                {[{ name: FIRST_AVAILABLE, focus: "Whoever is free at your time. The quickest way in." }, ...STYLISTS].map(
                  (s) => (
                    <label key={s.name} className={`oriel-choice${b.stylist === s.name ? " is-on" : ""}`}>
                      <input
                        type="radio"
                        name="stylist"
                        value={s.name}
                        checked={b.stylist === s.name}
                        onChange={() => set("stylist", s.name)}
                      />
                      <span className="oriel-choice-name">{s.name}</span>
                      <span className="oriel-choice-meta">{s.focus}</span>
                    </label>
                  ),
                )}
              </div>
              {/* EDIT: remove this note once the names above are your real team */}
              <p className="oriel-hint">Example names. Replace them with your team in src/site/menu.ts.</p>
            </fieldset>
          )}

          {step === 3 && (
            <>
              <fieldset className="oriel-fieldset">
                <legend className="oriel-field-label">Day</legend>
                <div className="oriel-days">
                  {days.map((d) => {
                    const on = b.date === d.iso;
                    return (
                      <label key={d.iso} className={`oriel-day${on ? " is-on" : ""}${d.closed ? " is-closed" : ""}`}>
                        <input
                          type="radio"
                          name="day"
                          value={d.iso}
                          checked={on}
                          disabled={d.closed}
                          onChange={() => set("date", d.iso)}
                        />
                        <span className="oriel-day-dow">{d.date.toLocaleDateString("en-US", { weekday: "short" })}</span>
                        <span className="oriel-day-num">{d.date.getDate()}</span>
                        <span className="oriel-day-mon">
                          {d.closed ? "Closed" : d.date.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset className="oriel-fieldset" disabled={!b.date}>
                <legend className="oriel-field-label">Time {b.date ? "" : "(pick a day first)"}</legend>
                <div className="oriel-times">
                  {TIME_SLOTS.map((t) => (
                    <label key={t} className={`oriel-time${b.time === t ? " is-on" : ""}`}>
                      <input type="radio" name="time" value={t} checked={b.time === t} onChange={() => set("time", t)} />
                      {t}
                    </label>
                  ))}
                </div>
                <p className="oriel-hint">If your time fills up before we see this, we text you the closest open slot.</p>
              </fieldset>
            </>
          )}

          {step === 4 && (
            <div className="oriel-fields">
              <Field id="name" label="Your name" error={errors.name}>
                <input
                  id="bk-name"
                  autoComplete="name"
                  value={b.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                />
              </Field>
              <fieldset className="oriel-fieldset oriel-reminder">
                <legend className="oriel-field-label">Send my reminder by</legend>
                <div className="oriel-toggle">
                  {(["text", "email"] as Reminder[]).map((r) => (
                    <label key={r} className={b.reminder === r ? "is-on" : ""}>
                      <input
                        type="radio"
                        name="reminder"
                        value={r}
                        checked={b.reminder === r}
                        onChange={() => set("reminder", r)}
                      />
                      {r === "text" ? "Text message" : "Email"}
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field id="phone" label={b.reminder === "text" ? "Mobile number" : "Phone (optional)"} error={errors.phone}>
                <input
                  id="bk-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={b.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "err-phone" : undefined}
                />
              </Field>
              <Field id="email" label={b.reminder === "email" ? "Email" : "Email (optional)"} error={errors.email}>
                <input
                  id="bk-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={b.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "err-email" : undefined}
                />
              </Field>
              <Field id="source" label="How did you find us?" error={errors.source}>
                <select
                  id="bk-source"
                  value={b.source}
                  onChange={(e) => set("source", e.target.value)}
                  aria-invalid={Boolean(errors.source)}
                  aria-describedby={errors.source ? "err-source" : undefined}
                >
                  <option value="">Choose one</option>
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <p className="oriel-hint">
                We only use your number and email for this appointment, its reminder and your rebooking link.
              </p>
            </div>
          )}

          {failed && (
            <p className="oriel-error oriel-error--form" role="alert">
              {failed}
            </p>
          )}

          <div className="oriel-step-actions">
            {step > 1 && (
              <button type="button" className="oriel-textlink" onClick={() => setStep((step - 1) as Step)}>
                Back
              </button>
            )}
            <button type="submit" className="oriel-btn" disabled={!canNext[step] || busy}>
              {step < 4 ? (
                <>
                  Continue <Arrow />
                </>
              ) : busy ? (
                "Booking…"
              ) : (
                <>
                  Book this appointment <Arrow />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className={`oriel-field${error ? " has-error" : ""}`}>
      <label htmlFor={`bk-${id}`} className="oriel-field-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`err-${id}`} className="oriel-error">
          {error}
        </p>
      )}
    </div>
  );
}

/* The signature detail: a printed appointment card that fills in as the visitor books. */
function AppointmentCard({
  b,
  service,
  done,
  cardRef,
  onCalendar,
  onAgain,
}: {
  b: Booking;
  service: Service | null;
  done: { id: string } | null;
  cardRef: React.RefObject<HTMLDivElement | null>;
  onCalendar: () => void;
  onAgain: () => void;
}) {
  const rows: [string, string][] = [
    ["Service", service?.name ?? ""],
    ["With", b.stylist],
    ["On", b.date ? longDay(b.date) : ""],
    ["At", b.time],
    ["For", b.name.trim()],
    ["Reminder", b.date ? (b.reminder === "text" ? "By text, the day before" : "By email, the day before") : ""],
  ];
  return (
    <div className="oriel-card-wrap" ref={cardRef}>
      <div className={`oriel-card${done ? " is-confirmed" : ""}`} aria-live="polite">
        <div className="oriel-card-head">
          <p className="oriel-card-brand">
            Studio <em>Oriel</em>
          </p>
          <p className="oriel-card-kind">{done ? "Appointment confirmed" : "Appointment card"}</p>
        </div>
        <dl className="oriel-card-rows">
          {rows.map(([k, v]) => (
            <div key={k} className={v ? "is-filled" : ""}>
              <dt>{k}</dt>
              <dd>{v || <span className="oriel-card-blank" aria-label="not chosen yet" />}</dd>
            </div>
          ))}
        </dl>
        <p className="oriel-card-foot">
          {BRAND.address}
          <br />
          {BRAND.phone}
        </p>
        {done && (
          <p className="oriel-card-stamp" aria-hidden="true">
            Booked
          </p>
        )}
      </div>

      {done ? (
        <div className="oriel-card-after">
          <p className="oriel-card-thanks">
            Thank you, {b.name.trim().split(" ")[0]}. Your seat is saved, and your reminder comes{" "}
            {b.reminder === "text" ? "by text" : "by email"} the day before.
          </p>
          <div className="oriel-card-actions">
            <button type="button" className="oriel-btn" onClick={onCalendar}>
              <svg className="oriel-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15" rx="1" />
                <path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4" />
              </svg>
              Add to calendar
            </button>
            <button type="button" className="oriel-textlink" onClick={onAgain}>
              Book another appointment
            </button>
          </div>
        </div>
      ) : (
        <p className="oriel-card-caption">Your card fills in as you choose.</p>
      )}
    </div>
  );
}
