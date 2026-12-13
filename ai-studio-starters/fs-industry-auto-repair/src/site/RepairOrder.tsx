import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { DROP_OFF, DROP_TIMES, SERVICES, nextOpenDays, ticketNumber, type DropOffKey } from "./order";

type FormState = {
  year: string;
  make: string;
  model: string;
  mileage: string;
  services: string[];
  other: string;
  symptoms: string;
  dropOff: DropOffKey | "";
  dropTime: string;
  preferredDay: string;
  name: string;
  phone: string;
  email: string;
  company: string; // honeypot, stays empty for people
};

const EMPTY: FormState = {
  year: "",
  make: "",
  model: "",
  mileage: "",
  services: [],
  other: "",
  symptoms: "",
  dropOff: "",
  dropTime: "",
  preferredDay: "",
  name: "",
  phone: "",
  email: "",
  company: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

type Receipt = {
  ticket: string;
  stampedAt: Date;
  vehicle: string;
  mileage: string;
  services: string[];
  symptoms: string;
  dropOff: string;
  preferredDay: string;
  name: string;
  contact: string;
};

function validate(f: FormState): Errors {
  const e: Errors = {};
  const thisYear = new Date().getFullYear();
  const y = Number(f.year);
  if (!/^\d{4}$/.test(f.year.trim()) || y < 1950 || y > thisYear + 1) e.year = "Add the four-digit year, like 2016.";
  if (!f.make.trim()) e.make = "Add the make, like Toyota.";
  if (!f.model.trim()) e.model = "Add the model, like RAV4.";
  if (f.mileage.trim() && !/^[\d,\s]+$/.test(f.mileage.trim())) e.mileage = "Numbers only. A rough guess is fine.";
  if (f.services.length === 0) e.services = "Tick at least one box. Tick Other if you're not sure.";
  if (f.services.includes("Other") && !f.other.trim() && !f.symptoms.trim())
    e.other = "Tell us a little about what you need.";
  if (!f.dropOff) e.dropOff = "Choose how you'd like to bring the car in.";
  if (f.dropOff === "time" && !f.dropTime) e.dropTime = "Pick a drop-off time.";
  if (!f.preferredDay) e.preferredDay = "Choose a day that works for you.";
  if (!f.name.trim()) e.name = "Add your name so we know who to ask for.";
  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone.trim() && !f.email.trim()) e.phone = "Add a phone number or an email so we can reach you.";
  if (f.phone.trim() && (digits.length < 10 || digits.length > 11)) e.phone = "That phone number looks short. Include the area code.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That email address looks incomplete.";
  return e;
}

const ORDER: (keyof FormState)[] = [
  "year",
  "make",
  "model",
  "mileage",
  "services",
  "other",
  "dropOff",
  "dropTime",
  "preferredDay",
  "name",
  "phone",
  "email",
];

