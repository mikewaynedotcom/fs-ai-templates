import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import {
  CALL_WINDOWS,
  QUADRANTS,
  QUESTIONS,
  formatDay,
  scoreAnswers,
  upcomingWeekdays,
  weakestTopic,
} from "./assessment";
import { Matrix } from "./Matrix";

type Step = "intro" | number | "result" | "book" | "done";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AssessmentFlow() {
  const [step, setStep] = useState<Step>("intro");
  const [values, setValues] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [wantsCall, setWantsCall] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", note: "", day: "", window: "" });
  type Errs = Partial<Record<"name" | "email" | "day" | "window", string>>;
  const [errors, setErrors] = useState<Errs>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const shown = useRef(`intro-true`);

  const days = useMemo(() => upcomingWeekdays(10), []);
  const result = useMemo(
    () => (values.every((v) => v !== null) ? scoreAnswers(values as number[]) : null),
    [values],
  );
  const quad = result ? QUADRANTS[result.quadrant] : null;
  const weakest = result ? weakestTopic(result.answers) : null;

  useEffect(() => {
    const key = `${step}-${wantsCall}`;
    if (shown.current === key) return; // first render (and StrictMode re-runs) don't move focus
    shown.current = key;
    headRef.current?.focus({ preventScroll: true });
    headRef.current?.closest(".nx-flow")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, wantsCall]);

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: "" }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!result || !quad) return;
    const next: Errs = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!EMAIL.test(form.email.trim())) next.email = "Please add an email we can reply to.";
    if (wantsCall && !form.day) next.day = "Please pick a day.";
    if (wantsCall && !form.window) next.window = "Please pick a time window.";
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setSending(true);
    setSendError(null);
    try {
      await submitLead({
        kind: "assessment",
        name: form.name.trim(),
        email: form.email.trim(),
        ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
        ...(form.note.trim() ? { message: form.note.trim() } : {}),
        status: wantsCall ? "booked" : "assessment",
        details: {
          answers: result.answers,
          scores: result.scores,
          quadrant: result.quadrant,
          quadrantLabel: quad.label,
          recommendedService: quad.service,
          callDay: wantsCall ? form.day : null,
          callWindow: wantsCall ? form.window : null,
          business: form.business.trim() || null,
        },
      });
      setStep("done");
    } catch (err) {
      setSendError(err instanceof Error ? err.message : "That didn't send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function restart() {
    setValues(QUESTIONS.map(() => null));
    setForm({ name: "", email: "", phone: "", business: "", note: "", day: "", window: "" });
    setErrors({});
    setWantsCall(true);
    setStep(0);
  }

  // ---------- intro ----------
  if (step === "intro") {
    return (
      <div className="nx-flow nx-flow--intro">
        <h3 ref={headRef} tabIndex={-1} className="nx-flow-title">
          Six questions. <em>About three minutes.</em>
        </h3>
        <p>
          One question per screen, four answers each. There are no wrong answers and nothing is sent until the
          end, when you decide whether to book a call.
        </p>
        <button type="button" className="nx-btn" onClick={() => setStep(0)}>
          Start the assessment <Arrow />
        </button>
      </div>
    );
  }

  // ---------- questions ----------
  if (typeof step === "number") {
    const q = QUESTIONS[step]!;
    const chosen = values[step];
    const name = `q-${q.id}`;
    return (
      <div className="nx-flow">
        <Progress at={step} />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (chosen === null) return;
            setStep(step === QUESTIONS.length - 1 ? "result" : step + 1);
          }}
        >
          <fieldset className="nx-q">
            <legend className="nx-q-legend">
              <span className="nx-q-topic">{q.topic}</span>
              <h3 ref={headRef} tabIndex={-1} className="nx-flow-title">
                {q.prompt}
              </h3>
            </legend>
            <div className="nx-options">
              {q.options.map((opt, i) => (
                <label key={opt} className={`nx-option ${chosen === i ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name={name}
                    value={i}
                    checked={chosen === i}
                    onChange={() => setValues((v) => v.map((x, j) => (j === step ? i : x)))}
                  />
                  <span className="nx-option-mark" aria-hidden="true" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="nx-flow-nav">
            <button
              type="button"
              className="nx-link"
              onClick={() => setStep(step === 0 ? "intro" : step - 1)}
            >
              ← Back
            </button>
            <button type="submit" className="nx-btn" disabled={chosen === null}>
              {step === QUESTIONS.length - 1 ? "See where you stand" : "Next question"} <Arrow />
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ---------- result ----------
  if (step === "result" && result && quad) {
    return (
      <div className="nx-flow nx-result">
        <div className="nx-result-plot">
          <Matrix scores={result.scores} title="Your result" />
        </div>
        <div className="nx-result-read">
          <p className="nx-kicker">Your read</p>
          <h3 ref={headRef} tabIndex={-1} className="nx-flow-title">
            <em>{quad.label}.</em>
          </h3>
          <p>{quad.read}</p>
          {weakest && (
            <p className="nx-aside">
              Your shakiest answer was about <strong>{weakest.toLowerCase()}</strong>. We would start there on the
              call.
            </p>
          )}
          <div className="nx-rec">
            <span className="nx-kicker">Where we would begin</span>
            <span className="nx-rec-name">{quad.service}</span>
          </div>
          <div className="nx-flow-nav nx-flow-nav--stack">
            <button
              type="button"
              className="nx-btn"
              onClick={() => {
                setWantsCall(true);
                setStep("book");
              }}
            >
              Book a discovery call <Arrow />
            </button>
            <button
              type="button"
              className="nx-link"
              onClick={() => {
                setWantsCall(false);
                setStep("book");
              }}
            >
              Not ready for a call? Email me this read
            </button>
          </div>
          <button type="button" className="nx-link nx-link--quiet" onClick={restart}>
            Start over
          </button>
        </div>
      </div>
    );
  }

  // ---------- book ----------
  if (step === "book" && result && quad) {
    return (
      <div className="nx-flow">
        <p className="nx-kicker">
          {quad.label} · {quad.service}
        </p>
        <h3 ref={headRef} tabIndex={-1} className="nx-flow-title">
          {wantsCall ? (
            <>
              Pick a day for a <em>30-minute</em> call.
            </>
          ) : (
            <>
              Where should we <em>send your read?</em>
            </>
          )}
        </h3>
        <form className="nx-form" onSubmit={onSubmit} noValidate>
          {wantsCall && (
            <>
              <fieldset className="nx-field">
                <legend className="nx-label">Day</legend>
                <div className="nx-chips" aria-describedby={errors.day ? "err-day" : undefined}>
                  {days.map((d) => (
                    <label key={d} className={`nx-chip ${form.day === d ? "is-on" : ""}`}>
                      <input type="radio" name="day" value={d} checked={form.day === d} onChange={() => set("day", d)} />
                      {formatDay(d)}
                    </label>
                  ))}
                </div>
                {errors.day && <p className="nx-err" id="err-day">{errors.day}</p>}
              </fieldset>
              <fieldset className="nx-field">
                <legend className="nx-label">Time window (Eastern)</legend>
                <div className="nx-chips nx-chips--wide">
                  {CALL_WINDOWS.map((w) => (
                    <label key={w} className={`nx-chip ${form.window === w ? "is-on" : ""}`}>
                      <input type="radio" name="window" value={w} checked={form.window === w} onChange={() => set("window", w)} />
                      {w}
                    </label>
                  ))}
                </div>
                {errors.window && <p className="nx-err">{errors.window}</p>}
              </fieldset>
            </>
          )}
          <div className="nx-grid2">
            <Field id="f-name" label="Your name" value={form.name} onChange={(v) => set("name", v)} error={errors.name} autoComplete="name" />
            <Field id="f-business" label="Business name" optional value={form.business} onChange={(v) => set("business", v)} autoComplete="organization" />
            <Field id="f-email" label="Email" type="email" value={form.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" />
            <Field id="f-phone" label="Phone" optional type="tel" value={form.phone} onChange={(v) => set("phone", v)} autoComplete="tel" />
          </div>
          <div className="nx-field">
            <label className="nx-label" htmlFor="f-note">
              Anything we should know first? <span className="nx-opt">optional</span>
            </label>
            <textarea id="f-note" rows={3} value={form.note} onChange={(e) => set("note", e.target.value)} />
          </div>
          {sendError && (
            <p className="nx-err" role="alert">
              {sendError}
            </p>
          )}
          <div className="nx-flow-nav">
            <button type="button" className="nx-link" onClick={() => setStep("result")}>
              ← Back to your read
            </button>
            <button type="submit" className="nx-btn" disabled={sending}>
              {sending ? "Sending…" : wantsCall ? "Request this time" : "Send me the read"} <Arrow />
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ---------- done ----------
  const firstName = form.name.trim().split(/\s+/)[0];
  return (
    <div className="nx-flow nx-done" role="status">
      <p className="nx-kicker">Received</p>
      <h3 ref={headRef} tabIndex={-1} className="nx-flow-title">
        Thank you, <em>{firstName || "and talk soon"}.</em>
      </h3>
      {/* EDIT: what happens after a request, in your own words */}
      {wantsCall ? (
        <p>
          We have pencilled in {formatDay(form.day, "long")}, {form.window.toLowerCase()}. Within one working day
          we'll email {form.email} with an exact time and a short note on what we'd like to cover. If the time
          doesn't suit, just reply and we'll move it.
        </p>
      ) : (
        <p>
          We'll email your read to {form.email} within one working day, with a few notes on where we'd start. No
          follow-up sequence. If you'd like a call later, reply to that email.
        </p>
      )}
      <button type="button" className="nx-link" onClick={restart}>
        Take the assessment again
      </button>
    </div>
  );
}

function Progress({ at }: { at: number }) {
  return (
    <div className="nx-progress" aria-label={`Question ${at + 1} of ${QUESTIONS.length}`}>
      <span className="nx-progress-count">
        {String(at + 1).padStart(2, "0")} <span>/ {String(QUESTIONS.length).padStart(2, "0")}</span>
      </span>
      <span className="nx-progress-ticks" aria-hidden="true">
        {QUESTIONS.map((q, i) => (
          <i key={q.id} className={i <= at ? "is-on" : ""} />
        ))}
      </span>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  optional,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  optional?: boolean | undefined;
  type?: string | undefined;
  autoComplete?: string | undefined;
}) {
  return (
    <div className="nx-field">
      <label className="nx-label" htmlFor={id}>
        {label} {optional && <span className="nx-opt">optional</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p className="nx-err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="nx-arrow" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M1 6h17M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
