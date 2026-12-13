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
  durationLabel,
  longDay,
  nextDays,
  parseDay,
  serviceById,
  startOf,
  type Service,
} from "./menu";
import { buildIcs, downloadIcs } from "./ics";
import { BOTANICAL_ORDER, Botanical } from "./Botanical";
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
const LINE_KEYS: Record<Step, string> = { 1: "Service", 2: "With", 3: "When", 4: "For" };

/** Each service keeps the same drawing everywhere (shelf and appointment label). */
const botanicalFor = (id: string) => {
  const i = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === id),
  );
  return BOTANICAL_ORDER[i % BOTANICAL_ORDER.length] ?? "sprig";
};

const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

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

  const hair = SERVICES.filter((s) => s.group === "Hair");
  const nails = SERVICES.filter((s) => s.group === "Nails");

  return (
    <div className="site-ss">
      <a className="ss-skip" href="#book">
        Skip to booking
      </a>

      <header className="ss-top">
        <a href="#top" className="ss-wordmark" aria-label={`${BRAND.name}, back to top`}>
          {/* EDIT: wordmark */}
          <span className="ss-wordmark-name">
            Saffron <span className="ss-amp">&amp;</span> Silk
          </span>
          <span className="ss-wordmark-sub">Studio · Brooklyn</span>
        </a>
        <button
          type="button"
          className="ss-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="ss-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="ss-nav" className={menuOpen ? "is-open" : ""} aria-label="Main">
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#rebook" onClick={() => setMenuOpen(false)}>
            Rebook
          </a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>
            Visit
          </a>
          <a href="#book" className="ss-nav-book" onClick={() => setMenuOpen(false)}>
            Book an appointment
          </a>
        </nav>
      </header>

      <main id="top">
        {/* ---------- Opening ---------- */}
        <section className="ss-open" aria-labelledby="open-title">
          <div className="ss-open-copy">
            <p className="ss-smallcaps">Hair and nails in Brooklyn</p>
            <h1 id="open-title" className="ss-open-title">
              Your usual, <em>kept on file.</em>
            </h1>
            {/* EDIT: intro */}
            <p className="ss-lede">
              {BRAND.name} is a small studio for hair and nails. Book here in about a minute and we
              send a reminder the day before.
            </p>
            <p className="ss-lede ss-lede--soft">
              After your visit, one link brings you straight back to your usual.
            </p>
            <div className="ss-open-actions">
              <a href="#book" className="ss-btn">
                Book an appointment
              </a>
              <a href="#services" className="ss-textlink">
                See services and prices
              </a>
            </div>
          </div>

          <figure className="ss-open-photo">
            {/* EDIT: opening photo slot (landscape, 3:2) */}
            <Photo
              name="apothecary-shelf.webp"
              alt="A wooden shelf of unlabeled amber bottles, a wooden comb and dried flowers, with a hand reaching for a dropper bottle"
              width={1536}
              height={1024}
              fetchPriority="high"
            />
          </figure>

          {/* The house label, sitting over the photo's corner. */}
          <div className="ss-house-label" aria-hidden="true">
            <Botanical kind="bloom" className="ss-house-botanical" />
            <p className="ss-house-name">
              Saffron <span className="ss-amp">&amp;</span> Silk
            </p>
            <p className="ss-house-kind">Hair and nail studio</p>
            <p className="ss-house-place">Brooklyn, New York</p>
          </div>
        </section>

        {/* ---------- The shelf: services as labels ---------- */}
        <section id="services" className="ss-services" aria-labelledby="services-title">
          <header className="ss-section-head">
            <p className="ss-smallcaps">Services</p>
            <h2 id="services-title">
              Everything we do, <em>labeled plainly.</em>
            </h2>
            <p className="ss-section-note">
              Each label shows how long it takes and where the price starts. Length and density can
              change the price, so we confirm yours before we begin.
            </p>
          </header>

          <Shelf title="Hair" items={hair} onBook={goBook} />

          <div className="ss-nails">
            <figure className="ss-nails-photo">
              {/* EDIT: nail photo slot (square) */}
              <Photo
                name="manicure-table.webp"
                alt="A client's hands on a cream linen cloth, nails freshly painted saffron with one oxblood accent nail"
                width={1024}
                height={1024}
                loading="lazy"
              />
            </figure>
            <Shelf title="Nails" items={nails} onBook={goBook} />
          </div>
        </section>

        {/* ---------- Booking: fill in the appointment label ---------- */}
        <section id="book" ref={bookRef} className="ss-book" aria-labelledby="book-title">
          <header className="ss-section-head ss-section-head--book">
            <p className="ss-smallcaps">Book an appointment</p>
            <h2 id="book-title">
              Fill in your label. <em>We hold the chair.</em>
            </h2>
          </header>
          <div className="ss-book-layout">
            <BookingLabel b={b} setB={setB} step={step} setStep={setStep} />
            <aside className="ss-directions" aria-labelledby="directions-title">
              <p id="directions-title" className="ss-directions-title">
                Directions
              </p>
              {/* EDIT: how your booking works */}
              <ol>
                <li>Book here. It takes about a minute.</li>
                <li>We send a reminder the day before, by text or by email.</li>
                <li>After your visit we text you a link that rebooks your usual.</li>
              </ol>
              <p className="ss-directions-foot">
                Need to change a time? Reply to your reminder or call{" "}
                <a href={telHref}>{BRAND.phone}</a>.
              </p>
            </aside>
          </div>
        </section>

        {/* ---------- Rebook your usual ---------- */}
        <RebookSection preset={rebookService} onRebook={goBook} />

        {/* ---------- Visit ---------- */}
        <section id="visit" className="ss-visit" aria-labelledby="visit-title">
          <div className="ss-visit-head">
            <p className="ss-smallcaps">Visit</p>
            <h2 id="visit-title">
              Find us <em>on a quiet Brooklyn block.</em>
            </h2>
            {/* EDIT: your own house notes */}
            <p className="ss-visit-note">
              Running late? Text us and we will tell you honestly if we can still fit you in. Bring
              a screenshot of anything you love. It helps more than any description.
            </p>
            {/* EDIT: replace with a real client quote, with their permission */}
            <div className="ss-placeholder" role="note">
              Add a real client quote here, with the client's permission and first name.
            </div>
          </div>

          <div className="ss-back-label">
            <p className="ss-back-title">For your visit</p>
            <dl className="ss-facts">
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
                <dt>Instagram</dt>
                <dd>
                  <a href={BRAND.instagramUrl} rel="noopener">
                    {BRAND.instagram}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="ss-footer">
        <p className="ss-footer-mark">
          Saffron <span className="ss-amp">&amp;</span> Silk
        </p>
        <p className="ss-footer-contact">
          {BRAND.address}
          <br />
          <a href={telHref}>{BRAND.phone}</a> · <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </p>
        <p className="ss-footer-small">
          © {new Date().getFullYear()} {BRAND.name}
          <a href="/dashboard" className="ss-staff">
            Staff
          </a>
        </p>
      </footer>
    </div>
  );
}

