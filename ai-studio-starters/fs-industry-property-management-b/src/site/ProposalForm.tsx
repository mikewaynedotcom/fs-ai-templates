import { useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { Arrow } from "./Drawings";

// EDIT: the choices owners pick from. Labels are what staff see on the dashboard.
const BUILDING_TYPES = [
  "Brownstone or townhouse",
  "Two-to-four family",
  "Walk-up, 5 to 20 units",
  "Mixed-use with a storefront",
  "Single condo or co-op unit",
];
const NEIGHBORHOODS = [
  "Bedford-Stuyvesant",
  "Boerum Hill",
  "Brooklyn Heights",
  "Bushwick",
  "Carroll Gardens",
  "Clinton Hill",
  "Cobble Hill",
  "Crown Heights",
  "Ditmas Park",
  "Fort Greene",
  "Greenpoint",
  "Park Slope",
  "Prospect Heights",
  "Prospect Lefferts Gardens",
  "Sunset Park",
  "Williamsburg",
  "Windsor Terrace",
  "Somewhere else in Brooklyn",
];
const MANAGEMENT = [
  "I manage it myself",
  "Switching from another manager",
  "Just bought, or buying soon",
];
const HEADACHES = [
  "Late or missed rent",
  "Repair calls at all hours",
  "Finding contractors who show up",
  "City violations and notices",
  "Vacancies and lease renewals",
  "Heating season and the boiler",
  "Bookkeeping for tax time",
  "A tenant situation I need help with",
];

type Fields = {
  buildingType: string;
  units: string;
  neighborhood: string;
  management: string;
  headaches: string[];
  notes: string;
  name: string;
  email: string;
  phone: string;
  reachBy: string;
};
const EMPTY: Fields = {
  buildingType: "",
  units: "",
  neighborhood: "",
  management: "",
  headaches: [],
  notes: "",
  name: "",
  email: "",
  phone: "",
  reachBy: "Phone call",
};
const STEPS = ["The building", "Main headaches", "How to reach you"];
type Errors = Partial<Record<keyof Fields, string | undefined>>;

function validate(step: number, f: Fields): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!f.buildingType) e.buildingType = "Pick the closest match.";
    const n = Number(f.units);
    if (!f.units.trim() || !Number.isFinite(n) || n < 1 || n > 500)
      e.units = "Add the number of units, from 1 up.";
    if (!f.neighborhood) e.neighborhood = "Choose a neighborhood.";
    if (!f.management) e.management = "Let us know how it's run today.";
  }
  if (step === 2) {
    if (!f.name.trim()) e.name = "Please add your name.";
    if (!f.email.trim() && !f.phone.trim())
      e.phone = "Add a phone number or an email so we can reply.";
    if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim()))
      e.email = "That email looks incomplete.";
  }
  return e;
}

