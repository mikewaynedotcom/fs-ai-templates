import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import { Layout } from "../Layout";

const FIELDS = [
  { id: "event", label: "Event name", req: true },
  { id: "organization", label: "Organization", req: true },
  { id: "date", label: "Event date", type: "date", req: true },
  { id: "city", label: "City, or Virtual", req: true },
  { id: "size", label: "Audience size", req: false },
] as const;

type Errors = Record<string, string>;

export default function Book() {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [fail, setFail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const err: Errors = {};
    for (const x of FIELDS) if (x.req && !v(x.id)) err[x.id] = "Please fill this in.";
    if (!v("format")) err["format"] = "Pick a format.";
    if (!v("name")) err["name"] = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) err["email"] = "Please add a valid email.";
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0]!)?.focus();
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
        phone: v("phone") || null,
        message: v("message") || null,
        details: {
          project: v("event"),
          organization: v("organization"),
          event_date: v("date"),
          address: v("city"),
          audience_size: v("size"),
          format: v("format"),
          quote_amount: v("budget"),
          scope: v("message"),
        },
      } as Parameters<typeof submitLead>[0]);
      setSent(v("name").split(" ")[0] ?? "");
      window.scrollTo({ top: 0 });
    } catch {
      setFail("That didn't go through. Please try again, or email us directly.");
    } finally {
      setBusy(false);
    }
  }

  if (sent !== null) {
    return (
      <Layout>
        <section className="hero" style={{ paddingBottom: 80 }}>
          <div className="wrap">
            <span className="kicker">Inquiry received</span>
            <h1 className="disp">
              Thank you,
              <br />
              <em>{sent || "friend"}.</em>
            </h1>
            <p className="lede" style={{ margin: "32px 0" }}>
              Your date is noted. You'll hear back within two business days with availability and a
              time for a short call.
            </p>
            <Link to="/talks" className="btn">
              Look through the talks →
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const fe = (id: string) =>
    errors[id] ? (
      <span className="err" id={`${id}-err`}>
        {errors[id]}
      </span>
    ) : null;
  const ax = (id: string) => ({
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
  });

  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">Booking inquiry</span>
          <h1 className="disp">
            Hold the
            <br />
            <em>date.</em>
          </h1>
          <p className="lede" style={{ margin: "32px 0 48px" }}>
            Tell us about your event. No commitment, and you'll get an answer on availability within
            two business days.
          </p>
        </div>
      </section>
      <section className="band red">
        <div className="wrap">
          <form className="form" onSubmit={onSubmit} noValidate>
            {FIELDS.map((x) => (
              <div className="field" key={x.id}>
                <label htmlFor={x.id}>
                  {x.label}
                  {x.req ? " *" : ""}
                </label>
                <input id={x.id} name={x.id} type={"type" in x ? x.type : "text"} {...ax(x.id)} />
                {fe(x.id)}
              </div>
            ))}
            <div className="field">
              <label htmlFor="format">Format *</label>
              <select id="format" name="format" defaultValue="" {...ax("format")}>
                <option value="" disabled>
                  Choose one
                </option>
                <option>Keynote</option>
                <option>Workshop</option>
                <option>Virtual</option>
                <option>Not sure yet</option>
              </select>
              {fe("format")}
            </div>
            <div className="field full">
              <label htmlFor="budget">Budget range</label>
              <select id="budget" name="budget" defaultValue="">
                <option value="">Prefer to discuss</option>
                <option>Under $5k</option>
                <option>$5k to $10k</option>
                <option>$10k to $20k</option>
                <option>$20k and up</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="message">Tell us about the audience and the goal</label>
              <textarea id="message" name="message" rows={4} />
            </div>
            <div className="field">
              <label htmlFor="name">Your name *</label>
              <input id="name" name="name" autoComplete="name" {...ax("name")} />
              {fe("name")}
            </div>
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" autoComplete="email" {...ax("email")} />
              {fe("email")}
            </div>
            <div className="field full">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="form-foot">
              <span role="status" style={{ color: "var(--tomato-ink)" }}>
                {fail}
              </span>
              <button className="btn" type="submit" disabled={busy}>
                {busy ? "Sending..." : "Send inquiry →"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