/* ---------------- A shelf of service labels ---------------- */

function Shelf({
  title,
  items,
  onBook,
}: {
  title: string;
  items: Service[];
  onBook: (id: string) => void;
}) {
  return (
    <div className="ss-shelf">
      <h3 className="ss-shelf-title">
        {title} <span>{items.length} services</span>
      </h3>
      <ul className="ss-shelf-row" aria-label={`${title} services`}>
        {items.map((s, i) => (
          <li
            key={s.id}
            className={`ss-label ${i % 3 === 1 ? "ss-label--oval" : "ss-label--scallop"}`}
          >
            <div className="ss-label-inner">
              <Botanical kind={botanicalFor(s.id)} className="ss-label-botanical" />
              <p className="ss-label-group">{s.group}</p>
              <p className="ss-label-name">{s.name}</p>
              <p className="ss-label-note">{s.note}</p>
              <dl className="ss-label-facts">
                <div>
                  <dt>Time</dt>
                  <dd>{durationLabel(s.minutes)}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>{s.price}</dd>
                </div>
              </dl>
              <button type="button" className="ss-label-book" onClick={() => onBook(s.id)}>
                Book this<span className="ss-sr"> {s.name}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Rebook your usual ---------------- */

function RebookSection({
  preset,
  onRebook,
}: {
  preset: Service | null;
  onRebook: (id: string) => void;
}) {
  const [pick, setPick] = useState(preset?.id ?? SERVICES[0]?.id ?? "");
  useEffect(() => {
    if (preset) setPick(preset.id);
  }, [preset]);
  return (
    <section id="rebook" className="ss-rebook" aria-labelledby="rebook-title">
      <figure className="ss-rebook-photo">
        {/* EDIT: portrait photo slot (2:3) */}
        <Photo
          name="twists-portrait.webp"
          alt="A stylist in a cream apron finishing neat two-strand twists on a seated client by a window"
          width={1024}
          height={1536}
          loading="lazy"
        />
      </figure>
      <div className="ss-rebook-copy">
        <p className="ss-smallcaps ss-smallcaps--light">Rebook your usual</p>
        {preset ? (
          <>
            <h2 id="rebook-title">
              Welcome back. <em>Your {preset.name.toLowerCase()} is on the label.</em>
            </h2>
            <p>
              We picked the service from your link. Choose who you'd like and a time on the label
              above.
            </p>
            <a href="#book" className="ss-btn ss-btn--cream">
              Go to my label
            </a>
          </>
        ) : (
          <>
            <h2 id="rebook-title">
              Running low? <em>Book your usual again.</em>
            </h2>
            <p>
              After each visit we text you a link that opens this page with your service already
              filled in. Lost the link? Pick your usual here.
            </p>
            <div className="ss-refill-tag">
              <svg className="ss-refill-hole" viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="7" />
                <path d="M20 13C18 6 10 2 2 4" />
              </svg>
              <label htmlFor="rebook-pick">Your usual</label>
              <select id="rebook-pick" value={pick} onChange={(e) => setPick(e.target.value)}>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button type="button" className="ss-btn" onClick={() => onRebook(pick)}>
                Rebook this
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- The appointment label (booking flow) ---------------- */

function BookingLabel({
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
  const labelRef = useRef<HTMLDivElement>(null);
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
    // Move focus to the open line's heading only when the visitor is working in the label.
    const label = labelRef.current;
    if (label && label.contains(document.activeElement))
      headRef.current?.focus({ preventScroll: true });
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
    if (b.reminder === "text" && digits.length < 10)
      e.phone = "Add a mobile number so we can text your reminder.";
    else if (b.phone && digits.length < 10) e.phone = "That number looks short. Please check it.";
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim());
    if (b.reminder === "email" && !emailOk)
      e.email = "Add an email address so we can send your reminder.";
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
      requestAnimationFrame(() =>
        labelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } catch (err) {
      setFailed(
        err instanceof Error ? err.message : "Something went wrong. Please call us to book.",
      );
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
    downloadIcs(`${BRAND.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-appointment.ics`, ics);
  }

  function startOver() {
    setB((cur) => ({ ...EMPTY, source: cur.source }));
    setDone(null);
    setErrors({});
    setStep(1);
  }

  const shortWhen = b.date
    ? `${parseDay(b.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}${b.time ? ` at ${b.time}` : ""}`
    : "";
  const values: Record<Step, string> = {
    1: service ? `${service.name} · ${durationLabel(service.minutes)}` : "",
    2: b.stylist,
    3: shortWhen,
    4:
      step === 4 || done
        ? [b.name.trim(), b.name.trim() ? `reminder by ${b.reminder}` : ""]
            .filter(Boolean)
            .join(", ")
        : "",
  };

  return (
    <div className={`ss-applabel${done ? " is-done" : ""}`} ref={labelRef}>
      <div className="ss-applabel-head">
        <Botanical
          kind={service ? botanicalFor(service.id) : "sprig"}
          className="ss-applabel-botanical"
        />
        <div>
          <p className="ss-applabel-kind">{done ? "Appointment confirmed" : "Appointment label"}</p>
          <p className="ss-applabel-brand">
            Saffron <span className="ss-amp">&amp;</span> Silk Studio
          </p>
        </div>
        {done && (
          <p className="ss-seal" aria-hidden="true">
            <span>Booked</span>
          </p>
        )}
      </div>

      {done ? (
        <div className="ss-done" aria-live="polite">
          <dl className="ss-done-lines">
            {([1, 2, 3, 4] as Step[]).map((n) => (
              <div key={n}>
                <dt>{LINE_KEYS[n]}</dt>
                <dd>{n === 3 && b.date ? `${longDay(b.date)}, ${b.time}` : values[n]}</dd>
              </div>
            ))}
          </dl>
          <p className="ss-done-thanks">
            Thank you, {b.name.trim().split(" ")[0]}. Your chair is held, and your reminder comes{" "}
            {b.reminder === "text" ? "by text" : "by email"} the day before.
          </p>
          <div className="ss-done-actions">
            <button type="button" className="ss-btn" onClick={addToCalendar}>
              <svg className="ss-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15" rx="1" />
                <path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4" />
              </svg>
              Add to calendar
            </button>
            <button type="button" className="ss-textlink" onClick={startOver}>
              Book another appointment
            </button>
          </div>
          <p className="ss-applabel-foot">
            {BRAND.address} · {BRAND.phone}
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <ol className="ss-lines">
            {([1, 2, 3, 4] as Step[]).map((n) => {
              const isOpen = n === step;
              const filled = Boolean(values[n]);
              return (
                <li
                  key={n}
                  className={`ss-line${isOpen ? " is-open" : ""}${filled ? " is-filled" : ""}`}
                >
                  <div className="ss-line-row">
                    <span className="ss-line-num" aria-hidden="true">
                      {n}
                    </span>
                    <span className="ss-line-key">{LINE_KEYS[n]}</span>
                    <span className="ss-line-val">
                      {filled ? (
                        values[n]
                      ) : (
                        <span className="ss-line-blank">{isOpen ? "fill in below" : ""}</span>
                      )}
                    </span>
                    {n < step && (
                      <button type="button" className="ss-line-change" onClick={() => setStep(n)}>
                        Change<span className="ss-sr"> {LINE_KEYS[n].toLowerCase()}</span>
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="ss-line-body">
                      <h3 ref={headRef} tabIndex={-1} className="ss-step-title">
                        <span className="ss-step-count">Step {step} of 4</span>
                        {STEP_TITLES[step]}
                      </h3>

                      {step === 1 && (
                        <fieldset className="ss-fieldset">
                          <legend className="ss-sr">Service</legend>
                          {(["Hair", "Nails"] as const).map((g) => (
                            <div key={g} className="ss-choice-group">
                              <p className="ss-choice-group-label">{g}</p>
                              <div className="ss-choices">
                                {SERVICES.filter((s) => s.group === g).map((s) => (
                                  <label
                                    key={s.id}
                                    className={`ss-choice${b.service === s.id ? " is-on" : ""}`}
                                  >
                                    <input
                                      type="radio"
                                      name="service"
                                      value={s.id}
                                      checked={b.service === s.id}
                                      onChange={() => set("service", s.id)}
                                    />
                                    <span className="ss-choice-name">{s.name}</span>
                                    <span className="ss-choice-meta">
                                      {durationLabel(s.minutes)} · {s.price}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ))}
                        </fieldset>
                      )}

                      {step === 2 && (
                        <fieldset className="ss-fieldset">
                          <legend className="ss-sr">Stylist</legend>
                          <div className="ss-choices ss-choices--wide">
                            {[
                              {
                                name: FIRST_AVAILABLE,
                                focus: "Whoever is free at your time. The quickest way in.",
                              },
                              ...STYLISTS,
                            ].map((s) => (
                              <label
                                key={s.name}
                                className={`ss-choice${b.stylist === s.name ? " is-on" : ""}`}
                              >
                                <input
                                  type="radio"
                                  name="stylist"
                                  value={s.name}
                                  checked={b.stylist === s.name}
                                  onChange={() => set("stylist", s.name)}
                                />
                                <span className="ss-choice-name">{s.name}</span>
                                <span className="ss-choice-meta">{s.focus}</span>
                              </label>
                            ))}
                          </div>
                          {/* EDIT: remove this note once the names above are your real team */}
                          <p className="ss-hint">
                            Example names. Replace them with your team in src/site/menu.ts.
                          </p>
                        </fieldset>
                      )}

                      {step === 3 && (
                        <>
                          <fieldset className="ss-fieldset">
                            <legend className="ss-field-label">Day</legend>
                            <div className="ss-days">
                              {days.map((d) => {
                                const on = b.date === d.iso;
                                return (
                                  <label
                                    key={d.iso}
                                    className={`ss-day${on ? " is-on" : ""}${d.closed ? " is-closed" : ""}`}
                                  >
                                    <input
                                      type="radio"
                                      name="day"
                                      value={d.iso}
                                      checked={on}
                                      disabled={d.closed}
                                      onChange={() => set("date", d.iso)}
                                    />
                                    <span className="ss-day-dow">
                                      {d.date.toLocaleDateString("en-US", { weekday: "short" })}
                                    </span>
                                    <span className="ss-day-num">{d.date.getDate()}</span>
                                    <span className="ss-day-mon">
                                      {d.closed
                                        ? "Closed"
                                        : d.date.toLocaleDateString("en-US", { month: "short" })}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </fieldset>
                          <fieldset className="ss-fieldset" disabled={!b.date}>
                            <legend className="ss-field-label">
                              Time {b.date ? "" : "(pick a day first)"}
                            </legend>
                            <div className="ss-times">
                              {TIME_SLOTS.map((t) => (
                                <label key={t} className={`ss-time${b.time === t ? " is-on" : ""}`}>
                                  <input
                                    type="radio"
                                    name="time"
                                    value={t}
                                    checked={b.time === t}
                                    onChange={() => set("time", t)}
                                  />
                                  {t}
                                </label>
                              ))}
                            </div>
                            <p className="ss-hint">
                              If your time fills before we see this, we text you the closest open
                              time.
                            </p>
                          </fieldset>
                        </>
                      )}

                      {step === 4 && (
                        <div className="ss-fields">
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
                          <fieldset className="ss-fieldset ss-reminder">
                            <legend className="ss-field-label">Send my reminder by</legend>
                            <div className="ss-toggle">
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
                          <Field
                            id="phone"
                            label={b.reminder === "text" ? "Mobile number" : "Phone (optional)"}
                            error={errors.phone}
                          >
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
                          <Field
                            id="email"
                            label={b.reminder === "email" ? "Email" : "Email (optional)"}
                            error={errors.email}
                          >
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
                          <p className="ss-hint">
                            We only use your number and email for this appointment, its reminder and
                            your rebooking link.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {failed && (
            <p className="ss-error ss-error--form" role="alert">
              {failed}
            </p>
          )}

          <div className="ss-label-actions">
            {step > 1 && (
              <button
                type="button"
                className="ss-textlink"
                onClick={() => setStep((step - 1) as Step)}
              >
                Back
              </button>
            )}
            <button type="submit" className="ss-btn" disabled={!canNext[step] || busy}>
              {step < 4 ? "Continue" : busy ? "Booking…" : "Book this appointment"}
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
    <div className={`ss-field${error ? " has-error" : ""}`}>
      <label htmlFor={`bk-${id}`} className="ss-field-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`err-${id}`} className="ss-error">
          {error}
        </p>
      )}
    </div>
  );
}
