import { useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";

type Reason = { value: string; label: string };

export default function LeadForm({
  reasons,
  defaultReason,
  source,
  extra,
  submitLabel = "Send",
}: {
  reasons: Reason[];
  defaultReason: string;
  source: string;
  extra?: { name: string; label: string }[];
  submitLabel?: string;
}) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const details: Record<string, unknown> = { source };
    for (const x of extra ?? []) details[x.name] = get(x.name);
    setState("busy");
    try {
      await submitLead({
        kind: get("kind") || defaultReason,
        name: get("name"),
        email: get("email"),
        message: get("message"),
        details,
      });
      setState("done");
    } catch {
      setState("error");
    }
  }
  if (state === "done")
    return (
      <div className="wc-note" role="status">
        <h3>Thank you. Your note arrived.</h3>
        <p>We read every message and reply within a week.</p>
      </div>
    );
  return (
    <form className="wc-form" onSubmit={onSubmit}>
      {reasons.length > 1 ? (
        <fieldset className="wc-field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="wc-legend" style={{ marginBottom: 8 }}>
            What is this about?
          </legend>
          <div className="wc-reasons">
            {reasons.map((r) => (
              <label key={r.value}>
                <input
                  type="radio"
                  name="kind"
                  value={r.value}
                  defaultChecked={r.value === defaultReason}
                />
                <span>{r.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <input type="hidden" name="kind" value={defaultReason} />
      )}
      <div className="wc-field">
        <label htmlFor={`${source}-name`}>Your name</label>
        <input
          id={`${source}-name`}
          name="name"
          required
          className="wc-input"
          autoComplete="name"
        />
      </div>
      <div className="wc-field">
        <label htmlFor={`${source}-email`}>Email</label>
        <input
          id={`${source}-email`}
          name="email"
          type="email"
          required
          className="wc-input"
          autoComplete="email"
        />
      </div>
      {(extra ?? []).map((x) => (
        <div className="wc-field" key={x.name}>
          <label htmlFor={`${source}-${x.name}`}>{x.label}</label>
          <input id={`${source}-${x.name}`} name={x.name} className="wc-input" />
        </div>
      ))}
      <div className="wc-field">
        <label htmlFor={`${source}-message`}>Message</label>
        <textarea id={`${source}-message`} name="message" required className="wc-input" />
      </div>
      {state === "error" && (
        <p className="wc-error" role="alert">
          That did not go through. Please try again, or email us directly.
        </p>
      )}
      <button className="wc-btn" disabled={state === "busy"}>
        {state === "busy" ? "Sending" : submitLabel}
      </button>
    </form>
  );
}
