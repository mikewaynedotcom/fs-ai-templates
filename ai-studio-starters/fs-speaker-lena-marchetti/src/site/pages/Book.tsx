import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { submitLead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { ChapterOpen, Layout } from "../Layout";

type Key =
  | "event"
  | "organization"
  | "date"
  | "city"
  | "audience"
  | "format"
  | "budget"
  | "message"
  | "name"
  | "email"
  | "phone";
type F = Partial<Record<Key, string>>;
const REQUIRED: Key[] = ["event", "organization", "date", "city", "format", "name", "email"];

function Field({
  id,
  label,
  f,
  set,
  err,
  type = "text",
  full,
  children,
}: {
  id: Key;
  label: string;
  f: F;
  set: (k: Key, v: string) => void;
  err: F;
  type?: string;
  full?: boolean;
  children?: ReactNode;
}) {
  const common = {
    id,
    name: id,
    value: f[id] ?? "",
    "aria-invalid": err[id] ? true : undefined,
    "aria-describedby": err[id] ? `${id}-err` : undefined,
  };
  return (
    <div className={`lm-field ${full ? "full" : ""}`}>
      <label htmlFor={id}>
        {label}
        {REQUIRED.includes(id) ? " *" : ""}
      </label>
      {children ? (
        <select {...common} onChange={(e) => set(id, e.target.value)}>
          {children}
        </select>
      ) : type === "textarea" ? (
        <textarea {...common} onChange={(e) => set(id, e.target.value)} />
      ) : (
        <input {...common} type={type} onChange={(e) => set(id, e.target.value)} />
      )}
      {err[id] && (
        <p className="lm-err" id={`${id}-err`}>
          {err[id]}
        </p>
      )}
    </div>
  );
}

export default function Book() {
  const [f, setF] = useState<F>({});
  const [err, setErr] = useState<F>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const set = (k: Key, v: string) => setF((p) => ({ ...p, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: F = {};
    for (const k of REQUIRED) if (!f[k]?.trim()) next[k] = "Please fill this in.";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) next.email = "Please enter a valid email.";
    setErr(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setState("sending");
    try {
      await submitLead({
        kind: "booking",
        pipeline: "sales",
        name: (f.name ?? "").trim(),
        email: (f.email ?? "").trim(),
        ...(f.phone?.trim() ? { phone: f.phone.trim() } : {}),
        ...(f.message?.trim() ? { message: f.message.trim() } : {}),
        details: {
          event: f.event,
          organization: f.organization,
          date: f.date,
          city: f.city,
          audience: f.audience ?? "",
          format: f.format,
          budget: f.budget ?? "",
        },
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <Layout chapter="Chapter V" runningHead="Thank you" folio={5}>
        <ChapterOpen
          num="V"
          title={
            <>
              Your inquiry is <em>on its way.</em>
            </>
          }
          kicker={`Lena will reply within two business days at ${f.email}.`}
        />
        <div className="lm-page">
          <p style={{ paddingBottom: 60 }}>
            <Link to="/talks" className="lm-link">
              Read about the talks while you wait
            </Link>
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout chapter="Chapter V" runningHead="Book Lena" folio={5}>
      <ChapterOpen
        num="V"
        title={
          <>
            Tell Lena about <em>your room.</em>
          </>
        }
        kicker="A few details about your event. You will hear back within two business days."
      />
      <div className="lm-page">
        <section className="lm-spread">
          <p className="lm-margin">
            Inquiry<em>✎</em>
          </p>
          <form className="lm-form" onSubmit={onSubmit} noValidate>
            <p className="lm-form-legend">The event</p>
            <Field id="event" label="Event name" f={f} set={set} err={err} />
            <Field id="organization" label="Organization" f={f} set={set} err={err} />
            <Field id="date" label="Event date" type="date" f={f} set={set} err={err} />
            <Field id="city" label="City, or virtual" f={f} set={set} err={err} />
            <Field id="audience" label="Audience size" type="number" f={f} set={set} err={err} />
            <Field id="format" label="Format" f={f} set={set} err={err}>
              <option value="">Choose one</option>
              <option>Keynote</option>
              <option>Workshop</option>
              <option>Keynote and workshop</option>
              <option>Virtual session</option>
            </Field>
            <Field id="budget" label="Budget range" f={f} set={set} err={err}>
              <option value="">Choose one</option>
              <option>Under $5k</option>
              <option>$5k to $10k</option>
              <option>$10k to $15k</option>
              <option>$15k to $25k</option>
              <option>$25k and up</option>
              <option>Not sure yet</option>
            </Field>
            <Field
              id="message"
              label="Anything else Lena should know"
              type="textarea"
              full
              f={f}
              set={set}
              err={err}
            />
            <p className="lm-form-legend">You</p>
            <Field id="name" label="Your name" f={f} set={set} err={err} />
            <Field id="email" label="Email" type="email" f={f} set={set} err={err} />
            <Field id="phone" label="Phone (optional)" type="tel" f={f} set={set} err={err} />
            <div className="full">
              {state === "error" && (
                <p className="lm-err" role="alert">
                  Something went wrong. Please try again or email {BRAND.email}.
                </p>
              )}
              <button className="lm-btn" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Sending..." : "Send inquiry"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </Layout>
  );
}
