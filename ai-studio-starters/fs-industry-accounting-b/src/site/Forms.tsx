// The two request flows on the public site.
//   ConsultationForm: new business owners asking for a bookkeeping consultation.
//   SeasonForm: past tax clients booking next season (reached from /?season=book).
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/lib/leads";
import { Tick } from "./marks";
import { BRAND } from "@/brand";
import {
  BUSINESS_TYPES,
  MONTHS_BEHIND,
  PAYROLL,
  PIPELINE_NEW,
  PIPELINE_RETURNING,
  RETURN_TYPES,
  SEASON_MONTHS,
  TOOLS,
  TRANSACTION_RANGES,
} from "./options";

type Errors<T> = Partial<Record<keyof T, string>>;

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v: string) => v.replace(/\D/g, "").length >= 10;

/* ---------- small field pieces ---------- */

function Field({
  label,
  hint,
  error,
  children,
  id,
  optional,
}: {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  children: ReactNode;
  id: string;
  optional?: boolean;
}) {
  return (
    <div className={`ph-field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional ? <span className="ph-optional"> (optional)</span> : null}
      </label>
      {hint ? (
        <p className="ph-hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p className="ph-error" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Choices({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  columns = 2,
  variant = "list",
}: {
  legend: string;
  name: string;
  options: { value: string; label: string; short?: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  columns?: 1 | 2 | 3;
  variant?: "list" | "months";
}) {
  const id = useId();
  return (
    <fieldset
      className={`ph-choices cols-${columns} is-${variant}${error ? " has-error" : ""}`}
      aria-describedby={error ? `${id}-err` : undefined}
    >
      <legend>{legend}</legend>
      <div className="ph-choice-list">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label key={o.value} className={`ph-choice${checked ? " is-checked" : ""}`}>
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
              />
              {variant === "months" ? (
                <>
                  <span className="ph-choice-month" aria-hidden="true">
                    {o.short ?? o.label.slice(0, 3)}
                  </span>
                  <span className="ph-choice-label">{o.label}</span>
                </>
              ) : (
                <>
                  <span className="ph-choice-box" aria-hidden="true">
                    {checked ? <Tick /> : null}
                  </span>
                  <span className="ph-choice-label">{o.label}</span>
                </>
              )}
            </label>
          );
        })}
      </div>
      {error ? (
        <p className="ph-error" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

const asOptions = (list: string[]) => list.map((v) => ({ value: v, label: v }));

/* ---------- receipt tape: the consultation summary ---------- */

function ReceiptTape({
  lines,
  status,
  done,
  className = "",
}: {
  lines: [string, string][];
  status: string;
  done: boolean;
  className?: string;
}) {
  return (
    <aside
      className={`ph-tape${done ? " is-done" : ""} ${className}`}
      aria-label="Your answers so far"
    >
      <div className="ph-tape-paper">
        <p className="ph-tape-head">{BRAND.short}</p>
        <p className="ph-tape-sub">Bookkeeping consultation</p>
        <dl className="ph-tape-lines">
          {lines.map(([k, val]) => (
            <div key={k} className={val ? "" : "is-blank"}>
              <dt>{k}</dt>
              <dd>{val || "..."}</dd>
            </div>
          ))}
        </dl>
        <p className="ph-tape-status">
          {done ? <Tick /> : null}
          {status}
        </p>
      </div>
    </aside>
  );
}

/* ---------- 1. Bookkeeping consultation ---------- */

type ConsultState = {
  businessType: string;
  transactions: string;
  tool: string;
  toolOther: string;
  monthsBehind: string;
  payroll: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  bestTime: string;
  note: string;
};

const EMPTY_CONSULT: ConsultState = {
  businessType: "",
  transactions: "",
  tool: "",
  toolOther: "",
  monthsBehind: "",
  payroll: "",
  name: "",
  business: "",
  email: "",
  phone: "",
  bestTime: "",
  note: "",
};

export function ConsultationForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [v, setV] = useState<ConsultState>(EMPTY_CONSULT);
  const [errors, setErrors] = useState<Errors<ConsultState>>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const uid = useId();
  const set = (k: keyof ConsultState) => (val: string) => setV((cur) => ({ ...cur, [k]: val }));

  const scrollTop = () => top.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  function checkStep1(): Errors<ConsultState> {
    const e: Errors<ConsultState> = {};
    if (!v.businessType) e.businessType = "Pick the closest match.";
    if (!v.transactions) e.transactions = "A rough guess is fine.";
    if (!v.tool) e.tool = "Pick what you use today.";
    if (v.tool === "Other" && !v.toolOther.trim()) e.toolOther = "Tell us what you use.";
    if (!v.monthsBehind) e.monthsBehind = "Pick one. No judgment here.";
    if (!v.payroll) e.payroll = "Pick one.";
    return e;
  }
  function checkStep2(): Errors<ConsultState> {
    const e: Errors<ConsultState> = {};
    if (!v.name.trim()) e.name = "Please add your name.";
    if (!v.email.trim() && !v.phone.trim())
      e.email = "Add an email or a phone number so we can reach you.";
    if (v.email.trim() && !emailOk(v.email)) e.email = "That email looks incomplete.";
    if (v.phone.trim() && !phoneOk(v.phone)) e.phone = "Please use a 10-digit phone number.";
    return e;
  }

  function next(ev: FormEvent) {
    ev.preventDefault();
    const e = checkStep1();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStep(2);
    scrollTop();
  }

  async function send(ev: FormEvent) {
    ev.preventDefault();
    const e = checkStep2();
    setErrors(e);
    if (Object.keys(e).length) return;
    setSending(true);
    setServerError(null);
    try {
      await submitLead({
        kind: "consultation",
        pipeline: PIPELINE_NEW,
        name: v.name.trim(),
        ...(v.email.trim() ? { email: v.email.trim() } : {}),
        ...(v.phone.trim() ? { phone: v.phone.trim() } : {}),
        ...(v.note.trim() ? { message: v.note.trim() } : {}),
        details: {
          business_name: v.business.trim() || undefined,
          business_type: v.businessType,
          monthly_transactions: v.transactions,
          current_tool: v.tool === "Other" ? `Other: ${v.toolOther.trim()}` : v.tool,
          months_behind: v.monthsBehind,
          payroll: v.payroll,
          best_time_to_call: v.bestTime || undefined,
        },
        status: "new",
      });
      setStep(3);
      scrollTop();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please call us instead.",
      );
    } finally {
      setSending(false);
    }
  }

  const errCount = Object.keys(errors).length;

  const tapeLines: [string, string][] = [
    ["Business", v.business.trim() || v.businessType],
    ["Transactions a month", v.transactions],
    ["Books live in", v.tool === "Other" ? v.toolOther.trim() || "Other" : v.tool],
    ["Months behind", v.monthsBehind],
    ["Payroll", v.payroll],
    ["Name", v.name.trim()],
    ["Best time to call", v.bestTime || (v.name.trim() ? "Any time" : "")],
  ];

  return (
    <div className="ph-consult-body" ref={top}>
      <div className="ph-form-card">
        <ol className="ph-steps" aria-label="Form progress">
          <li
            className={step === 1 ? "is-current" : "is-done"}
            aria-current={step === 1 ? "step" : undefined}
          >
            <span className="ph-step-no">1</span> Your books today
          </li>
          <li
            className={step === 2 ? "is-current" : step === 3 ? "is-done" : ""}
            aria-current={step === 2 ? "step" : undefined}
          >
            <span className="ph-step-no">2</span> How to reach you
          </li>
          <li
            className={step === 3 ? "is-current" : ""}
            aria-current={step === 3 ? "step" : undefined}
          >
            <span className="ph-step-no">3</span> Done
          </li>
        </ol>

        {step === 1 && (
          <form onSubmit={next} noValidate className="ph-form">
            {errCount > 0 && (
              <p className="ph-error-summary" role="alert">
                A few answers are missing below.
              </p>
            )}
            <Field
              id={`${uid}-type`}
              label="What kind of business is it?"
              error={errors.businessType}
            >
              <select
                id={`${uid}-type`}
                value={v.businessType}
                onChange={(e) => set("businessType")(e.target.value)}
                aria-invalid={Boolean(errors.businessType)}
                aria-describedby={errors.businessType ? `${uid}-type-err` : undefined}
              >
                <option value="">Choose one</option>
                {BUSINESS_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>

            <Choices
              legend="About how many transactions a month? (sales, bills, card charges)"
              name="transactions"
              options={asOptions(TRANSACTION_RANGES)}
              value={v.transactions}
              onChange={set("transactions")}
              error={errors.transactions}
              columns={3}
            />

            <Choices
              legend="Where do your books live right now?"
              name="tool"
              options={TOOLS.map((t) => ({
                value: t,
                label: t === "Shoebox" ? "Shoebox (paper receipts)" : t,
              }))}
              value={v.tool}
              onChange={set("tool")}
              error={errors.tool}
              columns={3}
            />
            {v.tool === "Other" && (
              <Field id={`${uid}-tool-other`} label="What do you use?" error={errors.toolOther}>
                <input
                  id={`${uid}-tool-other`}
                  value={v.toolOther}
                  onChange={(e) => set("toolOther")(e.target.value)}
                  aria-invalid={Boolean(errors.toolOther)}
                  placeholder="Wave, FreshBooks, a notebook..."
                />
              </Field>
            )}

            <Choices
              legend="How many months behind are the books?"
              name="behind"
              options={asOptions(MONTHS_BEHIND)}
              value={v.monthsBehind}
              onChange={set("monthsBehind")}
              error={errors.monthsBehind}
              columns={2}
            />

            <Choices
              legend="Do you need payroll?"
              name="payroll"
              options={asOptions(PAYROLL)}
              value={v.payroll}
              onChange={set("payroll")}
              error={errors.payroll}
              columns={3}
            />

            <div className="ph-form-actions">
              <button type="submit" className="ph-btn">
                Next: how to reach you
              </button>
              <span className="ph-form-note">Takes about two minutes.</span>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={send} noValidate className="ph-form">
            {errCount > 0 && (
              <p className="ph-error-summary" role="alert">
                Please check the fields marked below.
              </p>
            )}
            <div className="ph-grid-2">
              <Field id={`${uid}-name`} label="Your name" error={errors.name}>
                <input
                  id={`${uid}-name`}
                  autoComplete="name"
                  value={v.name}
                  onChange={(e) => set("name")(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                />
              </Field>
              <Field id={`${uid}-biz`} label="Business name" optional>
                <input
                  id={`${uid}-biz`}
                  autoComplete="organization"
                  value={v.business}
                  onChange={(e) => set("business")(e.target.value)}
                />
              </Field>
              <Field id={`${uid}-email`} label="Email" error={errors.email}>
                <input
                  id={`${uid}-email`}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={v.email}
                  onChange={(e) => set("email")(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                />
              </Field>
              <Field id={`${uid}-phone`} label="Phone" error={errors.phone}>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={v.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                />
              </Field>
            </div>
            <Field id={`${uid}-time`} label="Best time to call" optional>
              <select
                id={`${uid}-time`}
                value={v.bestTime}
                onChange={(e) => set("bestTime")(e.target.value)}
              >
                <option value="">Any time</option>
                <option>Mornings</option>
                <option>Lunchtime</option>
                <option>Afternoons</option>
                <option>After 5 pm</option>
              </select>
            </Field>
            <Field id={`${uid}-note`} label="Anything we should know before we call?" optional>
              <textarea
                id={`${uid}-note`}
                rows={4}
                value={v.note}
                onChange={(e) => set("note")(e.target.value)}
                placeholder="A notice from the state, a loan application coming up, a partner who left..."
              />
            </Field>
            {serverError && (
              <p className="ph-error-summary" role="alert">
                {serverError}
              </p>
            )}
            <div className="ph-form-actions">
              <button type="submit" className="ph-btn" disabled={sending}>
                {sending ? "Sending..." : "Request my consultation"}
              </button>
              <button
                type="button"
                className="ph-btn-text"
                onClick={() => {
                  setErrors({});
                  setStep(1);
                }}
              >
                Back
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="ph-success" role="status">
            <Tick className="ph-success-check" />
            <h3>Thank you, {v.name.split(" ")[0] || "friend"}. It&rsquo;s on our desk.</h3>
            {/* EDIT: match this promise to how fast you really call back. */}
            <p>
              We&rsquo;ll call you within one business day to set up the consultation. Nothing to
              prepare yet.
            </p>
            <ReceiptTape lines={tapeLines} done status="On our desk" className="ph-tape-inline" />
            <button
              type="button"
              className="ph-btn-text"
              onClick={() => {
                setV(EMPTY_CONSULT);
                setErrors({});
                setStep(1);
              }}
            >
              Send another request
            </button>
          </div>
        )}
      </div>
      <ReceiptTape
        lines={tapeLines}
        done={step === 3}
        status={step === 3 ? "On our desk" : "Printing as you answer"}
        className="ph-tape-side"
      />
    </div>
  );
}

/* ---------- 2. Returning tax client: book next season ---------- */

type SeasonState = {
  name: string;
  email: string;
  phone: string;
  returnType: string;
  month: string;
  note: string;
};
const EMPTY_SEASON: SeasonState = {
  name: "",
  email: "",
  phone: "",
  returnType: "",
  month: "",
  note: "",
};

export function SeasonForm() {
  const [v, setV] = useState<SeasonState>(EMPTY_SEASON);
  const [errors, setErrors] = useState<Errors<SeasonState>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const uid = useId();
  const set = (k: keyof SeasonState) => (val: string) => setV((cur) => ({ ...cur, [k]: val }));

  async function send(ev: FormEvent) {
    ev.preventDefault();
    const e: Errors<SeasonState> = {};
    if (!v.name.trim()) e.name = "Please add your name.";
    if (!v.email.trim()) e.email = "Please add your email.";
    else if (!emailOk(v.email)) e.email = "That email looks incomplete.";
    if (!v.phone.trim()) e.phone = "Please add a phone number.";
    else if (!phoneOk(v.phone)) e.phone = "Please use a 10-digit phone number.";
    if (!v.returnType) e.returnType = "Pick one.";
    if (!v.month) e.month = "Pick the month that suits you.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setSending(true);
    setServerError(null);
    try {
      await submitLead({
        kind: "season-booking",
        pipeline: PIPELINE_RETURNING,
        name: v.name.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
        ...(v.note.trim() ? { message: v.note.trim() } : {}),
        details: {
          return_type: v.returnType,
          preferred_month: v.month,
        },
        status: "booked",
        source: "season link",
      });
      setDone(true);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please call us instead.",
      );
    } finally {
      setSending(false);
    }
  }

  if (done) {
    const label = RETURN_TYPES.find((r) => r.value === v.returnType)?.label ?? v.returnType;
    return (
      <div className="ph-form-card ph-success" role="status">
        <Tick className="ph-success-check" />
        <h3>You&rsquo;re on the books for next season, {v.name.split(" ")[0]}.</h3>
        <p>
          We&rsquo;ll confirm a date in{" "}
          {v.month.startsWith("After") ? "the extension window" : v.month} and email you the
          document checklist for your {label.toLowerCase()} return
          {v.returnType === "both" ? "s" : ""}.
        </p>
        <p className="ph-form-note">
          Keep receipts and forms in one folder as they arrive. That&rsquo;s all for now.
        </p>
      </div>
    );
  }

  const errCount = Object.keys(errors).length;

  return (
    <form className="ph-form-card ph-form" onSubmit={send} noValidate>
      {errCount > 0 && (
        <p className="ph-error-summary" role="alert">
          Please check the fields marked below.
        </p>
      )}
      <Field id={`${uid}-name`} label="Your name" error={errors.name}>
        <input
          id={`${uid}-name`}
          autoComplete="name"
          value={v.name}
          onChange={(e) => set("name")(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
        />
      </Field>
      <div className="ph-grid-2">
        <Field id={`${uid}-email`} label="Email" error={errors.email}>
          <input
            id={`${uid}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={v.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
          />
        </Field>
        <Field id={`${uid}-phone`} label="Phone" error={errors.phone}>
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={v.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
          />
        </Field>
      </div>
      <Choices
        legend="Which return are we doing?"
        name="returnType"
        options={RETURN_TYPES}
        value={v.returnType}
        onChange={set("returnType")}
        error={errors.returnType}
        columns={3}
      />
      <Choices
        legend="When would you like your appointment?"
        name="month"
        options={SEASON_MONTHS.map((m) => ({
          value: m,
          label: m,
          short: m.startsWith("After") ? "May to Oct" : m.slice(0, 3),
        }))}
        value={v.month}
        onChange={set("month")}
        error={errors.month}
        variant="months"
      />
      <Field
        id={`${uid}-note`}
        label="Anything new this year?"
        optional
        hint="A new job, a move, a baby, a side business, a home sale."
      >
        <textarea
          id={`${uid}-note`}
          rows={3}
          value={v.note}
          onChange={(e) => set("note")(e.target.value)}
          aria-describedby={`${uid}-note-hint`}
        />
      </Field>
      {serverError && (
        <p className="ph-error-summary" role="alert">
          {serverError}
        </p>
      )}
      <div className="ph-form-actions">
        <button type="submit" className="ph-btn" disabled={sending}>
          {sending ? "Booking..." : "Book my next tax season"}
        </button>
      </div>
    </form>
  );
}
