import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import Layout, { BreathLine } from "../Layout";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

const FORMATS = ["Keynote", "Workshop", "Keynote and workshop", "Virtual talk", "Not sure yet"];
const SIZES = ["Under 50", "50 to 150", "150 to 300", "300 to 1,000", "Over 1,000"];
const BUDGETS = ["Under $5k", "$5k to $7.5k", "$7.5k to $15k", "$15k and up", "Not sure yet"];

const EMPTY = {
  event: "",
  organization: "",
  date: "",
  location: "",
  audience: "",
  format: "",
  budget: "",
  message: "",
  name: "",
  email: "",
  phone: "",
};
type F = typeof EMPTY;
type K = keyof F;
type E = Partial<Record<K, string>>;

export default function Book() {
  const [f, setF] = useState<F>(EMPTY);
  const [errs, setErrs] = useState<E>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [fail, setFail] = useState("");

  const set = (k: K) => (e: { target: { value: string } }) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  function validate(): E {
    const e: E = {};
    if (!f.event.trim()) e.event = "Add the event name.";
    if (!f.organization.trim()) e.organization = "Add the organization.";
    if (!f.date.trim()) e.date = "Add a date or a rough timeframe.";
    if (!f.location.trim()) e.location = "Add a city, or write Virtual.";
    if (!f.audience) e.audience = "Choose an audience size.";
    if (!f.format) e.format = "Choose a format.";
    if (!f.name.trim()) e.name = "Add your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Add a valid email address.";
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrs(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setFail("");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim(),
        message: f.message.trim(),
        details: {
          event: f.event,
          organization: f.organization,
          date: f.date,
          location: f.location,
          audience: f.audience,
          format: f.format,
          budget: f.budget || "Not given",
        },
      });
      setDone(true);
    } catch (err) {
      setFail(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const field = (
    k: K,
    label: string,
    el: "input" | "textarea" = "input",
    type = "text",
    full = false,
    req = true,
  ) => (
    <div className={`nh-field${full ? " full" : ""}`}>
      <label htmlFor={`b-${k}`}>
        {label}
        {req ? "" : " (optional)"}
      </label>
      {el === "input" ? (
        <input
          id={`b-${k}`}
          type={type}
          value={f[k]}
          onChange={set(k)}
          aria-invalid={!!errs[k]}
          aria-describedby={errs[k] ? `b-${k}-e` : undefined}
        />
      ) : (
        <textarea id={`b-${k}`} value={f[k]} onChange={set(k)} />
      )}
      {errs[k] && (
        <span id={`b-${k}-e`} className="nh-err">
          {errs[k]}
        </span>
      )}
    </div>
  );
  const select = (k: K, label: string, opts: string[], req = true) => (
    <div className="nh-field">
      <label htmlFor={`b-${k}`}>
        {label}
        {req ? "" : " (optional)"}
      </label>
      <select
        id={`b-${k}`}
        value={f[k]}
        onChange={set(k)}
        aria-invalid={!!errs[k]}
        aria-describedby={errs[k] ? `b-${k}-e` : undefined}
      >
        <option value="">Choose one</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {errs[k] && (
        <span id={`b-${k}-e`} className="nh-err">
          {errs[k]}
        </span>
      )}
    </div>
  );

  return (
    <Layout>
      <section className="nh-hero">
        <div className="nh-wrap nh-two">
          <div>
            <p className="nh-kicker">Booking inquiry</p>
            <h1 style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)", margin: "1rem 0 1.5rem" }}>
              Bring Noor to your event.
            </h1>
            <p>
              Tell her a little about the event. She reads every inquiry and replies within two
              business days.
            </p>
            <p style={{ marginTop: "1.5rem" }}>Prefer email? {BRAND.email}</p>
          </div>
          <div>
            {done ? (
              <div className="nh-done" role="status">
                <p className="nh-kicker">Inquiry sent</p>
                <h2 style={{ fontSize: "2.4rem", margin: "1rem 0" }}>
                  Thank you, {f.name.split(" ")[0]}.
                </h2>
                <p>
                  Noor will reply to {f.email} within two business days with her availability and a
                  few questions about your audience.
                </p>
                <p style={{ marginTop: "1.5rem" }}>
                  <Link to="/talks">Read about the talks while you wait</Link>
                </p>
              </div>
            ) : (
              <form className="nh-form" onSubmit={onSubmit} noValidate>
                {field("event", "Event name")}
                {field("organization", "Organization")}
                {field("date", "Event date")}
                {field("location", "City, or Virtual")}
                {select("audience", "Audience size", SIZES)}
                {select("format", "Format", FORMATS)}
                {select("budget", "Budget range", BUDGETS, false)}
                {field("phone", "Phone", "input", "tel", false, false)}
                {field("name", "Your name")}
                {field("email", "Email", "input", "email")}
                {field(
                  "message",
                  "Tell Noor about your audience and goals",
                  "textarea",
                  "text",
                  true,
                  false,
                )}
                <div className="nh-field full">
                  <button
                    className="nh-btn"
                    type="submit"
                    disabled={busy}
                    style={{ justifySelf: "start" }}
                  >
                    {busy ? "Sending..." : "Send inquiry"}
                  </button>
                  {fail && (
                    <p className="nh-err" role="alert">
                      {fail}
                    </p>
                  )}
                  {Object.keys(errs).length > 0 && (
                    <p className="nh-err" role="alert">
                      Please check the fields marked above.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      <BreathLine />
    </Layout>
  );
}