export default function RepairOrder() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [f, setF] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [days, setDays] = useState<string[]>([]);
  const [today, setToday] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Dates are computed in the browser so they follow the visitor's clock.
  useEffect(() => {
    setDays(nextOpenDays(6));
    setToday(new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }));
  }, []);

  useEffect(() => {
    if (receipt) doneRef.current?.focus();
  }, [receipt]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const toggleService = (name: string) => {
    set("services", f.services.includes(name) ? f.services.filter((s) => s !== name) : [...f.services, name]);
  };

  const describedBy = (k: keyof FormState, hint?: string) =>
    [hint, errors[k] ? id(`${k}-err`) : ""].filter(Boolean).join(" ") || undefined;

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFailure(null);
    if (f.company) return; // bot
    const e = validate(f);
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) {
      summaryRef.current?.focus();
      return;
    }
    const services = f.services.map((s) => (s === "Other" && f.other.trim() ? `Other: ${f.other.trim()}` : s));
    const dropOff = f.dropOff === "time" ? `Drop off at ${f.dropTime}` : DROP_OFF[f.dropOff as DropOffKey];
    const mileage = f.mileage.replace(/[^\d]/g, "");
    setBusy(true);
    try {
      const res = await submitLead({
        kind: "service-request",
        pipeline: "service",
        name: f.name.trim(),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        ...(f.symptoms.trim() ? { message: f.symptoms.trim() } : {}),
        details: {
          year: f.year.trim(),
          make: f.make.trim(),
          model: f.model.trim(),
          mileage,
          services,
          symptoms: f.symptoms.trim(),
          dropOff,
          preferredDay: f.preferredDay,
        },
        source: "website",
      });
      setReceipt({
        ticket: ticketNumber(res.id),
        stampedAt: new Date(),
        vehicle: `${f.year.trim()} ${f.make.trim()} ${f.model.trim()}`,
        mileage: mileage ? `${Number(mileage).toLocaleString("en-US")} mi` : "Not given",
        services,
        symptoms: f.symptoms.trim() || "Nothing added",
        dropOff,
        preferredDay: f.preferredDay,
        name: f.name.trim(),
        contact: [f.phone.trim(), f.email.trim()].filter(Boolean).join(" · "),
      });
    } catch (err) {
      setFailure(
        err instanceof Error && err.message
          ? err.message
          : `Something went wrong on our side. Please try again, or call us at ${BRAND.phone}.`,
      );
    } finally {
      setBusy(false);
    }
  }

  function startOver() {
    setF(EMPTY);
    setErrors({});
    setReceipt(null);
  }

  const errorList = ORDER.filter((k) => errors[k]);

  if (receipt) {
    const stamp = receipt.stampedAt;
    const time = stamp.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    const date = stamp.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return (
      <div className="lk-order-stack">
        <div className="lk-carbon-sheet" aria-hidden="true" />
        <div className="lk-ticket lk-perf lk-receipt" aria-live="polite">
          <div className="lk-ticket-head">
            <span>Repair order · Customer copy</span>
            <span className="lk-ticket-no">
              No. <strong>{receipt.ticket}</strong>
            </span>
          </div>

          <div className="lk-stamp" role="img" aria-label={`Received ${date} at ${time}, ticket ${receipt.ticket}`}>
            <span className="lk-stamp-word">Received</span>
            <span className="lk-stamp-line">
              {date} · {time}
            </span>
            <span className="lk-stamp-line">No. {receipt.ticket}</span>
          </div>

          <h3 className="lk-receipt-title" tabIndex={-1} ref={doneRef}>
            Thank you, {receipt.name.split(" ")[0]}. Your order is in.
          </h3>
          <p className="lk-receipt-lede">
            {/* EDIT: what happens next */}
            We'll call you by {BRAND.callbackBy} on our next open day with a time or a price. Keep this ticket number
            handy if you call us first. If you're dropping the car off tonight, write the number on the key envelope.
          </p>

          <dl className="lk-carbon-lines">
            <div>
              <dt>Vehicle</dt>
              <dd>{receipt.vehicle}</dd>
            </div>
            <div>
              <dt>Mileage</dt>
              <dd>{receipt.mileage}</dd>
            </div>
            <div className="lk-wide">
              <dt>Services</dt>
              <dd>{receipt.services.join(" · ")}</dd>
            </div>
            <div className="lk-wide">
              <dt>What it's doing</dt>
              <dd>{receipt.symptoms}</dd>
            </div>
            <div>
              <dt>Drop-off</dt>
              <dd>{receipt.dropOff}</dd>
            </div>
            <div>
              <dt>Preferred day</dt>
              <dd>{receipt.preferredDay}</dd>
            </div>
            <div className="lk-wide">
              <dt>We'll reach you at</dt>
              <dd>{receipt.contact}</dd>
            </div>
          </dl>

          <div className="lk-receipt-actions">
            <button type="button" className="lk-btn lk-btn-ghost" onClick={startOver}>
              Start another order
            </button>
            <a className="lk-textlink" href={BRAND.phoneHref}>
              Or call {BRAND.phone}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lk-order-stack">
      <div className="lk-carbon-sheet" aria-hidden="true" />
      <form className="lk-ticket lk-perf" onSubmit={onSubmit} noValidate aria-label="Service request form">
        <div className="lk-ticket-head">
          <span>Repair order · After hours</span>
          <span className="lk-ticket-no">
            No. <span className="lk-blank">assigned when sent</span>
          </span>
          <span className="lk-ticket-date">Date {today || "today"}</span>
        </div>

        <div
          ref={summaryRef}
          tabIndex={-1}
          className={errorList.length || failure ? "lk-alert" : "lk-sr"}
          role="alert"
          aria-live="assertive"
        >
          {errorList.length > 0 && (
            <>
              <p>
                <strong>A few boxes need a look before we can take this order.</strong>
              </p>
              <ul>
                {errorList.map((k) => (
                  <li key={k}>
                    <a
                      href={`#${id(k === "services" ? "svc-0" : k === "dropOff" ? "drop-overnight" : k)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(id(k === "services" ? "svc-0" : k === "dropOff" ? "drop-overnight" : k))?.focus();
                      }}
                    >
                      {errors[k]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {failure && <p>{failure}</p>}
        </div>

        <div className="lk-grid">
          {/* 1 · Vehicle */}
          <fieldset className="lk-box lk-span-12">
            <legend className="lk-box-label">
              <span className="lk-box-no">1</span> Vehicle
            </legend>
            <div className="lk-row lk-row-vehicle">
              <Field label="Year" id={id("year")} error={errors.year}>
                <input
                  id={id("year")}
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={4}
                  placeholder="2016"
                  value={f.year}
                  onChange={(e) => set("year", e.target.value.replace(/[^\d]/g, ""))}
                  aria-invalid={Boolean(errors.year)}
                  aria-describedby={describedBy("year")}
                />
              </Field>
              <Field label="Make" id={id("make")} error={errors.make}>
                <input
                  id={id("make")}
                  autoComplete="off"
                  placeholder="Toyota"
                  value={f.make}
                  onChange={(e) => set("make", e.target.value)}
                  aria-invalid={Boolean(errors.make)}
                  aria-describedby={describedBy("make")}
                />
              </Field>
              <Field label="Model" id={id("model")} error={errors.model}>
                <input
                  id={id("model")}
                  autoComplete="off"
                  placeholder="RAV4"
                  value={f.model}
                  onChange={(e) => set("model", e.target.value)}
                  aria-invalid={Boolean(errors.model)}
                  aria-describedby={describedBy("model")}
                />
              </Field>
              <Field label="Mileage" id={id("mileage")} error={errors.mileage} hint="A rough guess is fine">
                <input
                  id={id("mileage")}
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="84,000"
                  value={f.mileage}
                  onChange={(e) => set("mileage", e.target.value)}
                  aria-invalid={Boolean(errors.mileage)}
                  aria-describedby={describedBy("mileage", id("mileage-hint"))}
                />
              </Field>
            </div>
          </fieldset>

          {/* 2 · Services */}
          <fieldset
            className="lk-box lk-span-7"
            aria-describedby={errors.services ? id("services-err") : undefined}
            aria-invalid={Boolean(errors.services)}
          >
            <legend className="lk-box-label">
              <span className="lk-box-no">2</span> Services needed
            </legend>
            <p className="lk-box-hint">Tick everything that applies.</p>
            <div className="lk-checks">
              {SERVICES.map((name, i) => (
                <label key={name} className="lk-check" htmlFor={id(`svc-${i}`)}>
                  <input
                    id={id(`svc-${i}`)}
                    type="checkbox"
                    checked={f.services.includes(name)}
                    onChange={() => toggleService(name)}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
            {errors.services && (
              <p className="lk-err" id={id("services-err")}>
                {errors.services}
              </p>
            )}
            {f.services.includes("Other") && (
              <div className="lk-field lk-mt">
                <label htmlFor={id("other")}>Other, in a few words</label>
                <input
                  id={id("other")}
                  value={f.other}
                  placeholder="Windshield wipers, battery, a recall…"
                  onChange={(e) => set("other", e.target.value)}
                  aria-invalid={Boolean(errors.other)}
                  aria-describedby={describedBy("other")}
                />
                {errors.other && (
                  <p className="lk-err" id={id("other-err")}>
                    {errors.other}
                  </p>
                )}
              </div>
            )}
          </fieldset>

          {/* 3 · Symptoms */}
          <div className="lk-box lk-span-5">
            <p className="lk-box-label" aria-hidden="true">
              <span className="lk-box-no">3</span> Describe symptoms
            </p>
            <label className="lk-sr" htmlFor={id("symptoms")}>
              Describe symptoms
            </label>
            <textarea
              id={id("symptoms")}
              rows={6}
              className="lk-lined"
              placeholder="When does it happen? Cold mornings, turning left, over 40 mph… Any sound, smell or warning light helps."
              value={f.symptoms}
              onChange={(e) => set("symptoms", e.target.value)}
            />
          </div>

          {/* 4 · Drop-off */}
          <fieldset
            className="lk-box lk-span-7"
            aria-describedby={errors.dropOff ? id("dropOff-err") : undefined}
          >
            <legend className="lk-box-label">
              <span className="lk-box-no">4</span> Drop-off plan
            </legend>
            <div className="lk-radios">
              {(Object.keys(DROP_OFF) as DropOffKey[]).map((k) => (
                <label key={k} className="lk-radio" htmlFor={id(`drop-${k}`)}>
                  <input
                    id={id(`drop-${k}`)}
                    type="radio"
                    name={id("drop")}
                    checked={f.dropOff === k}
                    onChange={() => set("dropOff", k)}
                  />
                  <span>{k === "time" ? "Pick a time" : DROP_OFF[k]}</span>
                </label>
              ))}
            </div>
            {errors.dropOff && (
              <p className="lk-err" id={id("dropOff-err")}>
                {errors.dropOff}
              </p>
            )}
            {f.dropOff === "time" && (
              <div className="lk-field lk-mt lk-narrow">
                <label htmlFor={id("dropTime")}>Drop-off time</label>
                <select
                  id={id("dropTime")}
                  value={f.dropTime}
                  onChange={(e) => set("dropTime", e.target.value)}
                  aria-invalid={Boolean(errors.dropTime)}
                  aria-describedby={describedBy("dropTime")}
                >
                  <option value="">Choose a time</option>
                  {DROP_TIMES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                {errors.dropTime && (
                  <p className="lk-err" id={id("dropTime-err")}>
                    {errors.dropTime}
                  </p>
                )}
              </div>
            )}
          </fieldset>

          {/* 5 · Preferred day */}
          <div className="lk-box lk-span-5">
            <p className="lk-box-label" aria-hidden="true">
              <span className="lk-box-no">5</span> Preferred day
            </p>
            <div className="lk-field">
              <label className="lk-sr" htmlFor={id("preferredDay")}>
                Preferred day
              </label>
              <select
                id={id("preferredDay")}
                value={f.preferredDay}
                onChange={(e) => set("preferredDay", e.target.value)}
                aria-invalid={Boolean(errors.preferredDay)}
                aria-describedby={describedBy("preferredDay")}
              >
                <option value="">Choose a day</option>
                <option>First opening you have</option>
                {days.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              {errors.preferredDay && (
                <p className="lk-err" id={id("preferredDay-err")}>
                  {errors.preferredDay}
                </p>
              )}
            </div>
            <p className="lk-box-hint lk-mt">We confirm the day when we call. Nothing is booked until then.</p>
          </div>

          {/* 6 · Contact */}
          <fieldset className="lk-box lk-span-12">
            <legend className="lk-box-label">
              <span className="lk-box-no">6</span> Contact
            </legend>
            <div className="lk-row lk-row-contact">
              <Field label="Your name" id={id("name")} error={errors.name}>
                <input
                  id={id("name")}
                  autoComplete="name"
                  value={f.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy("name")}
                />
              </Field>
              <Field label="Phone" id={id("phone")} error={errors.phone} hint="Best for a morning call">
                <input
                  id={id("phone")}
                  type="tel"
                  autoComplete="tel"
                  value={f.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy("phone", id("phone-hint"))}
                />
              </Field>
              <Field label="Email" id={id("email")} error={errors.email} hint="Optional if you gave a phone">
                <input
                  id={id("email")}
                  type="email"
                  autoComplete="email"
                  value={f.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy("email", id("email-hint"))}
                />
              </Field>
            </div>
            <div className="lk-hp" aria-hidden="true">
              <label htmlFor={id("company")}>Leave this empty</label>
              <input
                id={id("company")}
                tabIndex={-1}
                autoComplete="off"
                value={f.company}
                onChange={(e) => set("company", e.target.value)}
              />
            </div>
          </fieldset>
        </div>

        <div className="lk-ticket-foot">
          <p>
            {/* EDIT: privacy line */}
            We use these details only to call you about this car. No work starts until you say yes to a price.
          </p>
          <button type="submit" className="lk-btn" disabled={busy}>
            {busy ? "Sending…" : "Send repair order"}
            <svg className="lk-ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  id,
  error,
  hint,
  children,
}: {
  label: string;
  id: string;
  error?: string | undefined;
  hint?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={`lk-field${error ? " lk-has-err" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <p className="lk-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="lk-err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}
