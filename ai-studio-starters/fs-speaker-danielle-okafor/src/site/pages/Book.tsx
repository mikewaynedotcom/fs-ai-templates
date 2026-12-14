import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import { Layout } from "../Layout";
import { BRAND } from "@/brand";

type F = Record<
  | "event"
  | "org"
  | "date"
  | "city"
  | "audience"
  | "format"
  | "budget"
  | "message"
  | "name"
  | "email"
  | "phone",
  string
>;
const EMPTY: F = {
  event: "",
  org: "",
  date: "",
  city: "",
  audience: "",
  format: "",
  budget: "",
  message: "",
  name: "",
  email: "",
  phone: "",
};
const REQUIRED: [keyof F, string][] = [
  ["event", "Add the event name."],
  ["org", "Add the organization."],
  ["date", "Add the event date."],
  ["city", "Add a city, or write Virtual."],
  ["format", "Choose a format."],
  ["name", "Add your name."],
  ["email", "Add your email."],
];

export default function Book() {
  const [f, setF] = useState<F>(EMPTY);
  const [errs, setErrs] = useState<Partial<Record<keyof F, string>>>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const set = (k: keyof F) => (e: { target: { value: string } }) =>
    setF({ ...f, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Record<keyof F, string>> = {};
    for (const [k, m] of REQUIRED) if (!f[k].trim()) next[k] = m;
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) next.email = "Check the email address.";
    setErrs(next);
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    setFail(null);
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: f.name.trim(),
        email: f.email.trim(),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        message: f.message.trim(),
        details: {
          project: f.event.trim(),
          organization: f.org.trim(),
          start: f.date,
          address: f.city.trim(),
          audience: f.audience,
          format: f.format,
          budget: f.budget,
          scope: f.message.trim(),
          contact_by: "Email",
        },
      });
      setDone(true);
      requestAnimationFrame(() => top.current?.focus());
    } catch (err) {
      setFail(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const field = (k: keyof F, label: string, input: React.ReactNode, full = false) => (
    <div className={`field ${full ? "full" : ""} ${errs[k] ? "bad" : ""}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {errs[k] && (
        <span className="err" id={`e-${k}`}>
          {errs[k]}
        </span>
      )}
    </div>
  );
  const a = (k: keyof F) => ({
    id: `f-${k}`,
    value: f[k],
    onChange: set(k),
    "aria-invalid": !!errs[k],
    "aria-describedby": errs[k] ? `e-${k}` : undefined,
  });

  return (
    <Layout folio="Folio 05 · Booking inquiry">
      <div className="wrap">
        <header className="page-title">
          <h1>
            Book Danielle <em>for your event.</em>
          </h1>
          <p>
            Fill in what you know. Danielle replies within two business days, by email, from{" "}
            {BRAND.email}.
          </p>
        </header>
        <section className="section">
          {done ? (
            <div ref={top} tabIndex={-1} className="two">
              <div>
                <div className="sec-head">
                  <span className="no">Filed</span>
                  <h2>Your inquiry is in the ledger.</h2>
                </div>
                <p style={{ marginTop: 20, fontSize: 18 }}>
                  Thank you, {f.name.split(" ")[0]}. Danielle will read the details for {f.event}{" "}
                  and reply by email to {f.email} within two business days to set up a short call.
                </p>
                <div className="btns">
                  <Link to="/talks" className="btn ghost">
                    Review the talks
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="sec-head field full" style={{ borderBottom: "1px solid var(--ink)" }}>
                <span className="no">No. 01</span>
                <h2>The event</h2>
              </div>
              {field("event", "Event name", <input {...a("event")} autoComplete="off" />)}
              {field("org", "Organization", <input {...a("org")} autoComplete="organization" />)}
              {field("date", "Event date", <input {...a("date")} type="date" />)}
              {field("city", "City, or Virtual", <input {...a("city")} />)}
              {field(
                "audience",
                "Audience size",
                <select {...a("audience")}>
                  <option value="">Choose one</option>
                  <option>Under 50</option>
                  <option>50 to 150</option>
                  <option>150 to 400</option>
                  <option>400 to 1,000</option>
                  <option>1,000+</option>
                </select>,
              )}
              {field(
                "format",
                "Format",
                <select {...a("format")}>
                  <option value="">Choose one</option>
                  <option>Keynote</option>
                  <option>Workshop</option>
                  <option>Keynote + workshop</option>
                  <option>Virtual keynote</option>
                  <option>Virtual workshop</option>
                  <option>Not sure yet</option>
                </select>,
              )}
              {field(
                "budget",
                "Budget range",
                <select {...a("budget")}>
                  <option value="">Choose one</option>
                  <option>Under $5k</option>
                  <option>$5k to $10k</option>
                  <option>$10k to $20k</option>
                  <option>$20k+</option>
                  <option>Not set yet</option>
                </select>,
                true,
              )}
              {field(
                "message",
                "Anything Danielle should know",
                <textarea {...a("message")} rows={4} />,
                true,
              )}
              <div
                className="sec-head field full"
                style={{ borderBottom: "1px solid var(--ink)", marginTop: 32 }}
              >
                <span className="no">No. 02</span>
                <h2>You</h2>
              </div>
              {field("name", "Your name", <input {...a("name")} autoComplete="name" />)}
              {field("email", "Email", <input {...a("email")} type="email" autoComplete="email" />)}
              {field(
                "phone",
                "Phone (optional)",
                <input {...a("phone")} type="tel" autoComplete="tel" />,
              )}
              <div className="form-foot">
                <small>
                  {fail ?? "Required: event, organization, date, city, format, name, email."}
                </small>
                <button className="btn" type="submit" disabled={busy}>
                  {busy ? "Sending" : "Send inquiry"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </Layout>
  );
}
