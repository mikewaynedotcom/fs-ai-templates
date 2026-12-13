import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import {
  DROP_OFF,
  DROP_TIMES,
  SERVICES,
  nextOpenDays,
  ticketNumber,
  type DropOffKey,
} from "./order";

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
  number: string;
  sentAt: Date;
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
  if (!/^\d{4}$/.test(f.year.trim()) || y < 1950 || y > thisYear + 1)
    e.year = "Add the four-digit year, like 2016.";
  if (!f.make.trim()) e.make = "Add the make, like Toyota.";
  if (!f.model.trim()) e.model = "Add the model, like RAV4.";
  if (f.mileage.trim() && !/^[\d,\s]+$/.test(f.mileage.trim()))
    e.mileage = "Numbers only. A rough guess is fine.";
  if (f.services.length === 0) e.services = "Pick at least one. Pick Other if you're not sure.";
  if (f.services.includes("Other") && !f.other.trim() && !f.symptoms.trim())
    e.other = "Tell us a little about what you need.";
  if (!f.dropOff) e.dropOff = "Choose how you'd like to bring the car in.";
  if (f.dropOff === "time" && !f.dropTime) e.dropTime = "Pick a drop-off time.";
  if (!f.preferredDay) e.preferredDay = "Choose a day that works for you.";
  if (!f.name.trim()) e.name = "Add your name so we know who to ask for.";
  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone.trim() && !f.email.trim())
    e.phone = "Add a phone number or an email so we can reach you.";
  if (f.phone.trim() && (digits.length < 10 || digits.length > 11))
    e.phone = "That phone number looks short. Include the area code.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    e.email = "That email address looks incomplete.";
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

