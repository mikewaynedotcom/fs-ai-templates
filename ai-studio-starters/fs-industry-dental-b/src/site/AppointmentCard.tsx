import { useId, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import type { Service } from "./services";

/* The signature piece: every service page ends with a perforated appointment card.
   The left stub fills in as the patient types; the right side holds the callback form.
   A dashed tear line with two round notches separates them. */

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

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  patientType: "",
  insurance: "",
  bestTime: "",
  note: "",
};

// EDIT: call windows offered to patients.
const TIMES = [
  "Morning, 8 to 11",
  "Midday, 11 to 2",
  "Afternoon, 2 to 5",
  "After 5 pm",
  "Any time",
];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please add your name.";
  if (f.phone.replace(/\D/g, "").length < 10)
    e.phone = "Please add a phone number we can call, with area code.";
  if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim()))
    e.email = "That email doesn't look right.";
  if (!f.patientType) e.patientType = "Let us know if you've been here before.";
  if (!f.bestTime) e.bestTime = "Pick a time that works for a call.";
  return e;
}

function windowWords(time: string) {
  if (!time || time === "Any time") return "soon";
  return `in the ${(time.split(",")[0] ?? time).toLowerCase()} window`;
}

export function AppointmentCard({ service }: { service: Service }) {
  const uid = useId();
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<string | null>(null);
  const [done, setDone] = useState<{
    name: string;
    first: string;
    time: string;
    patientType: string;
  } | null>(null);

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
      const name = f.name.trim();
      setDone({
        name,
        first: name.split(/\s+/)[0] ?? name,
        time: f.bestTime,
        patientType: f.patientType,
      });
      setF(EMPTY);
    } catch (err) {
      setFail(err instanceof Error ? err.message : "Something went wrong. Please call us instead.");
    } finally {
      setBusy(false);
    }
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span className="ac-error" id={id(k) + "-err"}>
        {errors[k]}
      </span>
    ) : null;
  const described = (k: keyof Fields) => (errors[k] ? id(k) + "-err" : undefined);

  // What the stub shows: live while typing, fixed once sent.
  const stubName = done ? done.name : f.name.trim();
  const stubTime = done ? done.time : f.bestTime;
  const stubType = done ? done.patientType : f.patientType;

  return (
    <section className={`apcard ${done ? "is-done" : ""}`} aria-labelledby={id("title")}>
      <div className="ac-sheet">
        <div className="ac-stub" aria-hidden="true">
          <p className="ac-stub-kicker">Appointment card</p>
          <p className="ac-stub-name">{BRAND.name}</p>
          <dl className="ac-stub-lines">
            <div>
              <dt>For</dt>
              <dd>{service.label}</dd>
            </div>
            <div>
              <dt>Patient</dt>
              <dd>{stubName || " "}</dd>
            </div>
            <div>
              <dt>Visit</dt>
              <dd>{stubType || " "}</dd>
            </div>
            <div>
              <dt>Call me</dt>
              <dd>{stubTime || " "}</dd>
            </div>
          </dl>
          <p className="ac-stub-foot">{done ? "Callback requested" : service.length}</p>
        </div>

        <div className="ac-tear" aria-hidden="true" />

        <div className="ac-main">
          {done ? (
            <div className="ac-done" role="status" aria-live="polite">
              <h2 className="ac-title" id={id("title")}>
                Thank you, {done.first}.
              </h2>
              <p>
                We have your request for <strong>{service.label.toLowerCase()}</strong>. Someone
                from our front desk will call you {windowWords(done.time)}, usually within one
                business day.
              </p>
              <p className="ac-done-small">
                Keep this card in mind. We will book the visit together on the phone.
              </p>
              <button type="button" className="btn-line" onClick={() => setDone(null)}>
                Send another request
              </button>
            </div>
          ) : (
            <form className="ac-form" onSubmit={onSubmit} noValidate aria-describedby={id("intro")}>
              <h2 className="ac-title" id={id("title")}>
                Request a callback
              </h2>
              <p className="ac-intro" id={id("intro")}>
                Leave your number. We call you back and book the visit together.
              </p>

              <fieldset className="ac-field" aria-describedby={described("patientType")}>
                <legend>Have you been to the studio before?</legend>
                <div className="ac-choices">
                  {["New patient", "Existing patient"].map((v, i) => (
                    <label key={v} className="ac-choice">
                      <input
                        type="radio"
                        name={id("ptype")}
                        id={i === 0 ? id("patientType") : undefined}
                        value={v}
                        checked={f.patientType === v}
                        onChange={() => set("patientType")(v)}
                      />
                      <span>{v === "New patient" ? "No, I'm new" : "Yes, I've been before"}</span>
                    </label>
                  ))}
                </div>
                {err("patientType")}
              </fieldset>

              <div className="ac-pair">
                <div className="ac-field">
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
                <div className="ac-field">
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

              <div className="ac-pair">
                <div className="ac-field">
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
                <div className="ac-field">
                  <label htmlFor={id("insurance")}>
                    Insurance <span className="ac-opt">optional</span>
                  </label>
                  <input
                    id={id("insurance")}
                    value={f.insurance}
                    placeholder="Plan name, or none"
                    onChange={(e) => set("insurance")(e.target.value)}
                  />
                </div>
              </div>

              <div className="ac-field">
                <label htmlFor={id("email")}>
                  Email <span className="ac-opt">optional</span>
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

              <div className="ac-field">
                <label htmlFor={id("note")}>
                  Anything we should know? <span className="ac-opt">optional</span>
                </label>
                <textarea
                  id={id("note")}
                  rows={3}
                  maxLength={400}
                  placeholder={
                    service.urgent
                      ? "Where it hurts, and since when"
                      : "A worry, a question, a tooth that bothers you"
                  }
                  value={f.note}
                  onChange={(e) => set("note")(e.target.value)}
                />
              </div>

              {fail && (
                <p className="ac-fail" role="alert">
                  {fail}
                </p>
              )}

              <div className="ac-submit">
                <button type="submit" className="btn-solid" disabled={busy}>
                  {busy ? "Sending" : "Request a callback"}
                </button>
                <p className="ac-fine">We only use your number to call you about this visit.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