export default function ProposalForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };
  const toggleHeadache = (h: string) =>
    set(
      "headaches",
      f.headaches.includes(h) ? f.headaches.filter((x) => x !== h) : [...f.headaches, h],
    );

  const next = () => {
    const e = validate(step, f);
    setErrors(e);
    if (Object.values(e).some(Boolean)) {
      focusFirstError();
      return;
    }
    setStep((s) => s + 1);
    scrollToForm();
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (step < 2) return next();
    const e = validate(2, f);
    setErrors(e);
    if (Object.values(e).some(Boolean)) return focusFirstError();
    setSending(true);
    setFailure(null);
    try {
      await submitLead({
        kind: "proposal",
        pipeline: "owners",
        status: "new",
        name: f.name.trim(),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        ...(f.notes.trim() ? { message: f.notes.trim() } : {}),
        details: {
          buildingType: f.buildingType,
          units: Number(f.units),
          neighborhood: f.neighborhood,
          management: f.management,
          headaches: f.headaches,
          reachBy: f.reachBy,
        },
      });
      setDone(f.name.trim().split(/\s+/)[0] ?? "");
      scrollToForm();
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "That didn't go through. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (done !== null) {
    return (
      <div className="kl-form kl-form--done" role="status" aria-live="polite" id="proposal-form">
        <p className="kl-eyebrow">Request received</p>
        <h3 className="kl-form__title">
          Thank you{done ? `, ${done}` : ""}. Your building is on our list.
        </h3>
        <ol className="kl-next">
          <li>
            <strong>Within one business day</strong> someone from our team calls or writes to set up
            a walkthrough.
          </li>
          <li>
            <strong>At the walkthrough</strong> we look at the building with you and ask about the
            tenants, the systems and the paperwork.
          </li>
          <li>
            <strong>After that</strong> you get a written proposal with our fee and exactly what's
            covered.
          </li>
        </ol>
        <button
          type="button"
          className="kl-btn kl-btn--quiet"
          onClick={() => {
            setF(EMPTY);
            setStep(0);
            setDone(null);
          }}
        >
          Send a request for another building
        </button>
      </div>
    );
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p className="kl-field__error" id={`pf-${k}-err`}>
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `pf-${k}-err` } : {};

  return (
    <form className="kl-form" id="proposal-form" onSubmit={onSubmit} noValidate>
      <ol className="kl-steps" aria-label="Request steps">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className={i === step ? "is-current" : i < step ? "is-done" : ""}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="kl-steps__n">{i + 1}</span>
            <span className="kl-steps__label">{s}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="kl-form__body">
          <fieldset className="kl-field" {...aria("buildingType")}>
            <legend className="kl-field__label">What kind of building is it?</legend>
            <div className="kl-chips">
              {BUILDING_TYPES.map((t) => (
                <label key={t} className="kl-chip">
                  <input
                    type="radio"
                    name="buildingType"
                    value={t}
                    checked={f.buildingType === t}
                    onChange={() => set("buildingType", t)}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            {err("buildingType")}
          </fieldset>

          <div className="kl-row">
            <div className="kl-field kl-field--narrow">
              <label className="kl-field__label" htmlFor="pf-units">
                Number of units
              </label>
              <input
                id="pf-units"
                className="kl-input"
                type="number"
                inputMode="numeric"
                min={1}
                value={f.units}
                onChange={(e) => set("units", e.target.value)}
                {...aria("units")}
              />
              {err("units")}
            </div>
            <div className="kl-field">
              <label className="kl-field__label" htmlFor="pf-neighborhood">
                Neighborhood
              </label>
              <select
                id="pf-neighborhood"
                className="kl-input kl-select"
                value={f.neighborhood}
                onChange={(e) => set("neighborhood", e.target.value)}
                {...aria("neighborhood")}
              >
                <option value="">Choose one</option>
                {NEIGHBORHOODS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
              {err("neighborhood")}
            </div>
          </div>

          <fieldset className="kl-field" {...aria("management")}>
            <legend className="kl-field__label">How is it run today?</legend>
            <div className="kl-chips">
              {MANAGEMENT.map((m) => (
                <label key={m} className="kl-chip">
                  <input
                    type="radio"
                    name="management"
                    value={m}
                    checked={f.management === m}
                    onChange={() => set("management", m)}
                  />
                  <span>{m}</span>
                </label>
              ))}
            </div>
            {err("management")}
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div className="kl-form__body">
          <fieldset className="kl-field">
            <legend className="kl-field__label">Which of these take up your time right now?</legend>
            <p className="kl-field__hint">
              Tick as many as you like. This tells us where to start.
            </p>
            <div className="kl-checks">
              {HEADACHES.map((h) => (
                <label key={h} className="kl-check">
                  <input
                    type="checkbox"
                    checked={f.headaches.includes(h)}
                    onChange={() => toggleHeadache(h)}
                  />
                  <span className="kl-check__box" aria-hidden="true" />
                  <span>{h}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="kl-field">
            <label className="kl-field__label" htmlFor="pf-notes">
              Anything else we should know? <span className="kl-optional">Optional</span>
            </label>
            <textarea
              id="pf-notes"
              className="kl-input kl-textarea"
              rows={4}
              value={f.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="A vacancy coming up, a boiler on its last legs, a lease you're unsure about."
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="kl-form__body">
          <div className="kl-field">
            <label className="kl-field__label" htmlFor="pf-name">
              Your name
            </label>
            <input
              id="pf-name"
              className="kl-input"
              autoComplete="name"
              value={f.name}
              onChange={(e) => set("name", e.target.value)}
              {...aria("name")}
            />
            {err("name")}
          </div>
          <div className="kl-row">
            <div className="kl-field">
              <label className="kl-field__label" htmlFor="pf-phone">
                Phone
              </label>
              <input
                id="pf-phone"
                className="kl-input"
                type="tel"
                autoComplete="tel"
                value={f.phone}
                onChange={(e) => set("phone", e.target.value)}
                {...aria("phone")}
              />
              {err("phone")}
            </div>
            <div className="kl-field">
              <label className="kl-field__label" htmlFor="pf-email">
                Email
              </label>
              <input
                id="pf-email"
                className="kl-input"
                type="email"
                autoComplete="email"
                value={f.email}
                onChange={(e) => set("email", e.target.value)}
                {...aria("email")}
              />
              {err("email")}
            </div>
          </div>
          <fieldset className="kl-field">
            <legend className="kl-field__label">Best way to reach you</legend>
            <div className="kl-chips">
              {["Phone call", "Text", "Email"].map((m) => (
                <label key={m} className="kl-chip">
                  <input
                    type="radio"
                    name="reachBy"
                    value={m}
                    checked={f.reachBy === m}
                    onChange={() => set("reachBy", m)}
                  />
                  <span>{m}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="kl-field__hint">We only use your details to reply about this building.</p>
        </div>
      )}

      {failure && (
        <p className="kl-form__failure" role="alert">
          {failure}
        </p>
      )}

      <div className="kl-form__actions">
        {step > 0 && (
          <button
            type="button"
            className="kl-btn kl-btn--quiet"
            onClick={() => setStep((s) => s - 1)}
          >
            Back
          </button>
        )}
        {step < 2 ? (
          <button type="button" className="kl-btn" onClick={next}>
            Next: {STEPS[step + 1]}
            <Arrow />
          </button>
        ) : (
          <button type="submit" className="kl-btn" disabled={sending}>
            {sending ? "Sending…" : "Send my proposal request"}
            {!sending && <Arrow />}
          </button>
        )}
      </div>
    </form>
  );
}

function scrollToForm() {
  requestAnimationFrame(() => {
    const el = document.getElementById("proposal-form");
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
function focusFirstError() {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>('#proposal-form [aria-invalid="true"]');
    if (!el) return;
    const input = el.matches("fieldset") ? el.querySelector<HTMLElement>("input") : el;
    input?.focus();
  });
}
