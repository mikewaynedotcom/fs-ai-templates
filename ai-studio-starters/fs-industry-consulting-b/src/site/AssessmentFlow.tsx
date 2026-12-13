import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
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
import { FieldMap } from "./FieldMap";

// The assessment is a stack of index cards. Each answer flips the top card forward
// and the next one comes up. Logic, scoring and the saved record are unchanged.
type Step = "intro" | number | "result" | "book" | "done";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const pad = (n: number) => String(n).padStart(2, "0");

export function AssessmentFlow() {
  const [step, setStep] = useState<Step>("intro");
  const [values, setValues] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [wantsCall, setWantsCall] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    note: "",
    day: "",
    window: "",
  });
  type Errs = Partial<Record<"name" | "email" | "day" | "window", string>>;
  const [errors, setErrors] = useState<Errs>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<{ key: number; label: string; title: string } | null>(
    null,
  );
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
    const deck = headRef.current?.closest(".mf-deck");
    if (deck && deck.getBoundingClientRect().top < 0)
      deck.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, wantsCall]);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(null), 560);
    return () => window.clearTimeout(t);
  }, [leaving]);

  /** Move forward and let the current card fall away. */
  function flipTo(next: Step, label: string, title: string) {
    setLeaving({ key: Date.now(), label, title });
    setStep(next);
  }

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
      flipTo(
        "done",
        "Booking card",
        wantsCall ? "Pick a day for a 30-minute call." : "Where should we send your read?",
      );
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

  // How many blank cards still sit under the top one.
  const under =
    typeof step === "number"
      ? Math.min(4, QUESTIONS.length - step - 1)
      : step === "intro"
        ? 4
        : step === "done"
          ? 0
          : 1;

  let card: ReactNode;

  // ---------- intro ----------
  if (step === "intro") {
    card = (
      <Card label="Before you start" no="00">
        <h3 ref={headRef} tabIndex={-1} className="mf-card-title">
          Six cards. About three minutes.
        </h3>
        <p className="mf-card-text">
          One question per card, four answers each. Go with your first instinct. Nothing is sent
          until the last card, when you decide whether to book a call.
        </p>
        <div className="mf-card-nav">
          <span />
          <button
            type="button"
            className="mf-btn"
            onClick={() => flipTo(0, "Before you start", "Six cards. About three minutes.")}
          >
            Turn the first card <Arrow />
          </button>
        </div>
      </Card>
    );
  }

  // ---------- questions ----------
  else if (typeof step === "number") {
    const q = QUESTIONS[step]!;
    const chosen = values[step];
    const name = `q-${q.id}`;
    const last = step === QUESTIONS.length - 1;
    card = (
      <Card
        label={`Card ${pad(step + 1)} of ${pad(QUESTIONS.length)} · ${q.topic}`}
        no={pad(step + 1)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (chosen === null) return;
            flipTo(last ? "result" : step + 1, `Card ${pad(step + 1)}`, q.prompt);
          }}
        >
          <fieldset className="mf-q">
            <legend className="mf-q-legend">
              <h3 ref={headRef} tabIndex={-1} className="mf-card-title">
                {q.prompt}
              </h3>
            </legend>
            <div className="mf-options">
              {q.options.map((opt, i) => (
                <label key={opt} className={`mf-option ${chosen === i ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name={name}
                    value={i}
                    checked={chosen === i}
                    onChange={() => setValues((v) => v.map((x, j) => (j === step ? i : x)))}
                  />
                  <span className="mf-option-box" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M3.5 10.5c2 1.4 3.4 3 4.4 5.2C9.8 10.6 12.6 6.4 17 3.2" />
                    </svg>
                  </span>
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mf-card-nav">
            <button
              type="button"
              className="mf-link"
              onClick={() => setStep(step === 0 ? "intro" : step - 1)}
            >
              Back a card
            </button>
            <button type="submit" className="mf-btn" disabled={chosen === null}>
              {last ? "See your position" : "Next card"} <Arrow />
            </button>
          </div>
        </form>
      </Card>
    );
  }

  // ---------- result ----------
  else if (step === "result" && result && quad) {
    card = (
      <Card label="Your position" no="07" wide>
        <div className="mf-result">
          <div className="mf-result-map">
            <FieldMap scores={result.scores} title="Your position" />
          </div>
          <div className="mf-result-read">
            <h3 ref={headRef} tabIndex={-1} className="mf-card-title">
              {quad.label}.
            </h3>
            <p className="mf-card-text">{quad.read}</p>
            {weakest && (
              <p className="mf-scribble">
                Shakiest answer: {weakest.toLowerCase()}. We would start there on the call.
              </p>
            )}
            <p className="mf-rec">
              <span className="mf-mono-label">Where we would begin</span>
              <span className="mf-rec-name">{quad.service}</span>
            </p>
            <div className="mf-card-nav mf-card-nav--stack">
              <button
                type="button"
                className="mf-btn"
                onClick={() => {
                  setWantsCall(true);
                  setStep("book");
                }}
              >
                Book a discovery call <Arrow />
              </button>
              <button
                type="button"
                className="mf-link"
                onClick={() => {
                  setWantsCall(false);
                  setStep("book");
                }}
              >
                Not ready for a call? Email me this read
              </button>
              <button type="button" className="mf-link mf-link--quiet" onClick={restart}>
                Start the cards again
              </button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // ---------- book ----------
  else if (step === "book" && result && quad) {
    card = (
      <Card label={`${quad.label} · ${quad.service}`} no="08" wide>
        <h3 ref={headRef} tabIndex={-1} className="mf-card-title">
          {wantsCall ? "Pick a day for a 30-minute call." : "Where should we send your read?"}
        </h3>
        <form className="mf-form" onSubmit={onSubmit} noValidate>
          {wantsCall && (
            <>
              <fieldset className="mf-field">
                <legend className="mf-label">Day</legend>
                <div className="mf-chips" aria-describedby={errors.day ? "err-day" : undefined}>
                  {days.map((d) => (
                    <label key={d} className={`mf-chip ${form.day === d ? "is-on" : ""}`}>
                      <input
                        type="radio"
                        name="day"
                        value={d}
                        checked={form.day === d}
                        onChange={() => set("day", d)}
                      />
                      {formatDay(d)}
                    </label>
                  ))}
                </div>
                {errors.day && (
                  <p className="mf-err" id="err-day">
                    {errors.day}
                  </p>
                )}
              </fieldset>
              <fieldset className="mf-field">
                <legend className="mf-label">Time window (Eastern)</legend>
                <div className="mf-chips mf-chips--wide">
                  {CALL_WINDOWS.map((w) => (
                    <label key={w} className={`mf-chip ${form.window === w ? "is-on" : ""}`}>
                      <input
                        type="radio"
                        name="window"
                        value={w}
                        checked={form.window === w}
                        onChange={() => set("window", w)}
                      />
                      {w}
                    </label>
                  ))}
                </div>
                {errors.window && <p className="mf-err">{errors.window}</p>}
              </fieldset>
            </>
          )}
          <div className="mf-grid2">
            <Field
              id="f-name"
              label="Your name"
              value={form.name}
              onChange={(v) => set("name", v)}
              error={errors.name}
              autoComplete="name"
            />
            <Field
              id="f-business"
              label="Business name"
              optional
              value={form.business}
              onChange={(v) => set("business", v)}
              autoComplete="organization"
            />
            <Field
              id="f-email"
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => set("email", v)}
              error={errors.email}
              autoComplete="email"
            />
            <Field
              id="f-phone"
              label="Phone"
              optional
              type="tel"
              value={form.phone}
              onChange={(v) => set("phone", v)}
              autoComplete="tel"
            />
          </div>
          <div className="mf-field">
            <label className="mf-label" htmlFor="f-note">
              Anything we should know first? <span className="mf-opt">optional</span>
            </label>
            <textarea
              id="f-note"
              rows={3}
              value={form.note}
              onChange={(e) => set("note", e.target.value)}
            />
          </div>
          {sendError && (
            <p className="mf-err" role="alert">
              {sendError}
            </p>
          )}
          <div className="mf-card-nav">
            <button type="button" className="mf-link" onClick={() => setStep("result")}>
              Back to your position
            </button>
            <button type="submit" className="mf-btn" disabled={sending}>
              {sending ? "Sending…" : wantsCall ? "Request this time" : "Send me the read"}{" "}
              <Arrow />
            </button>
          </div>
        </form>
      </Card>
    );
  }

  // ---------- done ----------
  else {
    const firstName = form.name.trim().split(/\s+/)[0];
    card = (
      <Card label="Received" no="09" wide>
        <div role="status">
          <h3 ref={headRef} tabIndex={-1} className="mf-card-title">
            Thank you{firstName ? `, ${firstName}` : ""}. We have your cards.
          </h3>
          {/* EDIT: what happens after a request, in your own words */}
          {wantsCall ? (
            <p className="mf-card-text">
              We have pencilled in {formatDay(form.day, "long")}, {form.window.toLowerCase()}.
              Within one working day we'll email {form.email} with an exact time and a short note on
              what we'd like to cover. If the time doesn't suit, reply and we'll move it.
            </p>
          ) : (
            <p className="mf-card-text">
              We'll email your read to {form.email} within one working day, with a few notes on
              where we'd start. No follow-up sequence. If you'd like a call later, reply to that
              email.
            </p>
          )}
          <div className="mf-card-nav">
            <span />
            <button type="button" className="mf-link" onClick={restart}>
              Take the cards again
            </button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div
      className={`mf-deck ${step === "result" || step === "book" || step === "done" ? "mf-deck--wide" : ""}`}
    >
      {typeof step === "number" && <Progress at={step} />}
      <div className="mf-deck-stage">
        <div className="mf-deck-under" aria-hidden="true">
          {Array.from({ length: under }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i + 1 }} />
          ))}
        </div>
        <div className="mf-deck-top" key={String(step)}>
          {card}
        </div>
        {leaving && (
          <div className="mf-card mf-card--leaving" key={leaving.key} aria-hidden="true">
            <p className="mf-card-head">
              <span>{leaving.label}</span>
            </p>
            <div className="mf-card-body">
              <p className="mf-card-title">{leaving.title}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Card({
  label,
  no,
  wide,
  children,
}: {
  label: string;
  no: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`mf-card ${wide ? "mf-card--wide" : ""}`}>
      <p className="mf-card-head">
        <span>{label}</span>
        <span aria-hidden="true">No. {no}</span>
      </p>
      <div className="mf-card-body">{children}</div>
    </div>
  );
}

function Progress({ at }: { at: number }) {
  return (
    <p className="mf-progress" aria-label={`Card ${at + 1} of ${QUESTIONS.length}`}>
      {QUESTIONS.map((q, i) => (
        <span
          key={q.id}
          className={i < at ? "is-done" : i === at ? "is-now" : ""}
          aria-hidden="true"
        >
          {q.topic}
        </span>
      ))}
    </p>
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
    <div className="mf-field">
      <label className="mf-label" htmlFor={id}>
        {label} {optional && <span className="mf-opt">optional</span>}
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
        <p className="mf-err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="mf-arrow" viewBox="0 0 22 12" aria-hidden="true">
      <path
        d="M1 6.4c5-.6 11-.2 19-.4M15 1.5c1.6 1.6 3.2 3 5 4.5-1.8 1.4-3.4 2.9-5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
