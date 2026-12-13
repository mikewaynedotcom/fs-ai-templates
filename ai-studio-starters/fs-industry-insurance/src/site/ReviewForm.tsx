// The coverage review request: two short pages, then a receipt.
import { useId, useRef, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { BEST_TIMES, COVERAGES, EMPLOYEE_BANDS, MONTHS, NOT_SURE, firstCallbackDue } from "./coverage";
import { GrandSeal, SealMark, StampCheck } from "./Stamps";

type FieldKey = "businessType" | "employees" | "coverage" | "renewalMonth" | "name" | "email" | "phone" | "bestTime";
type Errors = { [K in FieldKey]?: string | undefined };

// a fixed, slightly uneven tilt per row so the stamps look hand-pressed
const TILTS = [-7, 4, -3, 6, -5, 3, -8];
const SEAL_TILTS = [11, -14, 6, -4, 17, -9, 2];

export default function ReviewForm() {
  const uid = useId();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [businessType, setBusinessType] = useState("");
  const [employees, setEmployees] = useState("");
  const [coverage, setCoverage] = useState<string[]>([]);
  const [renewalMonth, setRenewalMonth] = useState("");
  const [worry, setWorry] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bestTime, setBestTime] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const toTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  function toggleCoverage(label: string) {
    setCoverage((cur) => {
      if (label === NOT_SURE) return cur.includes(NOT_SURE) ? [] : [NOT_SURE];
      const without = cur.filter((c) => c !== NOT_SURE);
      return without.includes(label) ? without.filter((c) => c !== label) : [...without, label];
    });
    setErrors((e) => ({ ...e, coverage: undefined }));
  }

  function nextStep(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (!businessType.trim()) err.businessType = "Tell us what kind of business it is.";
    if (!employees) err.employees = "Pick the closest size.";
    if (coverage.length === 0) err.coverage = "Tick what you have now, or tick “Not sure”.";
    if (!renewalMonth) err.renewalMonth = "Pick a month, or “I don't know”.";
    setErrors(err);
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStep(2);
    toTop();
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (!name.trim()) err.name = "Please add your name.";
    if (!email.trim() && !phone.trim()) err.phone = "Add a phone number or an email so we can reach you.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) err.email = "That email looks incomplete.";
    if (phone.trim() && phone.replace(/\D/g, "").length < 10) err.phone = "Please include the area code.";
    if (!bestTime) err.bestTime = "Pick a time that suits you.";
    setErrors(err);
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setSending(true);
    setSendError("");
    try {
      await submitLead({
        kind: "coverage-review",
        pipeline: "sales",
        name: name.trim(),
        ...(email.trim() ? { email: email.trim() } : {}),
        ...(phone.trim() ? { phone: phone.trim() } : {}),
        ...(worry.trim() ? { message: worry.trim() } : {}),
        follow_up_at: firstCallbackDue(),
        details: {
          businessType: businessType.trim(),
          employees,
          currentCoverage: coverage,
          renewalMonth,
          worry: worry.trim(),
          bestTime,
        },
      });
      setStep(3);
      toTop();
    } catch (x) {
      setSendError(x instanceof Error ? x.message : "That didn't go through. Please try again, or call us.");
    } finally {
      setSending(false);
    }
  }

  const fieldErr = (k: FieldKey) =>
    errors[k] ? (
      <p className="bc-err" id={`${uid}-${k}-err`} role="alert">
        {errors[k]}
      </p>
    ) : null;
  const described = (k: FieldKey) => (errors[k] ? `${uid}-${k}-err` : undefined);

  return (
    <div className="bc-form" ref={topRef}>
      <div className="bc-form-head">
        <span className="bc-form-kicker">Request form</span>
        <ol className="bc-form-steps" aria-label="Progress">
          <li aria-current={step === 1 ? "step" : undefined} data-done={step > 1}>
            <span>4.1</span> Your business
          </li>
          <li aria-current={step === 2 ? "step" : undefined} data-done={step > 2}>
            <span>4.2</span> How to reach you
          </li>
        </ol>
      </div>

      {step === 1 && (
        <form className="bc-form-body" onSubmit={nextStep} noValidate>
          <div className="bc-field">
            <label htmlFor={`${uid}-businessType`}>What kind of business is it?</label>
            <input
              id={`${uid}-businessType`}
              type="text"
              placeholder="A bakery, a daycare, a design studio…"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              aria-invalid={!!errors.businessType}
              aria-describedby={described("businessType")}
              autoComplete="organization-title"
            />
            {fieldErr("businessType")}
          </div>

          <fieldset className="bc-field">
            <legend id={`${uid}-employees-legend`}>How many people work there, counting you?</legend>
            <div className="bc-chips" role="radiogroup" aria-labelledby={`${uid}-employees-legend`}>
              {EMPLOYEE_BANDS.map((b, i) => (
                <label key={b} className="bc-chip">
                  <input
                    type="radio"
                    name="employees"
                    id={i === 0 ? `${uid}-employees` : undefined}
                    value={b}
                    checked={employees === b}
                    onChange={() => {
                      setEmployees(b);
                      setErrors((e) => ({ ...e, employees: undefined }));
                    }}
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>
            {fieldErr("employees")}
          </fieldset>

          <fieldset className="bc-field">
            <legend>What coverage do you have now?</legend>
            <p className="bc-hint">Tick everything you think you have. A guess is fine. We check it together.</p>
            <ul className="bc-checklist">
              {[...COVERAGES.map((c) => ({ label: c.label, note: c.note })), { label: NOT_SURE, note: "Totally normal. That is what the review is for." }].map(
                (c, i) => {
                  const on = coverage.includes(c.label);
                  return (
                    <li key={c.label} className={on ? "is-on" : undefined}>
                      <label>
                        <input
                          type="checkbox"
                          id={i === 0 ? `${uid}-coverage` : undefined}
                          checked={on}
                          onChange={() => toggleCoverage(c.label)}
                          aria-describedby={described("coverage")}
                        />
                        <span className="bc-box" aria-hidden="true">
                          {on && <StampCheck tilt={TILTS[i % TILTS.length] ?? 0} />}
                        </span>
                        <span className="bc-check-text">
                          <span className="bc-check-label">{c.label}</span>
                          <span className="bc-check-note">{c.note}</span>
                        </span>
                        <span className="bc-check-seal" aria-hidden="true">
                          {on && <SealMark tilt={SEAL_TILTS[i % SEAL_TILTS.length] ?? 0} />}
                        </span>
                      </label>
                    </li>
                  );
                },
              )}
            </ul>
            {fieldErr("coverage")}
          </fieldset>

          <div className="bc-field bc-field-half">
            <label htmlFor={`${uid}-renewalMonth`}>When does your main policy renew?</label>
            <select
              id={`${uid}-renewalMonth`}
              value={renewalMonth}
              onChange={(e) => {
                setRenewalMonth(e.target.value);
                setErrors((x) => ({ ...x, renewalMonth: undefined }));
              }}
              aria-invalid={!!errors.renewalMonth}
              aria-describedby={described("renewalMonth")}
            >
              <option value="">Choose a month</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
              <option value="I don't know">I don't know</option>
            </select>
            {fieldErr("renewalMonth")}
          </div>

          <div className="bc-field">
            <label htmlFor={`${uid}-worry`}>
              What worries you most? <span className="bc-optional">Optional</span>
            </label>
            <textarea
              id={`${uid}-worry`}
              rows={4}
              placeholder="The landlord wants a new certificate. Our premium went up and nobody explained why…"
              value={worry}
              onChange={(e) => setWorry(e.target.value)}
            />
          </div>

          <div className="bc-form-actions">
            <button type="submit" className="bc-btn">
              Next: how to reach you
              <Arrow />
            </button>
            <span className="bc-form-aside">Page 1 of 2</span>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="bc-form-body" onSubmit={send} noValidate>
          <p className="bc-recap">
            <span className="bc-recap-label">So far</span>
            {businessType} · {employees} · renews {renewalMonth === "I don't know" ? "month unknown" : renewalMonth}
            <button type="button" className="bc-linkbtn" onClick={() => setStep(1)}>
              Change
            </button>
          </p>
          <div className="bc-field">
            <label htmlFor={`${uid}-name`}>Your name</label>
            <input
              id={`${uid}-name`}
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={described("name")}
            />
            {fieldErr("name")}
          </div>
          <div className="bc-field-row">
            <div className="bc-field">
              <label htmlFor={`${uid}-phone`}>Phone</label>
              <input
                id={`${uid}-phone`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(718) 555-0100"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={described("phone")}
              />
              {fieldErr("phone")}
            </div>
            <div className="bc-field">
              <label htmlFor={`${uid}-email`}>Email</label>
              <input
                id={`${uid}-email`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={described("email")}
              />
              {fieldErr("email")}
            </div>
          </div>
          <fieldset className="bc-field">
            <legend id={`${uid}-bestTime-legend`}>When is a good time to call?</legend>
            <div className="bc-times" role="radiogroup" aria-labelledby={`${uid}-bestTime-legend`}>
              {BEST_TIMES.map((t, i) => (
                <label key={t.id} className="bc-time">
                  <input
                    type="radio"
                    name="bestTime"
                    id={i === 0 ? `${uid}-bestTime` : undefined}
                    checked={bestTime === t.id}
                    onChange={() => {
                      setBestTime(t.id);
                      setErrors((e) => ({ ...e, bestTime: undefined }));
                    }}
                  />
                  <span>
                    <strong>{t.id}</strong>
                    {t.hint && <em>{t.hint}</em>}
                  </span>
                </label>
              ))}
            </div>
            {fieldErr("bestTime")}
          </fieldset>
          {sendError && (
            <p className="bc-err bc-err-block" role="alert">
              {sendError}
            </p>
          )}
          <div className="bc-form-actions">
            <button type="submit" className="bc-btn" disabled={sending}>
              {sending ? "Sending…" : "Send my review request"}
              {!sending && <Arrow />}
            </button>
            <button type="button" className="bc-linkbtn" onClick={() => setStep(1)}>
              Back
            </button>
          </div>
          <p className="bc-fineprint">
            We use these details to call you about your review. Nothing is shared, and there is no obligation to buy.
          </p>
        </form>
      )}

      {step === 3 && (
        <div className="bc-receipt" role="status">
          <div className="bc-receipt-seal">
            <GrandSeal />
          </div>
          <p className="bc-form-kicker">Received</p>
          <h3>Thank you, {name.split(" ")[0] || "friend"}. Your review request is in.</h3>
          <p>
            One of us will call {bestTime === "Text me first" ? "after a quick text" : `in your window: ${bestTime.toLowerCase()}`}, usually
            within one business day. Have your current declarations page nearby if you can find it. If not, we can work from
            your carrier's name.
          </p>
          <dl className="bc-receipt-sched">
            <div>
              <dt>Business</dt>
              <dd>
                {businessType}, {employees.toLowerCase()}
              </dd>
            </div>
            <div>
              <dt>Coverage today</dt>
              <dd>{coverage.join(", ")}</dd>
            </div>
            <div>
              <dt>Renews</dt>
              <dd>{renewalMonth}</dd>
            </div>
          </dl>
          <p className="bc-hint">
            Need us sooner? Call <a href={`tel:${BRAND.phone.replace(/\D/g, "")}`}>{BRAND.phone}</a>.
          </p>
        </div>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <svg className="bc-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
