import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { BEST_TIME, PRACTICE_AREAS, ROMAN, URGENCY, areaByKey, labelOf } from "./practice";
import { Arrow, WaxSeal } from "./Ornaments";

type Step = 1 | 2 | 3 | "done";

type Errors = Partial<
  Record<
    "area" | "description" | "urgency" | "bestTime" | "name" | "contact" | "ack" | "form",
    string
  >
>;

const STEP_NAMES = ["Practice area", "Your matter", "How to reach you"];

export function ConsultForm({ area, onArea }: { area: string; onArea: (key: string) => void }) {
  const [step, setStep] = useState<Step>(1);
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [noDate, setNoDate] = useState(false);
  const [urgency, setUrgency] = useState("");
  const [bestTime, setBestTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [ack, setAck] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const headRef = useRef<HTMLElement | null>(null);
  const setHead = (el: HTMLElement | null) => {
    headRef.current = el;
  };
  const first = useRef(true);

  // Move focus to the step heading whenever the step changes (screen readers + keyboard).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step]);

  const chosen = areaByKey(area);

  function next(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (step === 1 && !area)
      err.area = "Choose the area that fits best. If you are unsure, pick the closest one.";
    if (step === 2) {
      if (description.trim().length < 10)
        err.description = "A sentence or two is enough. Please tell us a little more.";
      if (!urgency) err.urgency = "Let us know how soon you need to talk.";
      if (!bestTime) err.bestTime = "Choose a time of day for our call.";
    }
    setErrors(err);
    if (Object.keys(err).length) return;
    setStep(step === 1 ? 2 : 3);
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (!name.trim()) err.name = "Please add your name.";
    const digits = phone.replace(/\D/g, "");
    if (!digits && !email.trim())
      err.contact = "Add a phone number or an email so we can reach you.";
    else if (digits && digits.length < 10)
      err.contact = "That phone number looks short. Please include the area code.";
    else if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim()))
      err.contact = "That email address looks incomplete.";
    if (!ack) err.ack = "Please confirm you have read the note above.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSending(true);
    try {
      await submitLead({
        kind: "consultation",
        name: name.trim(),
        ...(phone.trim() ? { phone: phone.trim() } : {}),
        ...(email.trim() ? { email: email.trim() } : {}),
        message: description.trim(),
        details: {
          practiceArea: area,
          deadline: noDate ? "" : deadline,
          urgency,
          bestTime,
        },
      });
      setStep("done");
    } catch (x) {
      setErrors({
        form: x instanceof Error ? x.message : "Something went wrong. Please call us instead.",
      });
    } finally {
      setSending(false);
    }
  }

  function startOver() {
    setDescription("");
    setDeadline("");
    setNoDate(false);
    setUrgency("");
    setBestTime("");
    setName("");
    setPhone("");
    setEmail("");
    setAck(false);
    setErrors({});
    setStep(1);
  }

  if (step === "done") {
    const firstName = name.trim().split(/\s+/)[0];
    return (
      <div className="ar-done" role="status">
        <div className="ar-done-seal">
          <WaxSeal size={128} />
        </div>
        <p className="ar-kicker ar-sc">Received and sealed</p>
        <h3 ref={setHead} tabIndex={-1} className="ar-done-head">
          Thank you, {firstName}. Your note is on our callback list.
        </h3>
        <p className="ar-done-lede">
          Here is what happens next.{" "}
          {/* EDIT: match these steps to how your office really works. */}
        </p>
        <ol className="ar-next">
          <li>
            <span className="ar-next-n">I</span>
            <p>
              <strong>An attorney reads your note.</strong> It goes to the attorney who handles{" "}
              {chosen?.label.toLowerCase() ?? "your area"} at our office.
            </p>
          </li>
          <li>
            <span className="ar-next-n">II</span>
            <p>
              <strong>We call you back.</strong> We aim to call by the next business day,{" "}
              {bestTime ? (
                <>in the {labelOf(BEST_TIME, bestTime).toLowerCase()} as you asked.</>
              ) : (
                "at the time you chose."
              )}{" "}
              {urgency === "this-week" &&
                "You told us this is urgent, so your call goes to the top of the list."}
            </p>
          </li>
          <li>
            <span className="ar-next-n">III</span>
            <p>
              <strong>A short first conversation.</strong> About fifteen minutes. We listen first,
              then tell you plainly whether we can help.
            </p>
          </li>
          <li>
            <span className="ar-next-n">IV</span>
            <p>
              <strong>If it fits, we book a consultation.</strong> We tell you what to bring and
              what it costs before you commit to anything.
            </p>
          </li>
        </ol>
        <p className="ar-fine">
          Nothing has been agreed yet. You are not a client until we both sign an engagement letter.
          If a deadline is days away, call us at <a href={BRAND.phoneHref}>{BRAND.phone}</a>.
        </p>
        <button type="button" className="ar-link-btn" onClick={startOver}>
          Send another note
        </button>
      </div>
    );
  }

  const stepNum = step as number;

  return (
    <form
      className="ar-form"
      noValidate
      onSubmit={step === 3 ? send : next}
      aria-describedby="ar-confidential"
    >
      <div className="ar-form-top">
        <p className="ar-page-of ar-sc">
          Page {stepNum} of 3 <span aria-hidden="true">·</span> {STEP_NAMES[stepNum - 1]}
        </p>
        <ol className="ar-progress" aria-label="Progress">
          {STEP_NAMES.map((n, i) => (
            <li
              key={n}
              className={stepNum === i + 1 ? "is-on" : stepNum > i + 1 ? "is-past" : ""}
              aria-current={stepNum === i + 1 ? "step" : undefined}
            >
              <span className="ar-vh">
                {n}
                {stepNum > i + 1 ? ", done" : ""}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className="ar-confidential" id="ar-confidential">
        <strong>Please keep it short.</strong> Do not send confidential details, case numbers or
        documents here. A plain summary is enough for us to call you back. Sending it does not make
        you a client. {/* EDIT: have your attorney review this notice. */}
      </p>

      {step === 1 && (
        <fieldset className="ar-fieldset">
          <legend ref={setHead} tabIndex={-1} className="ar-legend">
            Which part of the law is this about?
          </legend>
          <div className="ar-area-pick" role="radiogroup" aria-label="Practice area">
            {PRACTICE_AREAS.map((a) => (
              <label key={a.key} className={`ar-area-opt${area === a.key ? " is-on" : ""}`}>
                <input
                  type="radio"
                  name="area"
                  value={a.key}
                  checked={area === a.key}
                  onChange={() => onArea(a.key)}
                />
                <span className="ar-area-num ar-sc">No. {ROMAN[a.num - 1]}</span>
                <span className="ar-area-name">{a.label}</span>
              </label>
            ))}
          </div>
          {errors.area && (
            <p className="ar-err" role="alert">
              {errors.area}
            </p>
          )}
        </fieldset>
      )}

      {step === 2 && (
        <div className="ar-fieldset">
          <h3 ref={setHead} tabIndex={-1} className="ar-legend">
            Tell us the short version
            {chosen ? <span className="ar-legend-area">{chosen.label}</span> : null}
          </h3>
          <div className="ar-field">
            <label htmlFor="ar-desc">What is going on?</label>
            <p className="ar-help" id="ar-desc-help">
              Two or three sentences. Leave out names of the other side and account numbers.
            </p>
            <textarea
              id="ar-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              aria-describedby="ar-desc-help"
              aria-invalid={Boolean(errors.description)}
              maxLength={800}
            />
            {errors.description && (
              <p className="ar-err" role="alert">
                {errors.description}
              </p>
            )}
          </div>

          <div className="ar-field">
            <label htmlFor="ar-date">Any upcoming court date, closing or deadline?</label>
            <div className="ar-date-row">
              <input
                id="ar-date"
                type="date"
                value={deadline}
                disabled={noDate}
                onChange={(e) => setDeadline(e.target.value)}
              />
              <label className="ar-check">
                <input
                  type="checkbox"
                  checked={noDate}
                  onChange={(e) => setNoDate(e.target.checked)}
                />{" "}
                No date yet
              </label>
            </div>
          </div>

          <fieldset className="ar-field">
            <legend className="ar-sublegend">How soon do you need to talk?</legend>
            <div className="ar-choices">
              {URGENCY.map((u) => (
                <label key={u.key} className={`ar-choice${urgency === u.key ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="urgency"
                    value={u.key}
                    checked={urgency === u.key}
                    onChange={() => setUrgency(u.key)}
                  />
                  <span className="ar-choice-label">{u.label}</span>
                  <span className="ar-choice-hint">{u.hint}</span>
                </label>
              ))}
            </div>
            {errors.urgency && (
              <p className="ar-err" role="alert">
                {errors.urgency}
              </p>
            )}
          </fieldset>

          <fieldset className="ar-field">
            <legend className="ar-sublegend">Best time for us to call</legend>
            <div className="ar-choices ar-choices-4">
              {BEST_TIME.map((t) => (
                <label key={t.key} className={`ar-choice${bestTime === t.key ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="bestTime"
                    value={t.key}
                    checked={bestTime === t.key}
                    onChange={() => setBestTime(t.key)}
                  />
                  <span className="ar-choice-label">{t.label}</span>
                  <span className="ar-choice-hint">{t.hint}</span>
                </label>
              ))}
            </div>
            {errors.bestTime && (
              <p className="ar-err" role="alert">
                {errors.bestTime}
              </p>
            )}
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <div className="ar-fieldset">
          <h3 ref={setHead} tabIndex={-1} className="ar-legend">
            Where should we call you?
          </h3>
          <div className="ar-field">
            <label htmlFor="ar-name">Your name</label>
            <input
              id="ar-name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p className="ar-err" role="alert">
                {errors.name}
              </p>
            )}
          </div>
          <div className="ar-two">
            <div className="ar-field">
              <label htmlFor="ar-phone">Phone</label>
              <input
                id="ar-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="ar-field">
              <label htmlFor="ar-email">
                Email <span className="ar-opt">(if you prefer)</span>
              </label>
              <input
                id="ar-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          {errors.contact && (
            <p className="ar-err" role="alert">
              {errors.contact}
            </p>
          )}
          <label className="ar-check ar-ack">
            <input
              type="checkbox"
              checked={ack}
              onChange={(e) => setAck(e.target.checked)}
              aria-invalid={Boolean(errors.ack)}
            />
            <span>
              I understand this form starts a conversation and does not make me a client of{" "}
              {BRAND.name}.
            </span>
          </label>
          {errors.ack && (
            <p className="ar-err" role="alert">
              {errors.ack}
            </p>
          )}
          {errors.form && (
            <p className="ar-err" role="alert">
              {errors.form}
            </p>
          )}
        </div>
      )}

      <div className="ar-form-foot">
        {step !== 1 && (
          <button
            type="button"
            className="ar-link-btn"
            onClick={() => {
              setErrors({});
              setStep(step === 3 ? 2 : 1);
            }}
          >
            Back
          </button>
        )}
        <button type="submit" className="ar-btn" disabled={sending}>
          {step === 3 ? (sending ? "Sending…" : "Send my note") : "Continue"}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
