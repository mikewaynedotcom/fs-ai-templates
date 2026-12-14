import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import { Layout } from "../Layout";

type F = Record<string, string>;
const REQUIRED: [string, string][] = [
  ["event", "Please add the event name."],
  ["organization", "Please add your organization."],
  ["date", "Please add a date or month."],
  ["city", "Please add a city, or write Virtual."],
  ["name", "Please add your name."],
  ["email", "Please add your email."],
];

function Field({
  id,
  label,
  type = "text",
  f,
  err,
  set,
  as,
  options,
}: {
  id: string;
  label: string;
  type?: string;
  f: F;
  err: F;
  set: (k: string, v: string) => void;
  as?: "select" | "textarea";
  options?: string[];
}) {
  const common = {
    id,
    name: id,
    value: f[id] ?? "",
    "aria-invalid": err[id] ? true : undefined,
    "aria-describedby": err[id] ? `${id}-err` : undefined,
    onChange: (e: { target: { value: string } }) => set(id, e.target.value),
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {as === "select" ? (
        <select {...common}>
          <option value="">Choose one</option>
          {options!.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea {...common} />
      ) : (
        <input type={type} {...common} />
      )}
      {err[id] && (
        <p className="err" id={`${id}-err`}>
          {err[id]}
        </p>
      )}
    </div>
  );
}

export default function Book() {
  const [f, setF] = useState<F>({});
  const [err, setErr] = useState<F>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [fail, setFail] = useState("");
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));
  const v = (k: string) => (f[k] ?? "").trim();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: F = {};
    for (const [k, m] of REQUIRED) if (!(f[k] ?? "").trim()) next[k] = m;
    if (v("email") && !/^\S+@\S+\.\S+$/.test(v("email")))
      next["email"] = "Please check the email address.";
    setErr(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0] ?? "")?.focus();
      return;
    }
    setBusy(true);
    setFail("");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: v("name"),
        email: v("email"),
        ...(v("phone") ? { phone: v("phone") } : {}),
        ...(v("message") ? { message: v("message") } : {}),
        details: {
          event: v("event"),
          organization: v("organization"),
          date: v("date"),
          city: v("city"),
          audience: v("audience"),
          format: v("format"),
          budget: v("budget"),
        },
      });
      setSent(true);
      window.scrollTo({ top: 0 });
    } catch (x) {
      setFail(x instanceof Error ? x.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <Layout>
        <div className="page">
          <section className="leaf" aria-live="polite">
            <span className="jb-label kicker">Inquiry received</span>
            <h1 className="display">
              Thank you, <em>{v("name").split(" ")[0]}.</em>
            </h1>
            <aside className="note">
              <sup>1</sup>Check your inbox for a reply within two business days.
            </aside>
            <p className="lede illum">
              Your note about {v("event")} has reached Joanna's team. You will hear back with
              availability and a time for a short planning call.
            </p>
            <Link to="/talks" className="link">
              Read about the talks while you wait
            </Link>
          </section>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page">
        <section className="leaf" aria-labelledby="book">
          <span className="jb-label kicker">Book Joanna</span>
          <h1 id="book" className="display">
            Tell her about <em>your gathering.</em>
          </h1>
          <aside className="note">
            <sup>1</sup>Replies within two business days. No obligation.
          </aside>
          <p className="lede illum">
            A few details help Joanna check her calendar and suggest the right message. Anything you
            are unsure about, leave blank and mention it in your note.
          </p>
          <form className="form" noValidate onSubmit={onSubmit} style={{ marginTop: "2rem" }}>
            <fieldset className="group">
              <legend className="jb-label">The event</legend>
              <div className="form">
                <Field id="event" label="Event name" f={f} err={err} set={set} />
                <Field id="organization" label="Organization or church" f={f} err={err} set={set} />
                <div className="row2">
                  <Field id="date" label="Date or month" f={f} err={err} set={set} />
                  <Field id="city" label="City, or Virtual" f={f} err={err} set={set} />
                </div>
                <div className="row2">
                  <Field
                    id="audience"
                    label="Audience size"
                    f={f}
                    err={err}
                    set={set}
                    as="select"
                    options={["Under 50", "50 to 150", "150 to 500", "500 to 1,000", "Over 1,000"]}
                  />
                  <Field
                    id="format"
                    label="Format"
                    f={f}
                    err={err}
                    set={set}
                    as="select"
                    options={[
                      "Keynote",
                      "Workshop",
                      "Keynote and workshop",
                      "Virtual",
                      "Not sure yet",
                    ]}
                  />
                </div>
                <Field
                  id="budget"
                  label="Budget range"
                  f={f}
                  err={err}
                  set={set}
                  as="select"
                  options={[
                    "Under $2.5k",
                    "$2.5k to $5k",
                    "$5k to $10k",
                    "$10k to $20k",
                    "Over $20k",
                    "Not sure yet",
                  ]}
                />
                <Field
                  id="message"
                  label="Anything else Joanna should know"
                  f={f}
                  err={err}
                  set={set}
                  as="textarea"
                />
              </div>
            </fieldset>
            <fieldset className="group" style={{ marginTop: "1.5rem" }}>
              <legend className="jb-label">About you</legend>
              <div className="form">
                <Field id="name" label="Your name" f={f} err={err} set={set} />
                <div className="row2">
                  <Field id="email" label="Email" type="email" f={f} err={err} set={set} />
                  <Field id="phone" label="Phone (optional)" type="tel" f={f} err={err} set={set} />
                </div>
              </div>
            </fieldset>
            {fail && (
              <p className="field">
                <span className="err" role="alert">
                  {fail}
                </span>
              </p>
            )}
            <div>
              <button className="btn" type="submit" disabled={busy}>
                {busy ? "Sending" : "Send inquiry"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </Layout>
  );
}
