import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Layout, SecHead } from "../Layout";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

const FORMATS = ["Keynote", "Workshop", "Virtual session", "Not sure yet"];
const SIZES = ["Under 100", "100 to 300", "300 to 500", "500 to 1,000", "1,000+"];
const BUDGETS = ["Under $5k", "$5k to $10k", "$10k to $20k", "$20k+", "Not sure yet"];

const EMPTY = {
  event: "",
  organization: "",
  date: "",
  city: "",
  size: "",
  format: "",
  budget: "",
  message: "",
  name: "",
  email: "",
  phone: "",
};
type F = typeof EMPTY;
type K = keyof F;

function validate(f: F): Partial<Record<K, string>> {
  const e: Partial<Record<K, string>> = {};
  if (!f.event.trim()) e.event = "Add the event name.";
  if (!f.organization.trim()) e.organization = "Add the organization.";
  if (!f.date) e.date = "Pick a date, even a tentative one.";
  if (!f.city.trim()) e.city = "Add a city, or type Virtual.";
  if (!f.size) e.size = "Choose an audience size.";
  if (!f.format) e.format = "Choose a format.";
  if (!f.name.trim()) e.name = "Add your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Add an email address we can reply to.";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 7) e.phone = "Check the phone number.";
  return e;
}

export default function Book() {
  const [f, setF] = useState<F>(EMPTY);
  const [errs, setErrs] = useState<Partial<Record<K, string>>>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const set = (k: K) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validate(f);
    setErrs(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      document.getElementById(`f-${first}`)?.focus();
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
          organization: f.organization.trim(),
          start: f.date,
          address: f.city.trim(),
          quote_amount: f.size,
          contact_by: f.format,
          budget: f.budget,
          scope: f.message.trim(),
        },
      });
      setDone(true);
    } catch {
      setFail(`Something went wrong sending this. Please try again, or email ${BRAND.email}.`);
    } finally {
      setBusy(false);
    }
  }

  const fld = (k: K, label: string, input: React.ReactNode, opt = false, full = false) => (
    <div className={`fld${full ? " full" : ""}`} data-bad={errs[k] ? "1" : undefined}>
      <label htmlFor={`f-${k}`}>
        {label} {opt && <span>(optional)</span>}
      </label>
      {input}
      {errs[k] && (
        <p className="err" id={`e-${k}`}>
          {errs[k]}
        </p>
      )}
    </div>
  );
  const aria = (k: K) => ({
    id: `f-${k}`,
    "aria-invalid": !!errs[k],
    "aria-describedby": errs[k] ? `e-${k}` : undefined,
  });

  return (
    <Layout>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-meta">
            <span>05 / Book</span>
            <span>Reply within two business days</span>
          </div>
          <h1 className="display">
            Check a date <em>for your event.</em>
          </h1>
        </div>
      </section>
      <section className="sec" style={{ marginTop: 56 }}>
        <div className="wrap grid">
          <SecHead n="01">Booking inquiry</SecHead>
          <div className="sec-body">
            {done ? (
              <div className="done" role="status">
                <h2 className="h2">Thank you, {f.name.split(" ")[0]}.</h2>
                <p className="lede">
                  Your inquiry for {f.event} is in. You will hear back within two business days with
                  availability and next steps.
                </p>
                <Link to="/talks" className="btn-line">
                  Look through the run sheets meanwhile
                </Link>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="form-group">
                  <b>A</b>
                  <span>The event</span>
                </div>
                {fld(
                  "event",
                  "Event name",
                  <input {...aria("event")} value={f.event} onChange={set("event")} />,
                )}
                {fld(
                  "organization",
                  "Organization",
                  <input
                    {...aria("organization")}
                    value={f.organization}
                    onChange={set("organization")}
                  />,
                )}
                {fld(
                  "date",
                  "Event date",
                  <input type="date" {...aria("date")} value={f.date} onChange={set("date")} />,
                )}
                {fld(
                  "city",
                  "City, or Virtual",
                  <input {...aria("city")} value={f.city} onChange={set("city")} />,
                )}
                {fld(
                  "size",
                  "Audience size",
                  <select {...aria("size")} value={f.size} onChange={set("size")}>
                    <option value="">Choose one</option>
                    {SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>,
                )}
                {fld(
                  "format",
                  "Format",
                  <select {...aria("format")} value={f.format} onChange={set("format")}>
                    <option value="">Choose one</option>
                    {FORMATS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>,
                )}
                {fld(
                  "budget",
                  "Budget range",
                  <select {...aria("budget")} value={f.budget} onChange={set("budget")}>
                    <option value="">Choose one</option>
                    {BUDGETS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>,
                  true,
                )}
                {fld(
                  "message",
                  "Anything else about the audience or theme",
                  <textarea {...aria("message")} value={f.message} onChange={set("message")} />,
                  true,
                  true,
                )}
                <div className="form-group">
                  <b>B</b>
                  <span>You</span>
                </div>
                {fld(
                  "name",
                  "Your name",
                  <input
                    autoComplete="name"
                    {...aria("name")}
                    value={f.name}
                    onChange={set("name")}
                  />,
                )}
                {fld(
                  "email",
                  "Email",
                  <input
                    type="email"
                    autoComplete="email"
                    {...aria("email")}
                    value={f.email}
                    onChange={set("email")}
                  />,
                )}
                {fld(
                  "phone",
                  "Phone",
                  <input
                    type="tel"
                    autoComplete="tel"
                    {...aria("phone")}
                    value={f.phone}
                    onChange={set("phone")}
                  />,
                  true,
                )}
                {fail && (
                  <p className="form-err" role="alert">
                    {fail}
                  </p>
                )}
                <div className="full">
                  <button className="btn" type="submit" disabled={busy}>
                    {busy ? "Sending..." : "Send inquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
