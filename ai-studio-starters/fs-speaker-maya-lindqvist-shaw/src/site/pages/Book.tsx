import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";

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
type Key = (typeof FIELDS)[number];
type Values = Record<Key, string>;
const EMPTY = Object.fromEntries(FIELDS.map((k) => [k, ""])) as Values;

function validate(v: Values): Partial<Record<Key, string>> {
  const e: Partial<Record<Key, string>> = {};
  if (!v.event.trim()) e.event = "Please add the event name.";
  if (!v.organization.trim()) e.organization = "Please add your organization.";
  if (!v.date) e.date = "Please add a date, even a rough one.";
  if (!v.city.trim()) e.city = "Add a city, or write Virtual.";
  if (!v.audience) e.audience = "Choose an audience size.";
  if (!v.format) e.format = "Choose a format.";
  if (!v.name.trim()) e.name = "Please add your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Please add a valid email.";
  if (v.phone && v.phone.replace(/\D/g, "").length < 7) e.phone = "That phone number looks short.";
  return e;
}

export default function Book() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [fail, setFail] = useState("");

  const set = (k: Key) => (e: { target: { value: string } }) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    setFail("");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: v.name.trim(),
        email: v.email.trim(),
        ...(v.phone.trim() ? { phone: v.phone.trim() } : {}),
        message: v.message.trim(),
        details: {
          event: v.event.trim(),
          organization: v.organization.trim(),
          date: v.date,
          city: v.city.trim(),
          audience: v.audience,
          format: v.format,
          budget: v.budget,
        },
      });
      setState("sent");
      window.scrollTo({ top: 0 });
    } catch (err) {
      setState("idle");
      setFail(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const field = (k: Key, label: string, input: React.ReactNode, full = false) => (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <p className="err" id={`e-${k}`}>
          {errors[k]}
        </p>
      )}
    </div>
  );
  const common = (k: Key) => ({
    id: `f-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  if (state === "sent") {
    return (
      <Layout>
        <section className="hero">
          <div className="wrap" style={{ maxWidth: 820 }}>
            <p className="eyebrow">Inquiry received</p>
            <h1 className="h-l" style={{ marginTop: 18 }}>
              Thank you, {v.name.split(" ")[0]}. Your inquiry is in.
            </h1>
            <p className="lede">
              Maya's team will reply to {v.email} within two business days with availability for{" "}
              {v.event}. If it's urgent, email <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
            </p>
            <p style={{ marginTop: 28 }}>
              <Link to="/talks" className="btn ghost">
                Read about the talks
              </Link>
            </p>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Booking inquiry</p>
            <h1 className="h-xl" style={{ marginTop: 20 }}>
              Tell Maya about your event.
            </h1>
          </div>
          <p className="lede hero-side" style={{ margin: 0 }}>
            A few details help her team answer with real availability. Fields marked optional can
            wait for the call.
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form className="form" onSubmit={onSubmit} noValidate>
            {field("event", "Event name", <input {...common("event")} />)}
            {field(
              "organization",
              "Organization",
              <input {...common("organization")} autoComplete="organization" />,
            )}
            {field("date", "Event date", <input type="date" {...common("date")} />)}
            {field("city", "City, or Virtual", <input {...common("city")} />)}
            {field(
              "audience",
              "Audience size",
              <select {...common("audience")}>
                <option value="">Choose one</option>
                {["Under 50", "50 to 100", "100 to 300", "300 to 500", "500+"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>,
            )}
            {field(
              "format",
              "Format",
              <select {...common("format")}>
                <option value="">Choose one</option>
                {[
                  "Keynote",
                  "Workshop",
                  "Keynote + breakout",
                  "Virtual keynote",
                  "Virtual workshop",
                  "Not sure yet",
                ].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>,
            )}
            {field(
              "budget",
              "Budget range (optional)",
              <select {...common("budget")}>
                <option value="">Prefer to discuss</option>
                {["Under $5k", "$5k to $10k", "$10k to $20k", "$20k+", "Not sure yet"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>,
              true,
            )}
            {field(
              "message",
              "What's happening in the room? (optional)",
              <textarea {...common("message")} />,
              true,
            )}
            {field("name", "Your name", <input {...common("name")} autoComplete="name" />)}
            {field(
              "email",
              "Email",
              <input type="email" {...common("email")} autoComplete="email" />,
            )}
            {field(
              "phone",
              "Phone (optional)",
              <input type="tel" {...common("phone")} autoComplete="tel" />,
            )}
            <div
              className="full"
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}
            >
              <button className="btn" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Sending..." : "Send inquiry"}
              </button>
              {fail && (
                <p className="err" role="alert" style={{ color: "#a3201a", margin: 0 }}>
                  {fail}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
