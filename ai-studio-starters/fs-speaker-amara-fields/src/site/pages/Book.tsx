import { useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { Layout, Sn } from "../Layout";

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
    Object.fromEntries(FIELDS.map((k) => [k, ""])) as Record<F, string>,
  );
  const [err, setErr] = useState<Partial<Record<F, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const set = (k: F) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const x: Partial<Record<F, string>> = {};
    for (const k of ["event", "organization", "date", "city", "name"] as F[])
      if (!v[k].trim()) x[k] = "Please fill this in.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Please enter a valid email.";
    if (!v.format) x.format = "Please choose a format.";
    setErr(x);
    if (Object.keys(x).length) return;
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
          project: v.event,
          organization: v.organization,
          start: v.date,
          address: v.city,
          audience: v.audience,
          format: v.format,
          budget: v.budget,
          contact_by: "Email",
        },
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const field = (k: F, label: string, type = "text", full = false) => (
    <div className={full ? "full" : ""}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input id={`f-${k}`} type={type} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} />
      {err[k] && <p className="err">{err[k]}</p>}
    </div>
  );

  return (
    <Layout>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">Book</div>
          <div>
            {state === "sent" ? (
              <div className="body-col">
                <h1 className="h-l">Thank you. Your inquiry is in.</h1>
                <p className="lede">
                  You will hear back within two working days to set up a short first call.
                </p>
              </div>
            ) : (
              <>
                <h1 className="h-l">Booking inquiry</h1>
                <p className="lede" style={{ marginBottom: 36 }}>
                  A few details about your event, and we will take it from there.
                </p>
                <form className="form" onSubmit={onSubmit} noValidate>
                  {field("event", "Event name")}
                  {field("organization", "Organization")}
                  {field("date", "Event date", "date")}
                  {field("city", "City, or virtual")}
                  {field("audience", "Audience size", "number")}
                  <div>
                    <label htmlFor="f-format">Format</label>
                    <select
                      id="f-format"
                      value={v.format}
                      onChange={set("format")}
                      aria-invalid={!!err.format}
                    >
                      <option value="">Choose one</option>
                      <option>Keynote</option>
                      <option>Workshop</option>
                      <option>Virtual</option>
                      <option>Not sure yet</option>
                    </select>
                    {err.format && <p className="err">{err.format}</p>}
                  </div>
                  <div className="full">
                    <label htmlFor="f-budget">Budget range</label>
                    <select id="f-budget" value={v.budget} onChange={set("budget")}>
                      <option value="">Prefer to discuss</option>
                      <option>Under $5k</option>
                      <option>$5k to $10k</option>
                      <option>$10k to $20k</option>
                      <option>$20k and up</option>
                    </select>
                  </div>
                  <div className="full">
                    <label htmlFor="f-message">Anything else we should know</label>
                    <textarea id="f-message" rows={5} value={v.message} onChange={set("message")} />
                  </div>
                  {field("name", "Your name")}
                  {field("email", "Email", "email")}
                  {field("phone", "Phone (optional)", "tel", true)}
                  <div className="full">
                    <button className="btn" type="submit" disabled={state === "sending"}>
                      {state === "sending" ? "Sending" : "Send inquiry"}
                    </button>
                    {state === "error" && (
                      <p className="err">Something went wrong. Please try again or email us.</p>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
          <aside className="side">
            <Sn n={1}>Budget ranges are a guide only. Fees are confirmed in a written proposal.</Sn>
            <Sn n={2}>Your details are used only to reply to this inquiry.</Sn>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
