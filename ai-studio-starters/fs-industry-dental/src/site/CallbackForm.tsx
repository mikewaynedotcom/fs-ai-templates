import { useId, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import type { Service } from "./services";

type Fields = {
  name: string;
  phone: string;
  email: string;
  patientType: string;
  insurance: string;
  bestTime: string;
  note: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", patientType: "", insurance: "", bestTime: "", note: "" };

// EDIT: call windows offered to patients.
const TIMES = ["Morning, 8 to 11", "Midday, 11 to 2", "Afternoon, 2 to 5", "After 5 pm", "Any time"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please add your name.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Please add a phone number we can call, with area code.";
  if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "That email doesn't look right.";
  if (!f.patientType) e.patientType = "Let us know if you've been here before.";
  if (!f.bestTime) e.bestTime = "Pick a time that works for a call.";
  return e;
}

export function CallbackForm({ service }: { service: Service }) {
  const uid = useId();
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<string | null>(null);
  const [done, setDone] = useState<{ first: string; time: string } | null>(null);

  const set = (k: keyof Fields) => (v: string) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };
  const id = (k: string) => `${uid}-${k}`;

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    setBusy(true);
    setFail(null);
    try {
      await submitLead({
        kind: "callback",
        pipeline: service.urgent ? "emergency" : "callbacks",
        name: f.name.trim(),
        phone: f.phone.trim(),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        ...(f.note.trim() ? { message: f.note.trim() } : {}),
        details: {
          service: service.label,
          patientType: f.patientType,
          insurance: f.insurance.trim() || "Not given",
          bestTime: f.bestTime,
        },
        source: "website",
      });
      setDone({ first: f.name.trim().split(/\s+/)[0] ?? f.name.trim(), time: f.bestTime });
      setF(EMPTY);
    } catch (err) {
      setFail(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="cb-done" role="status" aria-live="polite">
        <svg className="cb-done-arc" viewBox="0 0 120 40" aria-hidden="true">
          <path d="M6 10 Q60 46 114 10" />
        </svg>
        <p className="cb-done-title">Thank you, {done.first}.</p>
        <p>
          We have your request for <strong>{service.label.toLowerCase()}</strong>. Someone from our front desk will call
          you {done.time === "Any time" ? "soon" : `in the ${(done.time.split(",")[0] ?? done.time).toLowerCase()} window`}, usually
          within one business day.
        </p>
        <p className="hand cb-done-note">Talk soon!</p>
        <button type="button" className="btn-quiet" onClick={() => setDone(null)}>
          Send another request
        </button>
      </div>
    );
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span className="cb-error" id={id(k) + "-err"}>
        {errors[k]}
      </span>
    ) : null;
  const described = (k: keyof Fields) => (errors[k] ? id(k) + "-err" : undefined);

  return (
    <form className="cb-form" onSubmit={onSubmit} noValidate aria-label={`Request a callback about ${service.label}`}>
      <p className="cb-title">Request a callback</p>

      <fieldset className="cb-field cb-choice" aria-describedby={described("patientType")}>
        <legend>Have you been to our studio before?</legend>
        <div className="cb-pills">
          {["New patient", "Existing patient"].map((v, i) => (
            <label key={v} className="cb-pill">
              <input
                type="radio"
                name={id("ptype")}
                id={i === 0 ? id("patientType") : undefined}
                value={v}
                checked={f.patientType === v}
                onChange={() => set("patientType")(v)}
              />
              <span>{v === "New patient" ? "No, I'm new" : "Yes, I'm a patient"}</span>
            </label>
          ))}
        </div>
        {err("patientType")}
      </fieldset>

      <div className="cb-row">
        <div className="cb-field">
          <label htmlFor={id("name")}>Your name</label>
          <input
            id={id("name")}
            autoComplete="name"
            value={f.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={described("name")}
          />
          {err("name")}
        </div>
        <div className="cb-field">
          <label htmlFor={id("phone")}>Phone</label>
          <input
            id={id("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={f.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={described("phone")}
          />
          {err("phone")}
        </div>
      </div>

      <div className="cb-row">
        <div className="cb-field">
          <label htmlFor={id("bestTime")}>Best time to call</label>
          <select
            id={id("bestTime")}
            value={f.bestTime}
            onChange={(e) => set("bestTime")(e.target.value)}
            aria-invalid={Boolean(errors.bestTime)}
            aria-describedby={described("bestTime")}
          >
            <option value="">Choose a time</option>
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err("bestTime")}
        </div>
        <div className="cb-field">
          <label htmlFor={id("insurance")}>
            Insurance <span className="cb-opt">optional</span>
          </label>
          <input
            id={id("insurance")}
            value={f.insurance}
            placeholder="Plan name, or none"
            onChange={(e) => set("insurance")(e.target.value)}
          />
        </div>
      </div>

      <div className="cb-field">
        <label htmlFor={id("email")}>
          Email <span className="cb-opt">optional</span>
        </label>
        <input
          id={id("email")}
          type="email"
          autoComplete="email"
          value={f.email}
          onChange={(e) => set("email")(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={described("email")}
        />
        {err("email")}
      </div>

      <div className="cb-field">
        <label htmlFor={id("note")}>
          Anything we should know? <span className="cb-opt">optional</span>
        </label>
        <textarea
          id={id("note")}
          rows={3}
          maxLength={400}
          placeholder={service.urgent ? "Where it hurts, and since when" : "A worry, a question, a tooth that bugs you"}
          value={f.note}
          onChange={(e) => set("note")(e.target.value)}
        />
      </div>

      {fail && (
        <p className="cb-fail" role="alert">
          {fail}
        </p>
      )}

      <div className="cb-submit">
        <button type="submit" className="btn-solid" disabled={busy}>
          {busy ? "Sending" : "Request a callback"}
        </button>
        <p className="cb-fine">We only use your number to call you about this visit.</p>
      </div>
    </form>
  );
}
