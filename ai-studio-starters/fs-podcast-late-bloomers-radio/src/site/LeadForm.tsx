import { useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/lib/leads";

export type Reason = { value: string; label: string };

/** Shared inquiry form. Calls submitLead and shows clear success and error states. */
export function LeadForm({
  reasons,
  defaultReason,
  submitLabel = "Send",
  extra,
  messageLabel = "Your note",
}: {
  reasons: Reason[];
  defaultReason?: string;
  submitLabel?: string;
  extra?: ReactNode;
  messageLabel?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const details: Record<string, string> = {};
    fd.forEach((v, k) => {
      if (!["kind", "name", "email", "message"].includes(k) && typeof v === "string" && v)
        details[k] = v;
    });
    setState("sending");
    try {
      await submitLead({
        kind: String(fd.get("kind") || reasons[0]?.value || "general"),
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        details,
      });
      form.reset();
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="lb-success" role="status">
        <p className="lb-success-title">Thank you. Your note is in.</p>
        <p>You will hear back by email within a few days.</p>
        <button className="lb-link-btn" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="lb-form" onSubmit={onSubmit} noValidate={false}>
      {reasons.length > 1 ? (
        <fieldset className="lb-reasons">
          <legend className="lb-label">What is this about?</legend>
          {reasons.map((r) => (
            <label key={r.value} className="lb-reason">
              <input
                type="radio"
                name="kind"
                value={r.value}
                defaultChecked={r.value === (defaultReason ?? reasons[0]?.value)}
              />
              <span>{r.label}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <input type="hidden" name="kind" value={reasons[0]?.value} />
      )}
      <div className="lb-row">
        <label className="lb-field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="lb-field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      {extra}
      <label className="lb-field">
        <span>{messageLabel}</span>
        <textarea name="message" rows={5} required />
      </label>
      {state === "error" && (
        <p className="lb-error" role="alert">
          {error}
        </p>
      )}
      <button className="lb-btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
