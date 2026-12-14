import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import { Layout, Cue } from "../Layout";

const EMPTY = {
  event_name: "",
  organization: "",
  event_date: "",
  location: "",
  audience_size: "",
  format: "",
  budget: "",
  message: "",
  name: "",
  email: "",
  phone: "",
};
type F = typeof EMPTY;
type K = keyof F;
type Errs = Partial<Record<string, string>>;

const REQUIRED: [K, string][] = [
  ["event_name", "Add the event name."],
  ["organization", "Add your organization."],
  ["event_date", "Add the event date or a best guess."],
  ["location", "Add a city, or write Virtual."],
  ["format", "Choose a format."],
  ["name", "Add your name."],
  ["email", "Add your email."],
];

export default function Book() {
  const [f, setF] = useState<F>(EMPTY);
  const [errors, setErrors] = useState<Errs>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const set = (k: K) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Errs = {};
    for (const [k, msg] of REQUIRED) if (!f[k].trim()) errs[k] = msg;
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
      errs["email"] = "Check the email address.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`b-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: f.name.trim(),
        email: f.email.trim(),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        ...(f.message.trim() ? { message: f.message.trim() } : {}),
        details: {
          event_name: f.event_name,
          organization: f.organization,
          event_date: f.event_date,
          location: f.location,
          audience_size: f.audience_size,
          format: f.format,
          budget: f.budget,
        },
      });
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  const field = (
    k: K,
    label: string,
    opts: { type?: string; full?: boolean; req?: boolean; select?: string[]; area?: boolean } = {},
  ) => {
    const id = `b-${k}`;
    const common = {
      id,
      name: k,
      value: f[k],
      onChange: set(k),
      "aria-invalid": errors[k] ? true : undefined,
      "aria-describedby": errors[k] ? `${id}-e` : undefined,
      required: opts.req,
    };
    return (
      <div className={`field${opts.full ? " full" : ""}`}>
        <label htmlFor={id}>
          {label}
          {opts.req ? " *" : ""}
        </label>
        {opts.select ? (
          <select {...common}>
            <option value="">Choose one</option>
            {opts.select.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : opts.area ? (
          <textarea {...common} />
        ) : (
          <input {...common} type={opts.type ?? "text"} />
        )}
        {errors[k] ? (
          <span className="err" id={`${id}-e`}>
            {errors[k]}
          </span>
        ) : null}
      </div>
    );
  };

  return (
    <Layout>
      <section className="hero" aria-labelledby="h-book">
        <Cue n="01" title="Places, please" note="The booking inquiry." />
        <h1 id="h-book" className="h-xl">
          Bring Celeste <em>to your stage.</em>
        </h1>
        <div className="hero-meta">
          <p className="lede">
            Tell us about your event. Her team replies within two business days.
          </p>
        </div>
      </section>
      <section className="sec" aria-label="Booking inquiry form">
        <Cue n="02" title="Inquiry" note="Fields marked * are needed." />
        <div className="body">
          {state === "sent" ? (
            <div role="status">
              <h2 className="h-l" style={{ marginBottom: 18 }}>
                Thank you. Your inquiry is in.
              </h2>
              <p className="lede">
                Celeste's team will reply to {f.email} within two business days with availability
                and next steps.
              </p>
              <Link to="/talks" className="btn btn-line">
                Browse the talks
              </Link>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              {field("event_name", "Event name", { req: true })}
              {field("organization", "Organization", { req: true })}
              {field("event_date", "Event date", { type: "date", req: true })}
              {field("location", "City or virtual", { req: true })}
              {field("audience_size", "Audience size", {
                select: ["Under 100", "100 to 300", "300 to 500", "500 to 1,000", "Over 1,000"],
              })}
              {field("format", "Format", {
                req: true,
                select: [
                  "Keynote",
                  "Workshop",
                  "Keynote + workshop",
                  "Virtual",
                  "Fireside conversation",
                ],
              })}
              {field("budget", "Budget range", {
                select: ["Under $5k", "$5k to $10k", "$10k to $20k", "$20k+", "Let's discuss"],
              })}
              {field("name", "Your name", { req: true })}
              {field("email", "Email", { type: "email", req: true })}
              {field("phone", "Phone", { type: "tel" })}
              {field("message", "Anything else we should know", { full: true, area: true })}
              <div className="full" style={{ gridColumn: "1 / -1" }}>
                {state === "failed" ? (
                  <p className="err" role="alert" style={{ color: "#8E1E24" }}>
                    That did not send. Please try again, or email us directly.
                  </p>
                ) : null}
                <button className="btn" type="submit" disabled={state === "sending"}>
                  {state === "sending" ? "Sending..." : "Send inquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