export default function RequestForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [f, setF] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [days, setDays] = useState<string[]>([]);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Dates are computed in the browser so they follow the visitor's clock.
  useEffect(() => {
    setDays(nextOpenDays(6));
  }, []);

  useEffect(() => {
    if (receipt) doneRef.current?.focus();
  }, [receipt]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const toggleService = (name: string) => {
    set(
      "services",
      f.services.includes(name) ? f.services.filter((s) => s !== name) : [...f.services, name],
    );
  };

  const describedBy = (k: keyof FormState, hint?: string) =>
    [hint, errors[k] ? id(`${k}-err`) : ""].filter(Boolean).join(" ") || undefined;

  const targetOf = (k: keyof FormState) =>
    id(k === "services" ? "svc-0" : k === "dropOff" ? "drop-overnight" : k);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFailure(null);
    if (f.company) return; // bot
    const e = validate(f);
    setErrors(e);
    if (ORDER.some((k) => e[k])) {
      summaryRef.current?.focus();
      return;
    }
    const services = f.services.map((s) =>
      s === "Other" && f.other.trim() ? `Other: ${f.other.trim()}` : s,
    );
    const dropOff =
      f.dropOff === "time" ? `Drop off at ${f.dropTime}` : DROP_OFF[f.dropOff as DropOffKey];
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
        number: ticketNumber(res.id),
        sentAt: new Date(),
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
    const time = receipt.sentAt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    const date = receipt.sentAt.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    return (
      <div className="rs-done" aria-live="polite">
        <div className="rs-done-plate">
          <p className="rs-done-kicker">Request received</p>
          <h3 className="rs-done-title" tabIndex={-1} ref={doneRef}>
            Thank you, {receipt.name.split(" ")[0]}.
          </h3>
          <p className="rs-done-no">
            Request No. <strong>{receipt.number}</strong>
            <span>
              {date} · {time}
            </span>
          </p>
        </div>
        <p className="rs-done-lede">
          {/* EDIT: what happens next */}
          We'll call you by {BRAND.callbackBy} on our next open day with an appointment time or an
          estimate. If you're leaving the car tonight, write the request number on the key envelope.
        </p>
        <dl className="rs-done-list">
          <div>
            <dt>Car</dt>
            <dd>{receipt.vehicle}</dd>
          </div>
          <div>
            <dt>Mileage</dt>
            <dd>{receipt.mileage}</dd>
          </div>
          <div>
            <dt>Needs</dt>
            <dd>{receipt.services.join(", ")}</dd>
          </div>
          <div>
            <dt>In your words</dt>
            <dd>{receipt.symptoms}</dd>
          </div>
          <div>
            <dt>Getting it here</dt>
            <dd>{receipt.dropOff}</dd>
          </div>
          <div>
            <dt>Best day</dt>
            <dd>{receipt.preferredDay}</dd>
          </div>
          <div>
            <dt>We'll reach you at</dt>
            <dd>{receipt.contact}</dd>
          </div>
        </dl>
        <div className="rs-done-actions">
          <button type="button" className="rs-btn rs-btn-quiet" onClick={startOver}>
            Send another request
          </button>
          <a className="rs-link" href={BRAND.phoneHref}>
            Or call {BRAND.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="rs-form" onSubmit={onSubmit} noValidate aria-label="Service request form">
      <div
        ref={summaryRef}
        tabIndex={-1}
        className={errorList.length || failure ? "rs-alert" : "rs-sr"}
        role="alert"
        aria-live="assertive"
      >
        {errorList.length > 0 && (
          <>
            <p>
              <strong>A few answers need a look before we can send this.</strong>
            </p>
            <ul>
              {errorList.map((k) => (
                <li key={k}>
                  <a
                    href={`#${targetOf(k)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(targetOf(k))?.focus();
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

      {/* 1 · The car */}
      <fieldset className="rs-group">
        <legend className="rs-legend">
          <span className="rs-disc">1</span> The car
        </legend>
        <div className="rs-row rs-row-car">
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
          <Field
            label="Mileage"
            id={id("mileage")}
            error={errors.mileage}
            hint="A rough guess is fine"
          >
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

      {/* 2 · What it needs */}
      <fieldset
        className="rs-group"
        aria-describedby={errors.services ? id("services-err") : undefined}
        aria-invalid={Boolean(errors.services)}
      >
        <legend className="rs-legend">
          <span className="rs-disc">2</span> What it needs
        </legend>
        <p className="rs-hint-line">Pick everything that applies.</p>
        <div className="rs-tags">
          {SERVICES.map((name, i) => (
            <label key={name} className="rs-tag" htmlFor={id(`svc-${i}`)}>
              <input
                id={id(`svc-${i}`)}
                type="checkbox"
                checked={f.services.includes(name)}
                onChange={() => toggleService(name)}
              />
              <span className="rs-tag-face">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8.5l3 3 7-7.5" />
                </svg>
                {name}
              </span>
            </label>
          ))}
        </div>
        {errors.services && (
          <p className="rs-err" id={id("services-err")}>
            {errors.services}
          </p>
        )}
        {f.services.includes("Other") && (
          <div className="rs-field rs-mt">
            <label htmlFor={id("other")}>Other, in a few words</label>
            <input
              id={id("other")}
              value={f.other}
              placeholder="Wipers, a battery, a recall letter…"
              onChange={(e) => set("other", e.target.value)}
              aria-invalid={Boolean(errors.other)}
              aria-describedby={describedBy("other")}
            />
            {errors.other && (
              <p className="rs-err" id={id("other-err")}>
                {errors.other}
              </p>
            )}
          </div>
        )}
      </fieldset>

      {/* 3 · What you're noticing */}
      <div className="rs-group">
        <p className="rs-legend" aria-hidden="true">
          <span className="rs-disc">3</span> What you're noticing
        </p>
        <div className="rs-field">
          <label className="rs-sr" htmlFor={id("symptoms")}>
            What you're noticing
          </label>
          <textarea
            id={id("symptoms")}
            rows={5}
            placeholder="When does it happen? Cold mornings, turning left, over 40 mph… Any sound, smell or warning light helps."
            value={f.symptoms}
            onChange={(e) => set("symptoms", e.target.value)}
          />
        </div>
      </div>

      <div className="rs-pair">
        {/* 4 · Getting it here */}
        <fieldset
          className="rs-group"
          aria-describedby={errors.dropOff ? id("dropOff-err") : undefined}
        >
          <legend className="rs-legend">
            <span className="rs-disc">4</span> Getting it here
          </legend>
          <div className="rs-radios">
            {(Object.keys(DROP_OFF) as DropOffKey[]).map((k) => (
              <label key={k} className="rs-radio" htmlFor={id(`drop-${k}`)}>
                <input
                  id={id(`drop-${k}`)}
                  type="radio"
                  name={id("drop")}
                  checked={f.dropOff === k}
                  onChange={() => set("dropOff", k)}
                />
                <span>{k === "time" ? "Pick a drop-off time" : DROP_OFF[k]}</span>
              </label>
            ))}
          </div>
          {errors.dropOff && (
            <p className="rs-err" id={id("dropOff-err")}>
              {errors.dropOff}
            </p>
          )}
          {f.dropOff === "time" && (
            <div className="rs-field rs-mt">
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
                <p className="rs-err" id={id("dropTime-err")}>
                  {errors.dropTime}
                </p>
              )}
            </div>
          )}
        </fieldset>

        {/* 5 · Best day */}
        <div className="rs-group">
          <p className="rs-legend" aria-hidden="true">
            <span className="rs-disc">5</span> Best day
          </p>
          <div className={`rs-field${errors.preferredDay ? " rs-has-err" : ""}`}>
            <label className="rs-sr" htmlFor={id("preferredDay")}>
              Best day
            </label>
            <select
              id={id("preferredDay")}
              value={f.preferredDay}
              onChange={(e) => set("preferredDay", e.target.value)}
              aria-invalid={Boolean(errors.preferredDay)}
              aria-describedby={describedBy("preferredDay", id("day-hint"))}
            >
              <option value="">Choose a day</option>
              <option>First opening you have</option>
              {days.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <p className="rs-hint" id={id("day-hint")}>
              We confirm the day when we call. Nothing is booked until then.
            </p>
            {errors.preferredDay && (
              <p className="rs-err" id={id("preferredDay-err")}>
                {errors.preferredDay}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 6 · How to reach you */}
      <fieldset className="rs-group">
        <legend className="rs-legend">
          <span className="rs-disc">6</span> How to reach you
        </legend>
        <div className="rs-row rs-row-contact">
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
          <Field
            label="Email"
            id={id("email")}
            error={errors.email}
            hint="Optional if you gave a phone"
          >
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
        <div className="rs-hp" aria-hidden="true">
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

      <div className="rs-form-foot">
        <p>
          {/* EDIT: privacy line */}
          We use these details only to call you about this car. No work starts until you say yes to
          a price.
        </p>
        <button type="submit" className="rs-btn" disabled={busy}>
          {busy ? "Sending…" : "Send my request"}
          <svg className="rs-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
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
    <div className={`rs-field${error ? " rs-has-err" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <p className="rs-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="rs-err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}
