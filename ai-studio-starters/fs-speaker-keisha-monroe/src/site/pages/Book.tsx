import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import Layout, { Lane, Rope } from "../Layout";

const FIELDS = [
  "event",
  "organization",
  "date",
  "city",
  "audience",
  "format",
  "budget",
  "message",
  "name",
  "email",
  "phone",
] as const;
type F = (typeof FIELDS)[number];

export default function Book() {
  const [v, setV] = useState<Record<F, string>>(
    Object.fromEntries(FIELDS.map((f) => [f, ""])) as Record<F, string>,
  );
  const [err, setErr] = useState<Partial<Record<F, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const set = (k: F) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const n: Partial<Record<F, string>> = {};
    if (!v.event.trim()) n.event = "Add the event name.";
    if (!v.organization.trim()) n.organization = "Add the organization.";
    if (!v.date.trim()) n.date = "Add a date or a rough month.";
    if (!v.name.trim()) n.name = "Add your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) n.email = "Add a valid email.";
    setErr(n);
    if (Object.keys(n).length) return;
    setState("sending");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: v.name,
        email: v.email,
        ...(v.phone ? { phone: v.phone } : {}),
        message: v.message,
        details: {
          event: v.event,
          organization: v.organization,
          date: v.date,
          city: v.city,
          audience: v.audience,
          format: v.format,
          budget: v.budget,
          scope: v.message,
        },
      });
      setState("done");
    } catch {
      setState("fail");
    }
  }

  const field = (k: F, label: string, type = "text", full = false) => (
    <div className={full ? "full" : ""}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input
        id={`f-${k}`}
        type={type}
        value={v[k]}
        onChange={set(k)}
        aria-invalid={!!err[k]}
        aria-describedby={err[k] ? `e-${k}` : undefined}
      />
      {err[k] && (
        <span className="err" id={`e-${k}`}>
          {err[k]}
        </span>
      )}
    </div>
  );
  const select = (k: F, label: string, opts: string[]) => (
    <div>
      <label htmlFor={`f-${k}`}>{label}</label>
      <select id={`f-${k}`} value={v[k]} onChange={set(k)}>
        <option value="">Choose one</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <Layout>
      <section className="hero">
        <div className="wrap" style={{ paddingBottom: 56 }}>
          <span className="eyebrow">Booking inquiry</span>
          <h1 className="big">
            Take your<span>mark.</span>
          </h1>
        </div>
      </section>
      <Rope />
      <Lane no="1" label="Inquiry form">
        {state === "done" ? (
          <div role="status">
            <h2 className="h2">Inquiry received</h2>
            <p className="lede">
              Thank you. You will hear back within two business days with availability and next
              steps.
            </p>
            <div className="row">
              <Link to="/talks" className="btn ghost">
                Review the talks
              </Link>
            </div>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            {field("event", "Event name")}
            {field("organization", "Organization")}
            {field("date", "Event date")}
            {field("city", "City or virtual")}
            {select("audience", "Audience size", [
              "Under 50",
              "50 to 150",
              "150 to 500",
              "500 to 1,000",
              "Over 1,000",
            ])}
            {select("format", "Format", ["Keynote", "Workshop", "Virtual", "Not sure yet"])}
            {select("budget", "Budget range", [
              "Under $5k",
              "$5k to $10k",
              "$10k to $20k",
              "Over $20k",
              "Prefer to discuss",
            ])}
            <div className="full">
              <label htmlFor="f-message">Message</label>
              <textarea
                id="f-message"
                rows={5}
                value={v.message}
                onChange={set("message")}
                placeholder="What is your audience up against?"
              />
            </div>
            {field("name", "Your name")}
            {field("email", "Email", "email")}
            {field("phone", "Phone (optional)", "tel")}
            <div className="full">
              <button className="btn" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Sending" : "Send inquiry"}
              </button>
              {state === "fail" && (
                <p className="err" role="alert">
                  Something went wrong. Please try again or email us.
                </p>
              )}
            </div>
          </form>
        )}
      </Lane>
    </Layout>
  );
}
